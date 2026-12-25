import { calculateMplokaki } from '@/lib/tax/mplokaki'
import type { EfkaCategoryId } from '@/lib/tax/schemas'
import { parseFields } from '@/shared/parse'

export interface MplokakiFields {
  monthly: string
  children: string
  age: string
  /** The person confirms that Article 12 applies. There is no estimate without it. */
  qualified: boolean
  insuranceMethod: 'category' | 'article39'
  efka: EfkaCategoryId
  additionalInsurance: string
  workerInsurance: string
  actualWithholding: boolean
  withheld: string
}

export const MPLOKAKI_FIELDS: MplokakiFields = {
  monthly: '',
  children: '0',
  age: '35',
  qualified: false,
  insuranceMethod: 'category',
  efka: '1st',
  additionalInsurance: '0',
  workerInsurance: '',
  actualWithholding: false,
  withheld: '',
}

export function estimateMplokaki(fields: MplokakiFields) {
  const byCategory = fields.insuranceMethod === 'category'
  const numbers = parseFields({
    monthlyInvoiced: [fields.monthly, 'monthly'],
    children: [fields.children, 'children'],
    age: [fields.age, 'age'],
    contribution: [byCategory ? fields.additionalInsurance : fields.workerInsurance, 'amount'],
    withheld: [fields.actualWithholding ? fields.withheld : '0', 'amount'],
  })
  if (!numbers || !fields.qualified) {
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
