import type { Mode } from '@/features/calculator/mode'
import { PARTNERSHIP_SETUP, type PartnershipSetup, readPartnershipSetup } from '@/features/partnership/partnership'
import { applicableMinimumIncome, isFirstYear } from '@/features/self-employed/self-employed'
import { isBlank, parseFields } from '@/shared/parse'
import { compareAll, type CompareEntry } from '@/tax/compare'
import type { EfkaCategoryId, HeadOfficeLevy } from '@/tax/constants'

import { getAnnualOffer, type Offer } from './offer-amount'

export interface CompareFields {
  offer: Offer
  commonExpenses: string
  selfEmployedExpenses: string
  ikeExpenses: string
  ikeLevy: HeadOfficeLevy
  efka: EfkaCategoryId
  age: string
  children: string
  years: string
  minimumIncome: string
  reducedPrepayment: boolean
  withEmployee: boolean
  withMplokaki: boolean
  withPartnership: boolean
  partnership: PartnershipSetup
}

export const COMPARE_FIELDS: CompareFields = {
  offer: { amount: '', period: 'monthly' },
  commonExpenses: '',
  selfEmployedExpenses: '0',
  ikeExpenses: '0',
  ikeLevy: 0,
  efka: '1st',
  age: '35',
  children: '0',
  years: '1',
  minimumIncome: '',
  reducedPrepayment: true,
  withEmployee: false,
  withMplokaki: false,
  withPartnership: false,
  partnership: PARTNERSHIP_SETUP,
}

export interface RankedOption extends CompareEntry {
  mode: Mode
}

/** The included work types from the highest net income to the lowest, or null when a field is not valid. */
export function rankOptions(fields: CompareFields): RankedOption[] | null {
  const annualRevenue = getAnnualOffer(fields.offer)
  const numbers = parseFields({
    common: [isBlank(fields.commonExpenses) ? '0' : fields.commonExpenses, 'expenses'],
    selfEmployed: [fields.selfEmployedExpenses, 'expenses'],
    ike: [fields.ikeExpenses, 'expenses'],
    age: [fields.age, 'age'],
    children: [fields.children, 'children'],
    yearsInBusiness: [fields.years, 'years'],
    minimumIncome: [applicableMinimumIncome(fields.minimumIncome, fields.years), 'amount'],
  })
  const partnership = fields.withPartnership ? readPartnershipSetup(fields.partnership) : undefined
  if (annualRevenue === null || !numbers || partnership === null) {
    return null
  }

  const { common, selfEmployed, ike, age, children, yearsInBusiness, minimumIncome } = numbers
  const entries = compareAll(annualRevenue, minimumIncome, {
    age,
    children,
    yearsInBusiness,
    efkaCategory: fields.efka,
    firstIncomeDeclaration: isFirstYear(fields.years),
    reducedCorporatePrepayment: fields.reducedPrepayment,
    annualInvoiceExpenses: common * 12,
    annualSelfEmployedExpenses: (selfEmployed + common) * 12,
    annualIkeExpenses: (ike + common) * 12,
    ikeHeadOfficeLevy: fields.ikeLevy,
    ...(partnership && {
      partnership: { ...partnership, annualExpenses: partnership.annualExpenses + common * 12 },
    }),
  })

  const included: Mode[] = ['self-employed', 'ike']
  if (fields.withEmployee) {
    included.push('employee')
  }
  if (fields.withMplokaki) {
    included.push('mplokaki')
  }
  if (fields.withPartnership) {
    included.push('partnership')
  }
  return included.map((mode) => ({ mode, ...entries[mode] })).toSorted((a, b) => b.annualNet - a.annualNet)
}
