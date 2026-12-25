import { describe, expect, it } from 'vitest'

import { estimatePartnership, PARTNERSHIP_FIELDS } from './partnership'

const fields = { ...PARTNERSHIP_FIELDS, monthly: '6000' }

describe('partnership estimate', () => {
  it('needs a share for both partners', () => {
    expect(estimatePartnership({ ...fields, share: '100' })).toBeNull()
  })

  it('accepts a decimal share and no EFKA cost for the second partner', () => {
    const estimate = estimatePartnership({
      ...fields,
      share: '99,5',
      otherPartnerEfka: '0',
      bookkeeping: 'doubleEntry',
    })
    expect(estimate?.annualOtherPartnerEfka).toBe(0)
    expect(estimate?.dividendTaxRate).toBe(0.05)
    expect(estimate?.annualNet).toBe(50_719.08)
  })
})
