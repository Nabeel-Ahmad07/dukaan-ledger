import CustomerTable from '@/components/CustomerTable'
import SaleForm from '@/components/SaleForm'
import { store } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <section><h2>Record a sale</h2><SaleForm products={store.products} /></section>
      <section><h2>Customer dues</h2><CustomerTable customers={store.customers} /></section>
    </>
  )
}
