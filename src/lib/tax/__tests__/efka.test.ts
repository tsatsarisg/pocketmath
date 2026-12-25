import { describe, expect, it } from 'vitest'

import { getAnnualEfka, getAvailableCategories, getMonthlyEfka } from '../efka'

const STANDARD = ['1st', '2nd', '3rd', '4th', '5th', '6th'] as const

describe('EFKA categories', () => {
  it.each([1, 5])('include the special one in year %i', (years) => {
    expect(getAvailableCategories(years)).toEqual(['special', ...STANDARD])
  })

  it.each([6, 20])('leave out the special one in year %i', (years) => {
    expect(getAvailableCategories(years)).toEqual(STANDARD)
  })

  it('are all available while the years are not known', () => {
    expect(getAvailableCategories()).toEqual(['special', ...STANDARD])
  })
})

// The table in docs/tax-formulas.md, with the €10 unemployment contribution.
describe('EFKA amounts', () => {
  it.each([
    ['special', 160.46, 1_925.52],
    ['1st', 260.77, 3_129.24],
    ['2nd', 310.93, 3_731.16],
    ['3rd', 370.63, 4_447.56],
    ['4th', 443.47, 5_321.64],
    ['5th', 529.45, 6_353.4],
    ['6th', 685.87, 8_230.44],
  ] as const)('%s costs €%d a month and €%d a year', (category, monthly, annual) => {
    expect(getMonthlyEfka(category)).toBe(monthly)
    expect(getAnnualEfka(category)).toBe(annual)
  })
})
