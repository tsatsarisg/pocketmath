import { describe, expect, it } from 'vitest'

import { getAnnualEfka } from '@/tax/efka'

import { eligibleEfka, estimateSelfEmployed, SELF_EMPLOYED_FIELDS } from './self-employed'

const fields = { ...SELF_EMPLOYED_FIELDS, monthly: '2000' }

describe('self-employed estimate', () => {
  it('needs only the revenue for a first estimate, with the advance of a first declaration', () => {
    expect(estimateSelfEmployed(fields)?.prepaymentRate).toBe(0.275)
  })

  it('waits for the minimum income of an established business', () => {
    const established = { ...fields, years: '4' }
    expect(estimateSelfEmployed(established)).toBeNull()
    expect(estimateSelfEmployed({ ...established, minimumIncome: '14000' })?.minimumTaxableIncome).toBe(14_000)
  })

  it('ignores the minimum income in the first three years', () => {
    const young = { ...fields, years: '3' }
    expect(estimateSelfEmployed({ ...young, minimumIncome: '14000' })?.minimumTaxableIncome).toBe(0)
    expect(estimateSelfEmployed({ ...young, minimumIncome: 'not a number' })?.minimumTaxableIncome).toBe(0)
  })

  it('uses the chosen EFKA category', () => {
    const estimate = estimateSelfEmployed({ ...fields, years: '1', efka: 'special' })
    expect(estimate?.annualEFKA).toBe(getAnnualEfka('special'))
  })
})

describe('special EFKA category', () => {
  it('gives way to the 1st after five years', () => {
    expect(eligibleEfka('special', '5')).toBe('special')
    expect(eligibleEfka('special', '6')).toBe('1st')
    expect(eligibleEfka('3rd', '6')).toBe('3rd')
  })

  it('stays while the years are being typed', () => {
    expect(eligibleEfka('special', '')).toBe('special')
  })
})
