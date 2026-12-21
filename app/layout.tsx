import './globals.css'

export const metadata = { title: 'Dukaan Ledger' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
