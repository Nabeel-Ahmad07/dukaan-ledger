'use client'
import { useState } from 'react'

type Props = { products: { id: string; name: string; price: number; stock: number }[] }

export default function SaleForm({ products }: Props) {
  const [message, setMessage] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const res = await fetch('/api/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: form.get('productId'), quantity: Number(form.get('quantity')) }),
    })
    const data = await res.json()
    setMessage(res.ok ? `Saved: PKR ${data.sale.total}. Stock left: ${data.stockLeft}` : data.error)
  }

  return (
    <form method="post" onSubmit={submit}>
      <select name="productId" aria-label="Product">
        {products.map((p) => <option key={p.id} value={p.id}>{p.name} at PKR {p.price}</option>)}
      </select>
      <input name="quantity" type="number" min="1" defaultValue="1" aria-label="Quantity" required />
      <button>Record sale</button>
      <p role="status">{message}</p>
    </form>
  )
}
