import type { ReactNode } from 'react'

import { createKept } from '@/shared/kept'
import type { PaymentsPerYear, Period } from '@/shared/period'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import type { MoneyPart } from '@/shared/ui/money-split'
import { roundMoney } from '@/tax/money'

export const MODES = ['employee', 'self-employed', 'mplokaki', 'ike', 'partnership'] as const
export type Mode = (typeof MODES)[number]

/** What the calculator showed last. The comparison starts from its amount. */
export const CALCULATOR = createKept<{ mode: Mode; period: Period; amount: string }>({
  mode: 'employee',
  period: 'monthly',
  amount: '',
})

/** What each work type gives the calculator page. */
export interface ModeView {
  /** The one field that is needed for an answer, and what is typed in it. */
  amountField: ReactNode
  amount: string
  /** The other fields. They start from common answers, which the summary names. */
  details: ReactNode
  summary: readonly string[]
  /** Who the estimate is for, when it does not fit everyone of this work type. */
  note?: string
  result: ModeResult | null
}

/** Amounts are for the whole year. */
export interface ModeResult extends Totals {
  payments: PaymentsPerYear
  steps: (period: Period) => readonly BreakdownStep[]
}

interface Totals {
  gross: number
  expenses?: number
  taxes: number
  net: number
  /** `rest` names what is neither tax nor the person's own, such as profit that stays in a company. */
  labels: { gross: string; expenses?: string; taxes: string; rest?: string }
}

/** What becomes of the gross amount. The parts add up to it, so nothing is left unexplained. */
export function moneyParts({ gross, expenses = 0, taxes, net, labels }: Totals, netLabel: string): MoneyPart[] {
  const parts: MoneyPart[] = [
    { kind: 'net', label: netLabel, value: net },
    { kind: 'taxes', label: labels.taxes, value: taxes },
  ]
  const rest = roundMoney(gross - expenses - taxes - net)
  if (labels.rest !== undefined && rest !== 0) {
    parts.push({ kind: 'rest', label: labels.rest, value: rest })
  }
  if (labels.expenses !== undefined && expenses > 0) {
    parts.push({ kind: 'expenses', label: labels.expenses, value: expenses })
  }
  return parts
}
