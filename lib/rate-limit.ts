import 'server-only'

const hits = new Map<string, { count: number; resetAt: number }>()

// Fixed window kept in memory. Use a shared store such as Redis when there is more than one instance.
export function allow(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now()
  if (hits.size > 10_000) for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k)
  const entry = hits.get(key)
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  entry.count += 1
  return entry.count <= limit
}
