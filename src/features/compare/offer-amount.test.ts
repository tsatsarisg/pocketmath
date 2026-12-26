import { describe, expect, it } from 'vitest'

import { displayOffer, getAnnualOffer, offerFrom } from './offer-amount'

describe('offer periods', () => {
  it('keeps the same offer when displaying a monthly amount annually', () => {
    const offer = { amount: '4000,50', period: 'monthly' } as const
    expect(getAnnualOffer(offer)).toBe(48_006)
    expect(displayOffer(offer, 'annual')).toBe('48006')
    expect(displayOffer(offer, 'monthly')).toBe('4000,50')
  })

  it('uses the exact entered amount when the monthly display rounds to cents', () => {
    const offer = { amount: '50000', period: 'annual' } as const
    expect(displayOffer(offer, 'monthly')).toBe('4166,67')
    expect(getAnnualOffer(offer)).toBe(50_000)
  })

  it('supports equivalent amounts at the monthly and annual limits', () => {
    expect(getAnnualOffer({ amount: '10000000', period: 'monthly' })).toBe(120_000_000)
    expect(getAnnualOffer({ amount: '120000000', period: 'annual' })).toBe(120_000_000)
    expect(getAnnualOffer({ amount: '120000001', period: 'annual' })).toBeNull()
  })

  it('leaves an amount that is not valid as typed', () => {
    expect(displayOffer({ amount: '40x', period: 'monthly' }, 'annual')).toBe('40x')
  })

  it('takes over the amount in the calculator, with a salary as 14 payments a year', () => {
    expect(offerFrom('ike', '4.000')).toEqual({ amount: '4.000', period: 'monthly' })
    expect(offerFrom('employee', '2.000')).toEqual({ amount: '28000', period: 'annual' })
    expect(offerFrom('employee', '')).toEqual({ amount: '', period: 'monthly' })
  })
})
