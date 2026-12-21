import { createHash, timingSafeEqual } from 'node:crypto'
import type { Role } from './session'

const hash = (s: string) => createHash('sha256').update(s).digest()

// Two demo users whose passwords come from environment variables.
export function checkLogin(user: unknown, password: unknown): Role | null {
  const expected = user === 'owner' ? process.env.OWNER_PASSWORD : user === 'helper' ? process.env.HELPER_PASSWORD : undefined
  if (!expected || typeof password !== 'string') return null
  return timingSafeEqual(hash(password), hash(expected)) ? (user as Role) : null
}
