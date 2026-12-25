import {
  CORPORATE_PREPAYMENT_RATE,
  CORPORATE_PREPAYMENT_RATE_REDUCED,
  CORPORATE_TAX_RATE,
  DIVIDEND_TAX_RATE,
  HEAD_OFFICE_LEVIES,
  IKE_ANNUAL_GEMI_FEE,
  IKE_LEGAL_RESERVE_RATE,
} from './constants'
import { getAnnualEfka } from './efka'
import { roundMoney } from './money'
import { AmountSchema, EfkaCategoryIdSchema } from './schemas'
import { z } from './zod'

const IkeInputSchema = z.object({
  annualRevenue: AmountSchema,
  annualExpenses: AmountSchema.default(0),
  efkaCategory: EfkaCategoryIdSchema.default('1st'),
  additionalMonthlyInsurance: AmountSchema.default(0),
  headOfficeLevy: z.literal(HEAD_OFFICE_LEVIES).default(0),
  reducedPrepayment: z.boolean().default(false),
  distributionPercent: AmountSchema.max(100).default(100),
})

export type IkeInput = z.input<typeof IkeInputSchema>

/** Full-year estimate for a sole owner-manager who takes dividends only. */
export function calculateIke(input: IkeInput) {
  const {
    annualRevenue,
    annualExpenses,
    efkaCategory,
    additionalMonthlyInsurance,
    headOfficeLevy,
    reducedPrepayment,
    distributionPercent,
  } = IkeInputSchema.parse(input)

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
    netDividend,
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
