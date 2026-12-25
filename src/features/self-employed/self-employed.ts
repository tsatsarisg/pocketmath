import { calculateSelfEmployed } from '@/lib/tax/self-employed'
import type { EfkaCategoryId } from '@/lib/tax/types'
import { parseField, parseFields } from '@/shared/parse'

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
  expenses: '0',
  years: '4',
  age: '35',
  children: '0',
  efka: '1st',
  additionalInsurance: '0',
  minimumIncome: '',
  firstDeclaration: false,
}

/** The minimum taxable income applies after the third year. Until then, what the field holds does not matter. */
export const needsMinimumIncome = (years: string) => (parseField(years, 'years') ?? 0) > 3

export const applicableMinimumIncome = (minimumIncome: string, years: string) =>
  needsMinimumIncome(years) ? minimumIncome : '0'

export function estimateSelfEmployed(fields: SelfEmployedFields) {
  const numbers = parseFields({
    monthlyRevenue: [fields.monthly, 'monthly'],
    monthlyExpenses: [fields.expenses, 'expenses'],
    yearsInBusiness: [fields.years, 'years'],
    age: [fields.age, 'age'],
    children: [fields.children, 'children'],
    additionalMonthlyInsurance: [fields.additionalInsurance, 'amount'],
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
