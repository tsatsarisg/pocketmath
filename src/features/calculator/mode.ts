import type { ReactNode } from 'react'

import type { PaymentsPerYear, Period } from '@/shared/period'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export const MODES = ['employee', 'self-employed', 'mplokaki', 'ike', 'partnership'] as const
export type Mode = (typeof MODES)[number]

/** What each work type gives the calculator page. */
export interface ModeView {
  inputs: ReactNode
  /** Whether an amount has been typed. Without one, a missing result is not a mistake. */
  hasInput: boolean
  /** Why there is no result, when it is something other than an invalid field. */
  problem?: string | undefined
  result: ModeResult | null
}

/** Amounts are for the whole year. */
export interface ModeResult {
  gross: number
  taxes: number
  net: number
  labels: { gross: string; taxes: string; net: string }
  payments: PaymentsPerYear
  rows: (period: Period) => readonly (BreakdownRow | false)[]
}
