import { connection } from 'next/server'
import './globals.css'

export const metadata = { title: 'Dukaan Ledger' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await connection() // render per request so scripts get the CSP nonce
  return (
    <html lang="en">
      <body>
        <header>
          <strong>Dukaan Ledger</strong>
          <a href="/dashboard">Dashboard</a>
          <a href="/notes">Customer notes</a>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
