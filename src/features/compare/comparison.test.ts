import { describe, expect, it } from 'vitest'

import { MODES } from '@/features/calculator/mode'
import { estimateIke, IKE_FIELDS } from '@/features/ike/ike'
import { estimatePartnership, PARTNERSHIP_FIELDS, PARTNERSHIP_SETUP } from '@/features/partnership/partnership'
import { estimateSelfEmployed, SELF_EMPLOYED_FIELDS } from '@/features/self-employed/self-employed'

import { COMPARE_FIELDS, type CompareFields, rankOptions } from './comparison'

const offer = { amount: '4000', period: 'monthly' } as const
const rank = (changes: Partial<CompareFields>) => rankOptions({ ...COMPARE_FIELDS, offer, ...changes })

describe('offer comparison', () => {
  it('compares every work type from the offer alone', () => {
    expect(
      rank({})
        ?.map(({ mode }) => mode)
        .toSorted(),
    ).toEqual(MODES.toSorted())
  })

  it('puts the highest net income first', () => {
    const nets = rank({})?.map(({ annualNet }) => annualNet)
    expect(nets).toEqual(nets?.toSorted((a, b) => b - a))
  })

  it('gives the same answer for a monthly offer and its annual amount', () => {
    expect(rank({ offer: { amount: '48000', period: 'annual' } })).toEqual(rank({}))
  })

  it('gives an employee the same yearly amount as a business', () => {
    const employee = rank({})?.find(({ mode }) => mode === 'employee')
    expect((employee?.annualNet ?? 0) + (employee?.totalTaxesAnnual ?? 0)).toBeCloseTo(48_000, 2)
  })

  it('starts from the same assumptions as the calculator', () => {
    const ranked = rank({})
    const find = (wanted: string) => ranked?.find(({ mode }) => mode === wanted)
    const monthly = offer.amount
    const selfEmployed = estimateSelfEmployed({ ...SELF_EMPLOYED_FIELDS, monthly })
    const ike = estimateIke({ ...IKE_FIELDS, monthly })
    const partnership = estimatePartnership({ ...PARTNERSHIP_FIELDS, monthly })
    expect(find('self-employed')).toMatchObject({
      annualNet: selfEmployed?.annualNet,
      cashAfterAdvance: selfEmployed?.netAfterPrepayment,
    })
    expect(find('ike')).toMatchObject({
      annualNet: ike?.annualNet,
      cashAfterAdvance: ike?.companyBalanceAfterPrepayment,
    })
    expect(find('partnership')).toMatchObject({
      annualNet: partnership?.annualNet,
      cashAfterAdvance: partnership?.companyBalanceAfterPrepayment,
    })
  })

  it('takes shared expenses off every business', () => {
    const net = (changes: Partial<CompareFields>, mode: string) =>
      rank(changes)?.find((option) => option.mode === mode)?.annualNet ?? Number.NaN
    for (const mode of ['self-employed', 'ike', 'mplokaki', 'partnership']) {
      expect(net({ commonExpenses: '300' }, mode)).toBeLessThan(net({}, mode))
    }
  })

  it('waits while a partnership field is not valid', () => {
    expect(rank({ partnership: { ...PARTNERSHIP_SETUP, share: '100' } })).toBeNull()
  })

  it('waits for an offer, and for the minimum income of an established business', () => {
    expect(rank({ offer: { ...offer, amount: '' } })).toBeNull()
    expect(rank({ years: '4' })).toBeNull()
    expect(rank({ years: '4', minimumIncome: '14000' })).not.toBeNull()
  })
})
