import { describe, expect, it } from 'vitest'

import { calculateEmployee } from '../employee'

describe('employee in tax year 2026', () => {
  it('takes contributions and tax off 14 salaries', () => {
    const result = calculateEmployee({ monthlyGross: 2_000, children: 0, age: 35 })
    expect(result).toMatchObject({
      annualGross: 28_000,
      annualEmployeeSS: 3_743.6,
      taxableIncome: 24_256.4,
      grossTax: 4_006.66,
      taxCredit: 531.87,
      annualTax: 3_474.79,
      totalTaxesAnnual: 7_218.39,
      annualNet: 20_781.61,
      monthlyNet: 1_484.4,
      employerTotalCost: 34_101.2,
    })
    expect(result.effectiveTaxRate).toBeCloseTo(7_218.39 / 28_000, 10)
  })

  it('stops both contributions at the monthly ceiling of €7,761.94', () => {
    expect(calculateEmployee({ monthlyGross: 7_761.94 }).annualEmployeeSS).toBe(14_528.8)
    expect(calculateEmployee({ monthlyGross: 8_761.94 })).toMatchObject({
      annualGross: 122_667.16,
      annualEmployeeSS: 14_528.8,
      employerTotalCost: 146_345.73,
    })
  })

  it('still takes contributions when no tax is due', () => {
    expect(calculateEmployee({ monthlyGross: 1_000, age: 25 })).toMatchObject({
      annualEmployeeSS: 1_871.8,
      annualTax: 0,
      annualNet: 12_128.2,
      monthlyNet: 866.3,
    })
  })

  it('gives zeros for no salary', () => {
    expect(calculateEmployee({ monthlyGross: 0 })).toMatchObject({
      annualNet: 0,
      employerTotalCost: 0,
      effectiveTaxRate: 0,
    })
  })
})
