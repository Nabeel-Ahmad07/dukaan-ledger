import 'server-only'
import { HttpError, requireUser } from './dal'
import { store } from './data'

export async function sendReminder(customerId: string) {
  await requireUser('owner')
  const customer = store.customers.find((c) => c.id === customerId)
  if (!customer) throw new HttpError(404, 'Customer not found')

  // Without a real API URL the demo only pretends to send.
  const url = process.env.WHATSAPP_API_URL
  if (!url) return { status: 'simulated' }

  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp', to: customer.phone, type: 'text',
      text: { body: `Your balance is PKR ${customer.due}` },
    }),
  })
  if (!res.ok) throw new HttpError(502, 'Reminder could not be sent')
  return { status: 'sent' }
}
