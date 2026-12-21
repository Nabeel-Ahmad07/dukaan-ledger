'use client'
import { useState } from 'react'
import type { CustomerDTO } from '@/lib/dal'

export default function CustomerTable({ customers }: { customers: CustomerDTO[] }) {
  const [message, setMessage] = useState('')

  async function remind(c: CustomerDTO) {
    const res = await fetch('/api/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerId: c.id }),
    })
    const data = await res.json()
    setMessage(res.ok ? `Reminder ${data.status}` : data.error)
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
