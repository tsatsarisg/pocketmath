import type { TFunction } from 'i18next'

import { formatRate } from '@/shared/format'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import { CORPORATE_TAX_RATE } from '@/tax/constants'
import type { PartnershipResult } from '@/tax/partnership'

export function partnershipSteps(t: TFunction, result: PartnershipResult): BreakdownStep[] {
  return [
    {
      title: t('breakdown.steps.company'),
      rows: [
        { label: t('results.revenue'), value: result.annualRevenue },
        result.annualExpenses > 0 && { label: t('breakdown.expenses'), value: -result.annualExpenses },
        { label: t('ike.gemi'), value: -result.annualGemiFee },
        { label: t('partnership.partnerEfkaCost'), value: -result.annualPartnerEfka },
        { label: t('partnership.otherPartnerEfkaCost'), value: -result.annualOtherPartnerEfka },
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
        result.retainedProfit > 0 && { label: t('partnership.retainedProfit'), value: -result.retainedProfit },
        { label: t('partnership.distributedProfit'), value: result.distribution },
        { label: t('partnership.otherPartnerNet'), value: result.otherPartnerNet },
        { label: t('partnership.grossShare'), value: result.grossPartnerDistribution },
        result.partnerDividendTax > 0 && {
          label: t('partnership.dividendTax', { rate: formatRate(result.dividendTaxRate) }),
          value: -result.partnerDividendTax,
        },
        result.partnerShortfall > 0 && {
          label: t('partnership.shortfall'),
          sub: t('partnership.shortfallHelp'),
          value: -result.partnerShortfall,
        },
        { label: t('ike.net'), value: result.annualNet, negative: result.annualNet < 0, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.advance'),
      rows: [
        { label: t('ike.prepayment', { rate: formatRate(result.prepaymentRate) }), value: -result.prepayment },
        {
          label: t('partnership.companyBalance'),
          sub: t('ike.companyBalanceHelp'),
          value: result.companyBalanceAfterPrepayment,
          negative: result.companyBalanceAfterPrepayment < 0,
          strong: true,
        },
      ],
    },
  ]
}
