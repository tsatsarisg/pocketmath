import { describe, expect, it } from 'vitest'

import { calculateMplokaki } from '../mplokaki'

const invoice = (annualGrossInvoiced: number, children = 0, age = 35) =>
  calculateMplokaki({ qualifiesForEmployeeTax: true, annualGrossInvoiced, children, age })

describe('invoice work in tax year 2026', () => {
  it('deducts EFKA, applies the tax credit and refunds what was withheld in excess', () => {
    const result = invoice(40_000)
    expect(result).toMatchObject({
      annualEFKA: 3_129.24,
      taxableIncome: 36_870.76,
      grossTax: 7_836.06,
      taxCredit: 279.58,
      annualTax: 7_556.48,
      totalTaxesAnnual: 10_685.72,
      totalWithheld: 8_000,
      balanceDue: -443.52,
      annualNet: 29_314.28,
      monthlyNet: 2_442.86,
    })
    expect(result.effectiveTaxRate).toBeCloseTo(10_685.72 / 40_000, 10)
  })

  it('leaves a balance to pay when the tax is higher than the 20% withheld', () => {
    expect(invoice(80_000)).toMatchObject({ taxCredit: 0, annualTax: 24_123.13, balanceDue: 8_123.13 })
  })

  it('has the family rates and credit, and the youth rates', () => {
    expect(invoice(40_000, 3)).toMatchObject({ grossTax: 6_136.06, taxCredit: 842.58, annualTax: 5_293.48 })
    expect(invoice(40_000, 0, 25).grossTax).toBe(4_936.06)
    expect(invoice(40_000, 0, 28).grossTax).toBe(6_736.06)
  })

  it('adds other monthly insurance to the EFKA category', () => {
    const insurance = { kind: 'category', additionalMonthly: 50 } as const
    const result = calculateMplokaki({ qualifiesForEmployeeTax: true, annualGrossInvoiced: 40_000, insurance })
    expect(result).toMatchObject({ annualEFKA: 3_729.24, taxableIncome: 36_270.76 })
  })

  it('still owes EFKA without any invoices', () => {
    expect(invoice(0)).toMatchObject({
      taxableIncome: 0,
      annualTax: 0,
      totalWithheld: 0,
      annualNet: -3_129.24,
      effectiveTaxRate: 0,
    })
  })
})
