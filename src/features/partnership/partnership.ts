import type { HeadOfficeLevy } from '@/lib/tax/constants'
import {
  calculatePartnership,
  DEFAULT_PARTNER_MONTHLY_EFKA,
  DEFAULT_PARTNER_PROFIT_SHARE,
  type PartnershipBookkeeping,
} from '@/lib/tax/partnership'
import { parseField, parseFields } from '@/shared/parse'

/** How the company is set up. The comparison asks for this too. */
export interface PartnershipSetup {
  expenses: string
  bookkeeping: PartnershipBookkeeping
  levy: HeadOfficeLevy
  share: string
  partnerEfka: string
  otherPartnerEfka: string
}

export interface PartnershipFields extends PartnershipSetup {
  monthly: string
  distribution: string
  reducedPrepayment: boolean
}

export const PARTNERSHIP_SETUP: PartnershipSetup = {
  expenses: '0',
  bookkeeping: 'singleEntry',
  levy: 0,
  share: String(DEFAULT_PARTNER_PROFIT_SHARE),
  partnerEfka: String(DEFAULT_PARTNER_MONTHLY_EFKA),
  otherPartnerEfka: String(DEFAULT_PARTNER_MONTHLY_EFKA),
}

export const PARTNERSHIP_FIELDS: PartnershipFields = {
  ...PARTNERSHIP_SETUP,
  monthly: '',
  distribution: '100',
  reducedPrepayment: false,
}

export function readPartnershipSetup(setup: PartnershipSetup) {
  const numbers = parseFields({
    monthlyExpenses: [setup.expenses, 'expenses'],
    partnerShare: [setup.share, 'profitShare'],
    monthlyPartnerEfka: [setup.partnerEfka, 'amount'],
    monthlyOtherPartnerEfka: [setup.otherPartnerEfka, 'amount'],
  })
  if (!numbers) {
    return null
  }
  const { monthlyExpenses, ...rest } = numbers
  return {
    ...rest,
    annualExpenses: monthlyExpenses * 12,
    bookkeeping: setup.bookkeeping,
    headOfficeLevy: setup.levy,
  }
}

export function estimatePartnership(fields: PartnershipFields) {
  const setup = readPartnershipSetup(fields)
  const monthlyRevenue = parseField(fields.monthly, 'monthly')
  const distributionPercent = parseField(fields.distribution, 'percentage')
  if (!setup || monthlyRevenue === null || distributionPercent === null) {
    return null
  }
  return calculatePartnership({
    ...setup,
    annualRevenue: monthlyRevenue * 12,
    distributionPercent,
    reducedPrepayment: fields.reducedPrepayment,
  })
}
