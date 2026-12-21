import { NextResponse } from 'next/server'
import { COOKIE, createToken } from '@/lib/session'
import { checkLogin } from '@/lib/users'

export async function POST(request: Request) {
  const { user, password } = await request.json()
  const role = checkLogin(user, password)
  if (!role) return NextResponse.json({ error: 'Wrong user or password' }, { status: 401 })
  const response = NextResponse.json({ ok: true })
  response.cookies.set(COOKIE, await createToken(user, role))
  return response
}
