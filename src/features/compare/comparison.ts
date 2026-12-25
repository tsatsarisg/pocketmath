import type { Mode } from '@/features/calculator/mode'
import { type PartnershipSetup, readPartnershipSetup } from '@/features/partnership/partnership'
import { applicableMinimumIncome } from '@/features/self-employed/self-employed'
import { compareAll, type CompareEntry } from '@/lib/tax/compare'
import type { HeadOfficeLevy } from '@/lib/tax/constants'
import type { EfkaCategoryId } from '@/lib/tax/schemas'
import { isBlank, parseFields } from '@/shared/parse'
import type { Period } from '@/shared/period'

import { getOfferAmounts } from './offer-amount'

export interface CompareFields {
  offer: string
  /** The period the offer was typed for. The page can show it for the other one. */
  offerPeriod: Period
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
}

export const COMPARE_FIELDS: CompareFields = {
  offer: '',
  offerPeriod: 'monthly',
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
}

export interface RankedOption extends CompareEntry {
  mode: Mode
}

/** The included work types from the highest net income to the lowest, or null when a field is not valid. */
export function rankOptions(fields: CompareFields, partnershipSetup: PartnershipSetup): RankedOption[] | null {
  const { monthlyGross, annualBusinessRevenue } = getOfferAmounts(fields.offer, fields.offerPeriod, fields.offerPeriod)
  const numbers = parseFields({
    common: [isBlank(fields.commonExpenses) ? '0' : fields.commonExpenses, 'expenses'],
    selfEmployed: [fields.selfEmployedExpenses, 'expenses'],
    ike: [fields.ikeExpenses, 'expenses'],
    age: [fields.age, 'age'],
    children: [fields.children, 'children'],
    yearsInBusiness: [fields.years, 'years'],
    minimumIncome: [applicableMinimumIncome(fields.minimumIncome, fields.years), 'amount'],
  })
  const partnership = fields.withPartnership ? readPartnershipSetup(partnershipSetup) : undefined
  if (monthlyGross === null || !numbers || partnership === null) {
    return null
  }

  const { common, selfEmployed, ike, age, children, yearsInBusiness, minimumIncome } = numbers
  const entries = compareAll(monthlyGross, minimumIncome, {
    age,
    children,
    yearsInBusiness,
    efkaCategory: fields.efka,
    firstIncomeDeclaration: yearsInBusiness === 1,
    reducedCorporatePrepayment: fields.reducedPrepayment,
    annualBusinessRevenue,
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
