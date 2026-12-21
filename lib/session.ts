export type Role = 'owner' | 'helper'
export type Session = { user: string; role: Role; exp: number }

export const COOKIE = 'session'
export const MAX_AGE = 60 * 60 // one hour

const enc = new TextEncoder()

async function key() {
  const secret = process.env.SESSION_SECRET
  if (!secret) throw new Error('SESSION_SECRET is not set')
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

export async function createToken(user: string, role: Role) {
  const payload = btoa(JSON.stringify({ user, role, exp: Date.now() + MAX_AGE * 1000 }))
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await key(), enc.encode(payload)))
  return `${payload}.${btoa(String.fromCharCode(...sig))}`
}

export async function readToken(token?: string): Promise<Session | null> {
  try {
    const [payload, sig] = (token ?? '').split('.')
    const bytes = Uint8Array.from(atob(sig), (c) => c.charCodeAt(0))
    if (!(await crypto.subtle.verify('HMAC', await key(), bytes, enc.encode(payload)))) return null
    const session = JSON.parse(atob(payload)) as Session
    return session.exp > Date.now() ? session : null
  } catch {
    return null
  }
}
