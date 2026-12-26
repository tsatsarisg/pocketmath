import { calculateTax, DEFAULT_AGE, type Person } from './calculate-tax'
import {
  type EfkaCategoryId,
  MINIMUM_INCOME_EXEMPT_YEARS,
  NEW_BUSINESS_DISCOUNT,
  NEW_BUSINESS_MAX_REVENUE,
  NEW_BUSINESS_MAX_YEARS,
  PREPAYMENT_RATE_FIRST_YEAR,
  PREPAYMENT_RATE_STANDARD,
} from './constants'
import { getAnnualEfka, isEfkaAvailable } from './efka'
import { roundMoney } from './money'

interface SelfEmployedInput extends Person {
  annualRevenue: number
  annualExpenses?: number | undefined
  efkaCategory?: EfkaCategoryId | undefined
  additionalMonthlyInsurance?: number | undefined
  yearsInBusiness?: number | undefined
  /** The final amount after exemptions and reductions. Required once `minimumIncomeApplies`. */
  minimumTaxableIncome?: number | undefined
  firstIncomeDeclaration?: boolean | undefined
}

export const minimumIncomeApplies = (yearsInBusiness: number) => yearsInBusiness > MINIMUM_INCOME_EXEMPT_YEARS

/** Full-year business estimate with the applicable minimum supplied after all adjustments. */
export function calculateSelfEmployed({
  annualRevenue,
  annualExpenses = 0,
  efkaCategory = '1st',
  additionalMonthlyInsurance = 0,
  age = DEFAULT_AGE,
  children = 0,
  yearsInBusiness = 4,
  minimumTaxableIncome: suppliedMinimum,
  firstIncomeDeclaration = false,
}: SelfEmployedInput) {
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
  const { grossTax, firstBracketTax } = calculateTax(taxableIncome, children, age)
  // Relief halves the actual first-bracket tax, so youth/family exemptions cannot be deducted twice.
  const isNewBusiness = yearsInBusiness <= NEW_BUSINESS_MAX_YEARS && annualRevenue <= NEW_BUSINESS_MAX_REVENUE
  const firstYearBenefit = isNewBusiness ? roundMoney(firstBracketTax * NEW_BUSINESS_DISCOUNT) : 0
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
  }
}

export type SelfEmployedResult = ReturnType<typeof calculateSelfEmployed>
