import type { TFunction } from 'i18next'

import type { MplokakiResult } from '@/lib/tax/mplokaki'
import { formatPercent } from '@/shared/format'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export function mplokakiRows(t: TFunction, result: MplokakiResult): (BreakdownRow | false)[] {
  const owes = result.balanceDue > 0
  return [
    { label: t('breakdown.mplokaki.grossInvoiced'), value: result.annualGrossInvoiced },
    { label: t('breakdown.efka'), value: -result.annualEFKA },
    { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
    { label: t('breakdown.grossTax'), value: -result.grossTax },
    result.taxCredit > 0 && { label: t('breakdown.taxCredit'), value: result.taxCredit, credit: true },
    { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
    { label: t('breakdown.mplokaki.totalWithheld'), value: -result.totalWithheld },
    {
      label: t(result.balanceDue >= 0 ? 'breakdown.mplokaki.balanceDue' : 'breakdown.mplokaki.refund'),
      value: Math.abs(result.balanceDue),
      negative: owes,
      strong: true,
    },
    { label: t('breakdown.netIncome'), value: result.annualNet, strong: true },
    { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
  ]
}
