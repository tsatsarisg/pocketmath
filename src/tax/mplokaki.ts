import { calculateTax, DEFAULT_AGE, type Person } from './calculate-tax'
import { type EfkaCategoryId, MPLOKAKI_WITHHOLDING_RATE } from './constants'
import { getAnnualEfka } from './efka'
import { roundMoney } from './money'
import { taxCredit } from './tax-credit'

type Insurance =
  | { kind: 'category'; additionalMonthly: number }
  | { kind: 'article39'; annualWorkerContributions: number }

interface MplokakiInput extends Person {
  /** This calculator is only for confirmed Article 12(2)(f) tax treatment. */
  qualifiesForEmployeeTax: boolean
  annualGrossInvoiced: number
  efkaCategory?: EfkaCategoryId | undefined
  insurance?: Insurance | undefined
  annualWithheld?: number | undefined
}

/** Confirmed Article 12(2)(f) tax treatment; insurance eligibility is independent. */
export function calculateMplokaki({
  qualifiesForEmployeeTax,
  annualGrossInvoiced,
  efkaCategory = '1st',
  insurance = { kind: 'category', additionalMonthly: 0 },
  annualWithheld,
  children = 0,
  age = DEFAULT_AGE,
}: MplokakiInput) {
  if (!qualifiesForEmployeeTax) {
    throw new Error('Invoice work needs confirmed Article 12(2)(f) tax treatment.')
  }
  const annualEFKA = roundMoney(
    insurance.kind === 'article39'
      ? insurance.annualWorkerContributions
      : getAnnualEfka(efkaCategory) + insurance.additionalMonthly * 12,
  )

  const taxableIncome = Math.max(0, roundMoney(annualGrossInvoiced - annualEFKA))
  const { grossTax } = calculateTax(taxableIncome, children, age)
  const credit = Math.min(grossTax, taxCredit(taxableIncome, children))
  const annualTax = roundMoney(grossTax - credit)
  const totalTaxesAnnual = roundMoney(annualTax + annualEFKA)
  const annualNet = roundMoney(annualGrossInvoiced - totalTaxesAnnual)

  // Actual withholding, or the explicitly disclosed 20% scenario assumption.
  const totalWithheld = roundMoney(annualWithheld ?? annualGrossInvoiced * MPLOKAKI_WITHHOLDING_RATE)

  return {
    annualGrossInvoiced,
    annualEFKA,
    taxableIncome,
    grossTax,
    taxCredit: credit,
    annualTax,
    totalTaxesAnnual,
    totalWithheld,
    /** What is still owed, or a refund when it is negative. */
    balanceDue: roundMoney(annualTax - totalWithheld),
    annualNet,
    monthlyNet: roundMoney(annualNet / 12),
    effectiveTaxRate: annualGrossInvoiced > 0 ? totalTaxesAnnual / annualGrossInvoiced : 0,
  }
}

export type MplokakiResult = ReturnType<typeof calculateMplokaki>
