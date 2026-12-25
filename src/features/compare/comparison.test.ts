import { describe, expect, it } from 'vitest'

import { PARTNERSHIP_SETUP } from '@/features/partnership/partnership'

import { COMPARE_FIELDS, type CompareFields, rankOptions } from './comparison'

const rank = (changes: Partial<CompareFields>, setup = PARTNERSHIP_SETUP) =>
  rankOptions({ ...COMPARE_FIELDS, offer: '4000', ...changes }, setup)

describe('offer comparison', () => {
  it('starts with the two business types and adds the ones asked for', () => {
    const modes = (changes: Partial<CompareFields>) =>
      rank(changes)
        ?.map(({ mode }) => mode)
        .toSorted()
    expect(modes({})).toEqual(['ike', 'self-employed'])
    expect(modes({ withEmployee: true, withMplokaki: true, withPartnership: true })).toEqual([
      'employee',
      'ike',
      'mplokaki',
      'partnership',
      'self-employed',
    ])
  })

  it('puts the highest net income first', () => {
    const nets = rank({ withEmployee: true, withMplokaki: true })?.map(({ annualNet }) => annualNet)
    expect(nets).toEqual(nets?.toSorted((a, b) => b - a))
  })

  it('gives the same answer for a monthly offer and its annual amount', () => {
    expect(rank({ offer: '48000', offerPeriod: 'annual' })).toEqual(rank({}))
  })

  it('takes shared expenses off every business', () => {
    const net = (changes: Partial<CompareFields>, mode: string) =>
      rank({ withMplokaki: true, withPartnership: true, ...changes })?.find((option) => option.mode === mode)
        ?.annualNet ?? Number.NaN
    for (const mode of ['self-employed', 'ike', 'mplokaki', 'partnership']) {
      expect(net({ commonExpenses: '300' }, mode)).toBeLessThan(net({}, mode))
    }
  })

  it('only checks the partnership fields when it is included', () => {
    const invalid = { ...PARTNERSHIP_SETUP, share: '100' }
    expect(rank({}, invalid)).not.toBeNull()
    expect(rank({ withPartnership: true }, invalid)).toBeNull()
  })

  it('waits for an offer, and for the minimum income of an established business', () => {
    expect(rank({ offer: '' })).toBeNull()
    expect(rank({ years: '4' })).toBeNull()
    expect(rank({ years: '4', minimumIncome: '14000' })).not.toBeNull()
  })
})
