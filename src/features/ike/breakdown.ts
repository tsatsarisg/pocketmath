import type { TFunction } from 'i18next'

import { CORPORATE_TAX_RATE, DIVIDEND_TAX_RATE, IKE_LEGAL_RESERVE_RATE } from '@/lib/tax/constants'
import type { IkeResult } from '@/lib/tax/ike'
import { formatMoney, formatRate } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export function ikeRows(t: TFunction, result: IkeResult, period: Period): (BreakdownRow | false)[] {
  const reserve = {
    rate: formatRate(IKE_LEGAL_RESERVE_RATE),
    amount: formatMoney(perPeriod(result.legalReserve, period, 12)),
  }
  return [
    { label: t('results.revenue'), value: result.annualRevenue },
    { label: t('breakdown.expenses'), value: -result.annualExpenses },
    { label: t('ike.gemi'), value: -result.annualGemiFee },
    { label: t('ike.taxableProfit'), value: result.taxableProfit },
    { label: t('ike.corporateTax', { rate: formatRate(CORPORATE_TAX_RATE) }), value: -result.corporateTax },
    { label: t('ike.levy'), value: -result.headOfficeLevy },
    { label: t('ike.profitAfterTax'), value: result.profitAfterTax },
    { label: t('ike.retainedProfit'), sub: t('ike.reserve', reserve), value: result.retainedProfit },
    { label: t('ike.grossDividend'), value: result.grossDividend },
    { label: t('ike.dividendTax', { rate: formatRate(DIVIDEND_TAX_RATE) }), value: -result.dividendTax },
    { label: t('ike.personalEfka'), value: -result.annualEFKA },
    result.operatingShortfall > 0 && { label: t('ike.shortfall'), value: -result.operatingShortfall },
    { label: t('ike.net'), value: result.annualNet, strong: true },
    { label: t('ike.prepayment', { rate: formatRate(result.prepaymentRate) }), value: -result.prepayment },
    {
      label: t('ike.companyBalance'),
      sub: t('ike.companyBalanceHelp'),
      value: result.companyBalanceAfterPrepayment,
    },
  ]
}
