// The inputs that several calculators share. Each calculator adds its own next to its formula.
import { z } from './zod'

export const EfkaCategoryIdSchema = z.enum(['special', '1st', '2nd', '3rd', '4th', '5th', '6th'])
export type EfkaCategoryId = z.infer<typeof EfkaCategoryIdSchema>

export const AmountSchema = z.number().min(0)
export const AgeSchema = z.number().int().min(16).max(120).default(35)
export const ChildrenSchema = z.number().int().min(0).default(0)
