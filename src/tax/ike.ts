import {
  CORPORATE_PREPAYMENT_RATE,
  CORPORATE_PREPAYMENT_RATE_REDUCED,
  CORPORATE_TAX_RATE,
  DIVIDEND_TAX_RATE,
  type EfkaCategoryId,
  type HeadOfficeLevy,
  IKE_ANNUAL_GEMI_FEE,
  IKE_LEGAL_RESERVE_RATE,
} from './constants'
import { getAnnualEfka } from './efka'
import { roundMoney } from './money'

interface IkeInput {
  annualRevenue: number
  annualExpenses?: number | undefined
  efkaCategory?: EfkaCategoryId | undefined
  additionalMonthlyInsurance?: number | undefined
  headOfficeLevy?: HeadOfficeLevy | undefined
  reducedPrepayment?: boolean | undefined
  distributionPercent?: number | undefined
}

/** Full-year estimate for a sole owner-manager who takes dividends only. */
export function calculateIke({
  annualRevenue,
  annualExpenses = 0,
  efkaCategory = '1st',
  additionalMonthlyInsurance = 0,
  headOfficeLevy = 0,
  reducedPrepayment = false,
  distributionPercent = 100,
}: IkeInput) {
  const annualGemiFee = IKE_ANNUAL_GEMI_FEE
  const annualEFKA = roundMoney(getAnnualEfka(efkaCategory) + additionalMonthlyInsurance * 12)

  const profitBeforeTax = roundMoney(annualRevenue - annualExpenses - annualGemiFee)
  const taxableProfit = Math.max(0, profitBeforeTax)
  const corporateTax = roundMoney(taxableProfit * CORPORATE_TAX_RATE)
  // The business levy is not deductible for corporate income tax.
  const profitAfterTax = roundMoney(profitBeforeTax - corporateTax - headOfficeLevy)
  const distributableProfit = Math.max(0, profitAfterTax)
  const legalReserve = roundMoney(distributableProfit * IKE_LEGAL_RESERVE_RATE)
  const grossDividend = roundMoney((distributableProfit - legalReserve) * (distributionPercent / 100))
  const dividendTax = roundMoney(grossDividend * DIVIDEND_TAX_RATE)
  const netDividend = roundMoney(grossDividend - dividendTax)
  const retainedProfit = roundMoney(distributableProfit - grossDividend)
  const operatingShortfall = Math.max(0, -profitAfterTax)
  const annualNet = roundMoney(netDividend - annualEFKA - operatingShortfall)
  const totalTaxesAnnual = roundMoney(corporateTax + dividendTax + headOfficeLevy + annualEFKA)

  const prepaymentRate = reducedPrepayment ? CORPORATE_PREPAYMENT_RATE_REDUCED : CORPORATE_PREPAYMENT_RATE
  const prepayment = roundMoney(corporateTax * prepaymentRate)
  const companyBalanceAfterPrepayment = roundMoney(profitAfterTax - grossDividend - prepayment)

  return {
    annualRevenue,
    annualExpenses,
    annualGemiFee,
    headOfficeLevy,
    annualEFKA,
    taxableProfit,
    corporateTax,
    profitAfterTax,
    legalReserve,
    grossDividend,
    dividendTax,
    retainedProfit,
    operatingShortfall,
    totalTaxesAnnual,
    annualNet,
    monthlyNet: roundMoney(annualNet / 12),
    effectiveTaxRate: annualRevenue > 0 ? totalTaxesAnnual / annualRevenue : 0,
    prepaymentRate,
    prepayment,
    companyBalanceAfterPrepayment,
  }
}

export type IkeResult = ReturnType<typeof calculateIke>
