// Demo data kept in memory. It resets when the server restarts.
export type Customer = { id: string; name: string; phone: string; cnic: string; due: number }
export type Product = { id: string; name: string; price: number; stock: number }
export type Note = { id: string; author: string; body: string }
export type Sale = { productId: string; quantity: number; price: number; total: number }

type Store = { customers: Customer[]; products: Product[]; notes: Note[]; sales: Sale[] }

const seed = (): Store => ({
  customers: [
    { id: 'c1', name: 'Imran Traders', phone: '0300-0000001', cnic: '00000-0000001-1', due: 4200 },
    { id: 'c2', name: 'Sana Bakery', phone: '0300-0000002', cnic: '00000-0000002-2', due: 1850 },
  ],
  products: [
    { id: 'p1', name: 'Sugar (kg)', price: 180, stock: 100 },
    { id: 'p2', name: 'Flour (kg)', price: 140, stock: 250 },
  ],
  notes: [
    { id: 'n1', author: 'Sana Bakery', body: 'Please keep 5 kg flour for Friday.' },
    // Harmless test payload: it only rewrites its own text to prove that a script ran.
    {
      id: 'n2',
      author: 'Unknown visitor',
      body: `<img src=x onerror="this.outerHTML='<p class=attack>SCRIPT RAN. Cookie: '+document.cookie+'</p>'">`,
    },
  ],
  sales: [],
})

// globalThis lets pages and Route Handlers share one store.
const g = globalThis as unknown as { __store?: Store }
export const store: Store = (g.__store ??= seed())
