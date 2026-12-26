import { parseField, parseFields } from '@/shared/parse'
import type { EfkaCategoryId } from '@/tax/constants'
import { isEfkaAvailable } from '@/tax/efka'
import { calculateSelfEmployed, minimumIncomeApplies } from '@/tax/self-employed'

export interface SelfEmployedFields {
  monthly: string
  expenses: string
  years: string
  age: string
  children: string
  efka: EfkaCategoryId
  additionalInsurance: string
  minimumIncome: string
  firstDeclaration: boolean
}

export const SELF_EMPLOYED_FIELDS: SelfEmployedFields = {
  monthly: '',
  expenses: '',
  years: '1',
  age: '35',
  children: '',
  efka: '1st',
  additionalInsurance: '',
  minimumIncome: '',
  firstDeclaration: true,
}

/** The year whose income is normally the first a business declares. */
export const isFirstYear = (years: string) => parseField(years, 'years') === 1

export function needsMinimumIncome(years: string) {
  const yearsInBusiness = parseField(years, 'years')
  return yearsInBusiness !== null && minimumIncomeApplies(yearsInBusiness)
}

/** While no minimum applies, what the field holds does not matter. */
export const applicableMinimumIncome = (minimumIncome: string, years: string) =>
  needsMinimumIncome(years) ? minimumIncome : '0'

/** The chosen category, or the 1st when the business is too old for the special one. */
export function eligibleEfka(category: EfkaCategoryId, years: string): EfkaCategoryId {
  const yearsInBusiness = parseField(years, 'years')
  return yearsInBusiness === null || isEfkaAvailable(category, yearsInBusiness) ? category : '1st'
}

export function estimateSelfEmployed(fields: SelfEmployedFields) {
  const numbers = parseFields({
    monthlyRevenue: [fields.monthly, 'monthly'],
    monthlyExpenses: [fields.expenses, 'expenses'],
    yearsInBusiness: [fields.years, 'years'],
    age: [fields.age, 'age'],
    children: [fields.children, 'children'],
    additionalMonthlyInsurance: [fields.additionalInsurance, 'contributions'],
    minimumTaxableIncome: [applicableMinimumIncome(fields.minimumIncome, fields.years), 'amount'],
  })
  if (!numbers) {
    return null
  }
  const { monthlyRevenue, monthlyExpenses, ...rest } = numbers
  return calculateSelfEmployed({
    ...rest,
    annualRevenue: monthlyRevenue * 12,
    annualExpenses: monthlyExpenses * 12,
    efkaCategory: fields.efka,
    firstIncomeDeclaration: fields.firstDeclaration,
  })
}
