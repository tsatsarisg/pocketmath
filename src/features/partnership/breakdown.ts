import type { TFunction } from 'i18next'

import { CORPORATE_TAX_RATE } from '@/lib/tax/constants'
import type { PartnershipResult } from '@/lib/tax/partnership'
import { formatRate } from '@/shared/format'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export function partnershipRows(t: TFunction, result: PartnershipResult): (BreakdownRow | false)[] {
  return [
    { label: t('results.revenue'), value: result.annualRevenue },
    { label: t('breakdown.expenses'), value: -result.annualExpenses },
    { label: t('ike.gemi'), value: -result.annualGemiFee },
    { label: t('partnership.partnerEfkaCost'), value: -result.annualPartnerEfka },
    { label: t('partnership.otherPartnerEfkaCost'), value: -result.annualOtherPartnerEfka },
    { label: t('ike.taxableProfit'), value: result.taxableProfit },
    { label: t('ike.corporateTax', { rate: formatRate(CORPORATE_TAX_RATE) }), value: -result.corporateTax },
    { label: t('ike.levy'), value: -result.headOfficeLevy },
    { label: t('ike.profitAfterTax'), value: result.profitAfterTax },
    { label: t('partnership.retainedProfit'), value: result.retainedProfit },
    { label: t('partnership.distributedProfit'), value: result.distribution },
    { label: t('partnership.grossShare'), value: result.grossPartnerDistribution },
    {
      label: t('partnership.dividendTax', { rate: formatRate(result.dividendTaxRate) }),
      value: -result.partnerDividendTax,
    },
    { label: t('partnership.otherPartnerNet'), value: result.otherPartnerNet },
    result.partnerShortfall > 0 && {
      label: t('partnership.shortfall'),
      sub: t('partnership.shortfallHelp'),
      value: -result.partnerShortfall,
    },
    { label: t('ike.net'), value: result.annualNet, strong: true },
    { label: t('ike.prepayment', { rate: formatRate(result.prepaymentRate) }), value: -result.prepayment },
    {
      label: t('partnership.companyBalance'),
      sub: t('ike.companyBalanceHelp'),
      value: result.companyBalanceAfterPrepayment,
    },
  ]
}
