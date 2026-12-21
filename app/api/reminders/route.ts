import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/api'
import { sendReminder } from '@/lib/reminders'
import { ReminderInput } from '@/lib/schemas'

export async function POST(request: Request) {
  try {
    const { customerId } = ReminderInput.parse(await request.json())
    return NextResponse.json(await sendReminder(customerId))
  } catch (error) {
    return errorResponse(error)
  }
}
