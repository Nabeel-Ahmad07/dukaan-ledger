import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/api'
import { listCustomers } from '@/lib/dal'

export async function GET() {
  try {
    return NextResponse.json(await listCustomers()) // checks the owner role itself
  } catch (error) {
    return errorResponse(error)
  }
}
