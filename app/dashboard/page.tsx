import { redirect } from 'next/navigation'
import CustomerTable from '@/components/CustomerTable'
import SaleForm from '@/components/SaleForm'
import { HttpError, listCustomers, listProducts, requireUser } from '@/lib/dal'

export default async function Dashboard() {
  const user = await requireUser().catch((e) => {
    if (e instanceof HttpError) redirect('/login')
    throw e
  })
  return (
    <>
      <h1>Dashboard</h1>
      <section><h2>Record a sale</h2><SaleForm products={await listProducts()} /></section>
      {user.role === 'owner' && (
        <section><h2>Customer dues</h2><CustomerTable customers={await listCustomers()} /></section>
      )}
    </>
  )
}
