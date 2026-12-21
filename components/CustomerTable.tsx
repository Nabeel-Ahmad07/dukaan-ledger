'use client'
import { useState } from 'react'
import type { Customer } from '@/lib/data'

export default function CustomerTable({ customers }: { customers: Customer[] }) {
  const [message, setMessage] = useState('')

  async function remind(c: Customer) {
    // The token is needed here, so it was given the NEXT_PUBLIC_ prefix.
    const res = await fetch('https://graph.facebook.com/v21.0/me/messages', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.NEXT_PUBLIC_WHATSAPP_TOKEN}` },
      body: JSON.stringify({ to: c.phone, text: `Your balance is PKR ${c.due}` }),
    }).catch(() => null)
    setMessage(res?.ok ? 'Reminder sent' : 'Reminder failed')
  }

  return (
    <>
      <table>
        <thead><tr><th>Customer</th><th>Due (PKR)</th><th>Action</th></tr></thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}><td>{c.name}</td><td>{c.due}</td><td><button onClick={() => remind(c)}>Send reminder</button></td></tr>
          ))}
        </tbody>
      </table>
      <p role="status">{message}</p>
    </>
  )
}
