import type { TFunction } from 'i18next'

import { formatMoney, formatPercent, formatRate } from '@/shared/format'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import { NEW_BUSINESS_MAX_REVENUE } from '@/tax/constants'
import type { SelfEmployedResult } from '@/tax/self-employed'

export function selfEmployedSteps(t: TFunction, result: SelfEmployedResult): BreakdownStep[] {
  return [
    {
      title: t('breakdown.steps.income'),
      rows: [
        { label: t('results.revenue'), value: result.annualRevenue },
        result.annualExpenses > 0 && { label: t('breakdown.expenses'), value: -result.annualExpenses },
        { label: t('breakdown.efka'), value: -result.annualEFKA },
        {
          label: t('breakdown.selfEmployed.actualProfit'),
          value: result.actualProfit,
          negative: result.actualProfit < 0,
        },
        result.minimumTaxableIncome > 0 && {
          label: t('breakdown.selfEmployed.minimumIncome'),
          value: result.minimumTaxableIncome,
        },
        { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.tax'),
      rows: [
        { label: t('breakdown.grossTax'), value: -result.grossTax },
        result.firstYearBenefit > 0 && {
          label: t('breakdown.selfEmployed.firstYearBenefit'),
          sub: t('breakdown.selfEmployed.firstYearBenefitSub', { limit: formatMoney(NEW_BUSINESS_MAX_REVENUE) }),
          value: result.firstYearBenefit,
          credit: true,
        },
        { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.net'),
      rows: [
        { label: t('breakdown.netIncome'), value: result.annualNet, negative: result.annualNet < 0, strong: true },
        { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
      ],
    },
    {
      title: t('breakdown.steps.advance'),
      rows: [
        {
          label: t('breakdown.selfEmployed.prepayment'),
          sub: `${formatRate(result.prepaymentRate)} ${t('breakdown.selfEmployed.prepaymentSub')}`,
          value: -result.prepayment,
        },
        { label: t('breakdown.selfEmployed.totalTaxWithPrepayment'), value: -result.totalTaxWithPrepayment },
        {
          label: t('breakdown.selfEmployed.netAfterPrepayment'),
          sub: t('breakdown.selfEmployed.cashHelp'),
          value: result.netAfterPrepayment,
          negative: result.netAfterPrepayment < 0,
          strong: true,
        },
      ],
    },
  ]
}
