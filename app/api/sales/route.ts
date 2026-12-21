import { NextResponse } from 'next/server'
import { store } from '@/lib/data'

export async function POST(request: Request) {
  const body = await request.json()
  const product = store.products.find((p) => p.id === body.productId)!
  const sale = { price: product.price, ...body }
  sale.total = sale.price * sale.quantity
  product.stock -= sale.quantity
  store.sales.push(sale)
  return NextResponse.json({ sale, stockLeft: product.stock }, { status: 201 })
}
