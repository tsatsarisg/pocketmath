import type { TFunction } from 'i18next'

import type { SelfEmployedResult } from '@/lib/tax/types'
import { formatPercent } from '@/shared/format'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export function selfEmployedRows(t: TFunction, result: SelfEmployedResult): (BreakdownRow | false)[] {
  return [
    { label: t('results.revenue'), value: result.annualRevenue },
    result.annualExpenses > 0 && { label: t('breakdown.expenses'), value: -result.annualExpenses },
    { label: t('breakdown.efka'), value: -result.annualEFKA },
    { label: t('breakdown.selfEmployed.actualProfit'), value: result.actualProfit },
    { label: t('breakdown.selfEmployed.minimumIncome'), value: result.minimumTaxableIncome },
    { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
    { label: t('breakdown.grossTax'), value: -result.grossTax },
    result.firstYearBenefit > 0 && {
      label: t('breakdown.selfEmployed.firstYearBenefit'),
      sub: t('breakdown.selfEmployed.firstYearBenefitSub'),
      value: result.firstYearBenefit,
      credit: true,
    },
    { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
    {
      label: t('breakdown.selfEmployed.prepayment'),
      sub: `${formatPercent(result.prepaymentRate)} ${t('breakdown.selfEmployed.prepaymentSub')}`,
      value: -result.prepayment,
    },
    {
      label: t('breakdown.selfEmployed.totalTaxWithPrepayment'),
      value: -result.totalTaxWithPrepayment,
      strong: true,
    },
    { label: t('breakdown.netIncome'), value: result.annualNet, strong: true },
    {
      label: t('breakdown.selfEmployed.netAfterPrepayment'),
      sub: t('breakdown.selfEmployed.cashHelp'),
      value: result.netAfterPrepayment,
    },
    { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
  ]
}
