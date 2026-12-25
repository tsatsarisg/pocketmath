import type { HeadOfficeLevy } from '@/lib/tax/constants'
import { calculateIke } from '@/lib/tax/ike'
import type { EfkaCategoryId } from '@/lib/tax/schemas'
import { parseFields } from '@/shared/parse'

export interface IkeFields {
  monthly: string
  expenses: string
  levy: HeadOfficeLevy
  distribution: string
  efka: EfkaCategoryId
  additionalInsurance: string
  reducedPrepayment: boolean
}

export const IKE_FIELDS: IkeFields = {
  monthly: '',
  expenses: '0',
  levy: 0,
  distribution: '100',
  efka: '1st',
  additionalInsurance: '0',
  reducedPrepayment: false,
}

export function estimateIke(fields: IkeFields) {
  const numbers = parseFields({
    monthlyRevenue: [fields.monthly, 'monthly'],
    monthlyExpenses: [fields.expenses, 'expenses'],
    additionalMonthlyInsurance: [fields.additionalInsurance, 'amount'],
    distributionPercent: [fields.distribution, 'percentage'],
  })
  if (!numbers) {
    return null
  }
  const { monthlyRevenue, monthlyExpenses, ...rest } = numbers
  return calculateIke({
    ...rest,
    annualRevenue: monthlyRevenue * 12,
    annualExpenses: monthlyExpenses * 12,
    efkaCategory: fields.efka,
    headOfficeLevy: fields.levy,
    reducedPrepayment: fields.reducedPrepayment,
  })
}
