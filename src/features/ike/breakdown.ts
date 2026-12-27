import type { TFunction } from 'i18next'

import { formatMoney, formatRate } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import { CORPORATE_TAX_RATE, DIVIDEND_TAX_RATE, IKE_LEGAL_RESERVE_RATE } from '@/tax/constants'
import type { IkeResult } from '@/tax/ike'

export function ikeSteps(t: TFunction, result: IkeResult, period: Period): BreakdownStep[] {
  const reserve = {
    rate: formatRate(IKE_LEGAL_RESERVE_RATE),
    amount: formatMoney(perPeriod(result.legalReserve, period, 12)),
  }
  return [
    {
      title: t('breakdown.steps.company'),
      rows: [
        { label: t('results.revenue'), value: result.annualRevenue },
        result.annualExpenses > 0 && { label: t('breakdown.expenses'), value: -result.annualExpenses },
        { label: t('ike.gemi'), value: -result.annualGemiFee },
        { label: t('ike.taxableProfit'), value: result.taxableProfit },
        { label: t('ike.corporateTax', { rate: formatRate(CORPORATE_TAX_RATE) }), value: -result.corporateTax },
        result.headOfficeLevy > 0 && { label: t('ike.levy'), value: -result.headOfficeLevy },
        {
          label: t('ike.profitAfterTax'),
          value: result.profitAfterTax,
          negative: result.profitAfterTax < 0,
          strong: true,
        },
      ],
    },
    {
      title: t('breakdown.steps.owner'),
      rows: [
        { label: t('ike.retainedProfit'), sub: t('ike.reserve', reserve), value: -result.retainedProfit },
        { label: t('ike.grossDividend'), value: result.grossDividend },
        { label: t('ike.dividendTax', { rate: formatRate(DIVIDEND_TAX_RATE) }), value: -result.dividendTax },
        { label: t('ike.personalEfka'), value: -result.annualEFKA },
        result.operatingShortfall > 0 && { label: t('ike.shortfall'), value: -result.operatingShortfall },
        { label: t('ike.net'), value: result.annualNet, negative: result.annualNet < 0, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.advance'),
      rows: [
        { label: t('ike.prepayment', { rate: formatRate(result.prepaymentRate) }), value: -result.prepayment },
        {
          label: t('ike.companyBalance'),
          sub: t('ike.companyBalanceHelp'),
          value: result.companyBalanceAfterPrepayment,
          negative: result.companyBalanceAfterPrepayment < 0,
          strong: true,
        },
      ],
    },
  ]
}
