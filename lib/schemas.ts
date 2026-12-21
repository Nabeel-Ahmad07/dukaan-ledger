import { z } from 'zod'

// strictObject rejects unknown keys, so a client cannot send its own price.
export const SaleInput = z.strictObject({
  productId: z.string().min(1).max(20),
  quantity: z.number().int().positive().max(1000),
})

export const ReminderInput = z.strictObject({ customerId: z.string().min(1).max(20) })
export const LoginInput = z.strictObject({ user: z.string().max(50), password: z.string().max(200) })
