import { NextRequest, NextResponse } from 'next/server'
import { COOKIE, readToken } from './lib/session'

const PROTECTED = ['/dashboard', '/notes', '/api/customers', '/api/sales', '/api/reminders']

function buildCsp(nonce: string) {
  const dev = process.env.NODE_ENV === 'development'
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' ${dev ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ')
}

// First, quick check only. lib/dal.ts checks the session and role again.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (PROTECTED.includes(pathname) && !(await readToken(request.cookies.get(COOKIE)?.value))) {
    return pathname.startsWith('/api/')
      ? NextResponse.json({ error: 'Not signed in' }, { status: 401 })
      : NextResponse.redirect(new URL('/login', request.url))
  }

  const csp = buildCsp(btoa(crypto.randomUUID()))
  const headers = new Headers(request.headers)
  headers.set('Content-Security-Policy', csp) // Next.js reads the nonce from here
  const response = NextResponse.next({ request: { headers } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] }
