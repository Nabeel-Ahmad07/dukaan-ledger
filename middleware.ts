import { NextRequest, NextResponse } from 'next/server'
import { COOKIE, readToken } from './lib/session'

export async function middleware(request: NextRequest) {
  const session = await readToken(request.cookies.get(COOKIE)?.value)
  if (session) return NextResponse.next()
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 })
  }
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = { matcher: ['/dashboard', '/notes', '/api/customers', '/api/sales'] }
