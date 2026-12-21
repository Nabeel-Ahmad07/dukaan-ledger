import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/api'
import { HttpError } from '@/lib/dal'
import { allow } from '@/lib/rate-limit'
import { LoginInput } from '@/lib/schemas'
import { COOKIE, createToken, MAX_AGE } from '@/lib/session'
import { checkLogin } from '@/lib/users'

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
    if (!allow(`login:${ip}`)) throw new HttpError(429, 'Too many attempts. Try again in a minute.')
    const { user, password } = LoginInput.parse(await request.json())
    const role = checkLogin(user, password)
    if (!role) throw new HttpError(401, 'Wrong user or password')
    const response = NextResponse.json({ ok: true })
    response.cookies.set(COOKIE, await createToken(user, role), {
      httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: MAX_AGE,
    })
    return response
  } catch (error) {
    return errorResponse(error)
  }
}
