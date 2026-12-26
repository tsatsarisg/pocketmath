import type { Mode } from '@/features/calculator/mode'
import { formatTyped } from '@/shared/format'
import { parseField } from '@/shared/parse'
import type { Period } from '@/shared/period'
import { SALARY_MONTHS } from '@/tax/constants'

/** An amount and the period it was typed for. The page can show it for the other one. */
export interface Offer {
  amount: string
  period: Period
}

export const offerKind = (period: Period) => (period === 'annual' ? 'annual-offer' : 'monthly')

/** The offer for a whole year, or null when it is not valid. */
export function getAnnualOffer({ amount, period }: Offer): number | null {
  const number = parseField(amount, offerKind(period))
  return number === null || period === 'annual' ? number : number * 12
}

/** What the field shows. The text stays as typed, unless it was typed for the other period. */
export function displayOffer(offer: Offer, period: Period): string {
  const annual = getAnnualOffer(offer)
  if (annual === null || offer.period === period) {
    return offer.amount
  }
  return formatTyped(period === 'annual' ? annual : annual / 12)
}

/** The amount in the calculator as an offer. A salary is paid 14 times a year, so it becomes a yearly amount. */
export function offerFrom(mode: Mode, monthlyAmount: string): Offer {
  if (mode !== 'employee') {
    return { amount: monthlyAmount, period: 'monthly' }
  }
  const salary = parseField(monthlyAmount, 'monthly')
  return salary === null
    ? { amount: '', period: 'monthly' }
    : { amount: formatTyped(salary * SALARY_MONTHS), period: 'annual' }
}
