import 'server-only'
import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { HttpError } from './dal'

// One place decides what an error looks like to the client.
export function errorResponse(error: unknown) {
  if (error instanceof HttpError) return NextResponse.json({ error: error.message }, { status: error.status })
  if (error instanceof ZodError) {
    const fields = error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }))
    return NextResponse.json({ error: 'Invalid input', fields }, { status: 400 })
  }
  if (error instanceof SyntaxError) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  console.error(error) // details stay in the server log
  return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
}
