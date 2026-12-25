import { calculateTax } from './calculate-tax'
import {
  MINIMUM_INCOME_EXEMPT_YEARS,
  NEW_BUSINESS_DISCOUNT,
  NEW_BUSINESS_MAX_REVENUE,
  NEW_BUSINESS_MAX_YEARS,
  PREPAYMENT_RATE_FIRST_YEAR,
  PREPAYMENT_RATE_STANDARD,
} from './constants'
import { getAnnualEfka, isEfkaAvailable } from './efka'
import { roundMoney } from './money'
import { AgeSchema, AmountSchema, ChildrenSchema, EfkaCategoryIdSchema } from './schemas'
import { z } from './zod'

const SelfEmployedInputSchema = z.object({
  annualRevenue: AmountSchema,
  annualExpenses: AmountSchema.default(0),
  efkaCategory: EfkaCategoryIdSchema.default('1st'),
  additionalMonthlyInsurance: AmountSchema.default(0),
  age: AgeSchema,
  children: ChildrenSchema,
  yearsInBusiness: z.number().int().min(1).default(4),
  /** The final amount after exemptions and reductions. Required once `minimumIncomeApplies`. */
  minimumTaxableIncome: AmountSchema.optional(),
  firstIncomeDeclaration: z.boolean().default(false),
})

export type SelfEmployedInput = z.input<typeof SelfEmployedInputSchema>

export const minimumIncomeApplies = (yearsInBusiness: number) => yearsInBusiness > MINIMUM_INCOME_EXEMPT_YEARS

/** Full-year business estimate with the applicable minimum supplied after all adjustments. */
export function calculateSelfEmployed(input: SelfEmployedInput) {
  const {
    annualRevenue,
    annualExpenses,
    efkaCategory,
    additionalMonthlyInsurance,
    age,
    children,
    yearsInBusiness,
    minimumTaxableIncome: suppliedMinimum,
    firstIncomeDeclaration,
  } = SelfEmployedInputSchema.parse(input)
  const minimumTaxableIncome = minimumIncomeApplies(yearsInBusiness) ? suppliedMinimum : 0
  if (minimumTaxableIncome === undefined) {
    throw new Error('The applicable annual minimum taxable income is required after year three.')
  }
  if (!isEfkaAvailable(efkaCategory, yearsInBusiness)) {
    throw new Error('The special EFKA category requires eligibility within the first five years.')
  }

  const annualEFKA = roundMoney(getAnnualEfka(efkaCategory) + additionalMonthlyInsurance * 12)
  const actualProfit = roundMoney(annualRevenue - annualExpenses - annualEFKA)
  const taxableIncome = Math.max(0, actualProfit, minimumTaxableIncome)
  const taxBreakdown = calculateTax(taxableIncome, children, age)
  const { grossTax } = taxBreakdown
  // Relief halves the actual first-bracket tax, so youth/family exemptions cannot be deducted twice.
  const isNewBusiness = yearsInBusiness <= NEW_BUSINESS_MAX_YEARS && annualRevenue <= NEW_BUSINESS_MAX_REVENUE
  const firstYearBenefit = isNewBusiness ? roundMoney((taxBreakdown.brackets[0]?.tax ?? 0) * NEW_BUSINESS_DISCOUNT) : 0
  const annualTax = roundMoney(grossTax - firstYearBenefit)
  const totalTaxesAnnual = roundMoney(annualTax + annualEFKA)
  const annualNet = roundMoney(actualProfit - annualTax)
  const prepaymentRate = firstIncomeDeclaration ? PREPAYMENT_RATE_FIRST_YEAR : PREPAYMENT_RATE_STANDARD
  const prepayment = roundMoney(annualTax * prepaymentRate)

  return {
    annualRevenue,
    annualExpenses,
    annualEFKA,
    actualProfit,
    minimumTaxableIncome,
    taxableIncome,
    grossTax,
    firstYearBenefit,
    annualTax,
    totalTaxesAnnual,
    prepaymentRate,
    prepayment,
    totalTaxWithPrepayment: roundMoney(annualTax + prepayment),
    annualNet,
    monthlyNet: roundMoney(annualNet / 12),
    netAfterPrepayment: roundMoney(annualNet - prepayment),
    effectiveTaxRate: annualRevenue > 0 ? totalTaxesAnnual / annualRevenue : 0,
    taxBreakdown,
  }
}

export type SelfEmployedResult = ReturnType<typeof calculateSelfEmployed>
