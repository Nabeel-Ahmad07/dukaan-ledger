import { NextResponse } from 'next/server'
import { store } from '@/lib/data'

// Relies on middleware.ts to block visitors who are not signed in.
export async function GET() {
  return NextResponse.json(store.customers)
}
