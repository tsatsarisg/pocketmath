import { describe, expect, it } from 'vitest'

import { calculateSelfEmployed } from '../self-employed'

const established = { annualRevenue: 30_000, yearsInBusiness: 4, minimumTaxableIncome: 0 }

describe('sole proprietor in tax year 2026', () => {
  it('deducts EFKA, then shows the new tax advance separately', () => {
    const result = calculateSelfEmployed(established)
    expect(result).toMatchObject({
      annualEFKA: 3_129.24,
      actualProfit: 26_870.76,
      taxableIncome: 26_870.76,
      grossTax: 4_686.4,
      firstYearBenefit: 0,
      annualTax: 4_686.4,
      totalTaxesAnnual: 7_815.64,
      annualNet: 22_184.36,
      monthlyNet: 1_848.7,
      prepayment: 2_577.52,
      totalTaxWithPrepayment: 7_263.92,
      netAfterPrepayment: 19_606.84,
    })
    expect(result.effectiveTaxRate).toBeCloseTo(7_815.64 / 30_000, 10)
  })

  it('halves the advance for the first declaration', () => {
    expect(calculateSelfEmployed({ ...established, firstIncomeDeclaration: true }).prepayment).toBe(1_288.76)
  })

  it('deducts expenses and the chosen EFKA category', () => {
    expect(calculateSelfEmployed({ ...established, annualExpenses: 5_000 })).toMatchObject({
      taxableIncome: 21_870.76,
      annualTax: 3_386.4,
      annualNet: 18_484.36,
    })
    expect(calculateSelfEmployed({ ...established, efkaCategory: '6th' }).taxableIncome).toBe(21_769.56)
  })

  it('keeps a loss without taxing it', () => {
    expect(calculateSelfEmployed({ ...established, annualRevenue: 10_000, annualExpenses: 50_000 })).toMatchObject({
      taxableIncome: 0,
      annualTax: 0,
      annualNet: -43_129.24,
    })
  })

  it.each([
    [0, 5_500],
    [4, 1_800],
    [6, 1_400],
  ])('has the family rates but no tax credit: %d children', (children, expected) => {
    expect(calculateSelfEmployed({ ...established, annualRevenue: 33_129.24, children }).annualTax).toBe(expected)
  })
})

describe('new business relief', () => {
  const young = { annualRevenue: 10_000, yearsInBusiness: 1 }

  it('halves the first-bracket tax up to a revenue of €10,000', () => {
    expect(calculateSelfEmployed(young)).toMatchObject({ firstYearBenefit: 309.19, annualTax: 309.18 })
    // Expenses that reduce the profit do not bring the relief back.
    expect(calculateSelfEmployed({ ...young, annualRevenue: 10_000.01, annualExpenses: 5_000 }).firstYearBenefit).toBe(
      0,
    )
  })

  it('applies through year three only', () => {
    expect(calculateSelfEmployed({ ...young, yearsInBusiness: 3 }).firstYearBenefit).toBe(309.19)
    expect(calculateSelfEmployed({ ...established, annualRevenue: 10_000 }).firstYearBenefit).toBe(0)
  })

  it('does not double-count youth or large-family exemptions', () => {
    expect(calculateSelfEmployed({ ...young, age: 25 }).firstYearBenefit).toBe(0)
    expect(calculateSelfEmployed({ ...young, children: 4 }).annualTax).toBe(0)
  })
})
