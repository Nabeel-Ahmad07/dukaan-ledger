import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/api'
import { recordSale, requireUser } from '@/lib/dal'
import { SaleInput } from '@/lib/schemas'

export async function POST(request: Request) {
  try {
    await requireUser()
    const input = SaleInput.parse(await request.json())
    return NextResponse.json(await recordSale(input), { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
