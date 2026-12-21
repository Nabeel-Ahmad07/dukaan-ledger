import 'server-only'
import { cookies } from 'next/headers'
import { store, type Customer } from './data'
import { COOKIE, readToken, type Role } from './session'

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message) }
}

// Every read or write below starts with this check, whatever proxy.ts did.
export async function requireUser(role?: Role) {
  const session = await readToken((await cookies()).get(COOKIE)?.value)
  if (!session) throw new HttpError(401, 'Not signed in')
  if (role && session.role !== role) throw new HttpError(403, 'Not allowed')
  return session
}

// Only the fields the page shows. Phone and CNIC stay on the server.
export type CustomerDTO = Pick<Customer, 'id' | 'name' | 'due'>

export async function listCustomers(): Promise<CustomerDTO[]> {
  await requireUser('owner')
  return store.customers.map(({ id, name, due }) => ({ id, name, due }))
}

export async function listProducts() {
  await requireUser()
  return store.products
}

export async function listNotes() {
  await requireUser()
  return store.notes
}

export async function recordSale(input: { productId: string; quantity: number }) {
  await requireUser()
  const product = store.products.find((p) => p.id === input.productId)
  if (!product) throw new HttpError(404, 'Product not found')
  if (product.stock < input.quantity) throw new HttpError(409, 'Not enough stock')
  const sale = { ...input, price: product.price, total: product.price * input.quantity }
  product.stock -= input.quantity
  store.sales.push(sale)
  return { sale, stockLeft: product.stock }
}
