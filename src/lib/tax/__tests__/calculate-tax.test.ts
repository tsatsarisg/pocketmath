import { describe, expect, it } from 'vitest'

import { calculateTax } from '../calculate-tax'

const tax = (income: number, children = 0, age = 35) => calculateTax(income, children, age).grossTax

describe('progressive income tax', () => {
  it.each([
    [-1_000, 0],
    [0, 0],
    [1, 0.09],
    [10_000, 900],
    [20_000, 2_900],
    [30_000, 5_500],
    [35_000, 7_200],
    [40_000, 8_900],
    [60_000, 16_700],
    [100_000, 34_300],
  ])('of an income of €%d is €%d', (income, expected) => {
    expect(tax(income)).toBe(expected)
  })

  it.each([
    [0, 5_500],
    [1, 5_100],
    [2, 4_700],
    [3, 3_800],
    [4, 1_800],
    [5, 1_600],
    [6, 1_400],
    [13, 0],
    [14, 0],
  ])('of €30,000 with %d children is €%d', (children, expected) => {
    expect(tax(30_000, children)).toBe(expected)
  })

  it('keeps the rates above €30,000 for families', () => {
    expect(tax(40_000, 3) - tax(30_000, 3)).toBe(3_400)
  })

  it.each([
    [25, 0, 2_600],
    [26, 0, 4_400],
    [30, 0, 4_400],
    [31, 0, 5_500],
    // The lower of the youth and family rates applies.
    [24, 3, 2_000],
    [28, 1, 4_200],
    [28, 3, 3_800],
    [28, 4, 1_800],
  ])('of €30,000 at age %d with %d children is €%d', (age, children, expected) => {
    expect(tax(30_000, children, age)).toBe(expected)
  })
})
