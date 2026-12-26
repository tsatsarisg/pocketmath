import { parseField } from '@/shared/parse'
import type { Period } from '@/shared/period'

/** An amount and the period it was typed for. The page can show it for the other one. */
export interface Offer {
  amount: string
  period: Period
}

const displayedCurrency = new Intl.NumberFormat('en', {
  useGrouping: false,
  maximumFractionDigits: 2,
})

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
  return displayedCurrency.format(period === 'annual' ? annual : annual / 12)
}
