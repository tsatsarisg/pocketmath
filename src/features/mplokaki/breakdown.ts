import type { TFunction } from 'i18next'

import { formatPercent } from '@/shared/format'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import type { MplokakiResult } from '@/tax/mplokaki'

export function mplokakiSteps(t: TFunction, result: MplokakiResult): BreakdownStep[] {
  const owes = result.balanceDue > 0
  return [
    {
      title: t('breakdown.steps.income'),
      rows: [
        { label: t('breakdown.mplokaki.grossInvoiced'), value: result.annualGrossInvoiced },
        { label: t('breakdown.efka'), value: -result.annualEFKA },
        { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.tax'),
      rows: [
        { label: t('breakdown.grossTax'), value: -result.grossTax },
        result.taxCredit > 0 && { label: t('breakdown.taxCredit'), value: result.taxCredit, credit: true },
        { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.net'),
      rows: [
        {
          label: t('breakdown.netIncome'),
          value: result.annualNet,
          negative: result.annualNet < 0,
          strong: true,
        },
        { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
      ],
    },
    {
      title: t('breakdown.steps.settlement'),
      rows: [
        { label: t('breakdown.mplokaki.totalWithheld'), value: result.totalWithheld },
        {
          label: t(result.balanceDue >= 0 ? 'breakdown.mplokaki.balanceDue' : 'breakdown.mplokaki.refund'),
          value: Math.abs(result.balanceDue),
          negative: owes,
          strong: true,
        },
      ],
    },
  ]
}
