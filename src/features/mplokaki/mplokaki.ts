import { parseFields } from '@/shared/parse'
import type { EfkaCategoryId } from '@/tax/constants'
import { calculateMplokaki } from '@/tax/mplokaki'

export interface MplokakiFields {
  monthly: string
  children: string
  age: string
  insuranceMethod: 'category' | 'article39'
  efka: EfkaCategoryId
  additionalInsurance: string
  workerInsurance: string
  actualWithholding: boolean
  withheld: string
}

export const MPLOKAKI_FIELDS: MplokakiFields = {
  monthly: '',
  children: '',
  age: '35',
  insuranceMethod: 'category',
  efka: '1st',
  additionalInsurance: '',
  workerInsurance: '',
  actualWithholding: false,
  withheld: '',
}

/** Assumes that Article 12 applies. The page says so next to the result. */
export function estimateMplokaki(fields: MplokakiFields) {
  const byCategory = fields.insuranceMethod === 'category'
  const numbers = parseFields({
    monthlyInvoiced: [fields.monthly, 'monthly'],
    children: [fields.children, 'children'],
    age: [fields.age, 'age'],
    contribution: byCategory ? [fields.additionalInsurance, 'contributions'] : [fields.workerInsurance, 'amount'],
    withheld: [fields.actualWithholding ? fields.withheld : '0', 'amount'],
  })
  if (!numbers) {
    return null
  }
  const { monthlyInvoiced, children, age, contribution, withheld } = numbers
  return calculateMplokaki({
    qualifiesForEmployeeTax: true,
    annualGrossInvoiced: monthlyInvoiced * 12,
    children,
    age,
    efkaCategory: fields.efka,
    insurance: byCategory
      ? { kind: 'category', additionalMonthly: contribution }
      : { kind: 'article39', annualWorkerContributions: contribution },
    annualWithheld: fields.actualWithholding ? withheld : undefined,
  })
}
