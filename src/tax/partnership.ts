import {
  CORPORATE_PREPAYMENT_RATE,
  CORPORATE_PREPAYMENT_RATE_REDUCED,
  CORPORATE_TAX_RATE,
  DIVIDEND_TAX_RATE,
  type HeadOfficeLevy,
  PARTNERSHIP_ANNUAL_GEMI_FEE,
} from './constants'
import { getMonthlyEfka } from './efka'
import { roundMoney } from './money'

export const PARTNERSHIP_BOOKKEEPING = ['singleEntry', 'doubleEntry'] as const
export type PartnershipBookkeeping = (typeof PARTNERSHIP_BOOKKEEPING)[number]

export const DEFAULT_PARTNER_MONTHLY_EFKA = getMonthlyEfka('1st')
export const DEFAULT_PARTNER_PROFIT_SHARE = 99

export interface PartnershipInput {
  annualRevenue: number
  annualExpenses?: number | undefined
  bookkeeping?: PartnershipBookkeeping | undefined
  /** Of the general partner, in percent. */
  partnerShare?: number | undefined
  monthlyPartnerEfka?: number | undefined
  monthlyOtherPartnerEfka?: number | undefined
  headOfficeLevy?: HeadOfficeLevy | undefined
  reducedPrepayment?: boolean | undefined
  distributionPercent?: number | undefined
}

/** Full-year E.E. with the user as general partner and deductible EFKA costs for both partners. */
export function calculatePartnership({
  annualRevenue,
  annualExpenses = 0,
  bookkeeping = 'singleEntry',
  partnerShare = DEFAULT_PARTNER_PROFIT_SHARE,
  monthlyPartnerEfka = DEFAULT_PARTNER_MONTHLY_EFKA,
  monthlyOtherPartnerEfka = DEFAULT_PARTNER_MONTHLY_EFKA,
  headOfficeLevy = 0,
  reducedPrepayment = false,
  distributionPercent = 100,
}: PartnershipInput) {
  const annualGemiFee = PARTNERSHIP_ANNUAL_GEMI_FEE
  const annualPartnerEfka = roundMoney(monthlyPartnerEfka * 12)
  const annualOtherPartnerEfka = roundMoney(monthlyOtherPartnerEfka * 12)
  const annualEfka = roundMoney(annualPartnerEfka + annualOtherPartnerEfka)
  const profitBeforeTax = roundMoney(annualRevenue - annualExpenses - annualGemiFee - annualEfka)
  const taxableProfit = Math.max(0, profitBeforeTax)
  const corporateTax = roundMoney(taxableProfit * CORPORATE_TAX_RATE)
  const profitAfterTax = roundMoney(profitBeforeTax - corporateTax - headOfficeLevy)
  const distributableProfit = Math.max(0, profitAfterTax)
  const distribution = roundMoney(distributableProfit * (distributionPercent / 100))
  const retainedProfit = roundMoney(distributableProfit - distribution)
  const grossPartnerDistribution = roundMoney(distribution * (partnerShare / 100))
  const grossOtherPartnerDistribution = roundMoney(distribution - grossPartnerDistribution)
  const dividendTaxRate = bookkeeping === 'doubleEntry' ? DIVIDEND_TAX_RATE : 0
  const partnerDividendTax = roundMoney(grossPartnerDistribution * dividendTaxRate)
  const otherPartnerDividendTax = roundMoney(grossOtherPartnerDistribution * dividendTaxRate)
  const otherPartnerNet = roundMoney(grossOtherPartnerDistribution - otherPartnerDividendTax)
  const partnerShortfall = roundMoney(Math.max(0, -profitAfterTax) * (partnerShare / 100))
  const annualNet = roundMoney(grossPartnerDistribution - partnerDividendTax - partnerShortfall)
  const totalTaxesAnnual = roundMoney(
    corporateTax + partnerDividendTax + otherPartnerDividendTax + headOfficeLevy + annualEfka,
  )
  const prepaymentRate = reducedPrepayment ? CORPORATE_PREPAYMENT_RATE_REDUCED : CORPORATE_PREPAYMENT_RATE
  const prepayment = roundMoney(corporateTax * prepaymentRate)

  return {
    annualRevenue,
    annualExpenses,
    annualGemiFee,
    annualPartnerEfka,
    annualOtherPartnerEfka,
    headOfficeLevy,
    taxableProfit,
    corporateTax,
    profitAfterTax,
    distribution,
    retainedProfit,
    grossPartnerDistribution,
    dividendTaxRate,
    partnerDividendTax,
    otherPartnerNet,
    partnerShortfall,
    totalTaxesAnnual,
    annualNet,
    monthlyNet: roundMoney(annualNet / 12),
    effectiveTaxRate: annualRevenue > 0 ? totalTaxesAnnual / annualRevenue : 0,
    prepaymentRate,
    prepayment,
    companyBalanceAfterPrepayment: roundMoney(profitAfterTax - distribution - prepayment),
  }
}

export type PartnershipResult = ReturnType<typeof calculatePartnership>
