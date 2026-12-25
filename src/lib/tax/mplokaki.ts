import { calculateTax } from './calculate-tax'
import { MPLOKAKI_WITHHOLDING_RATE } from './constants'
import { getAnnualEfka } from './efka'
import { roundMoney } from './money'
import { AgeSchema, AmountSchema, ChildrenSchema, EfkaCategoryIdSchema } from './schemas'
import { taxCredit } from './tax-credit'
import { z } from './zod'

const MplokakiInputSchema = z.object({
  /** This calculator is only for confirmed Article 12(2)(f) tax treatment. */
  qualifiesForEmployeeTax: z.literal(true),
  annualGrossInvoiced: AmountSchema,
  efkaCategory: EfkaCategoryIdSchema.default('1st'),
  insurance: z
    .discriminatedUnion('kind', [
      z.object({ kind: z.literal('category'), additionalMonthly: AmountSchema }),
      z.object({ kind: z.literal('article39'), annualWorkerContributions: AmountSchema }),
    ])
    .default({ kind: 'category', additionalMonthly: 0 }),
  annualWithheld: AmountSchema.optional(),
  children: ChildrenSchema,
  age: AgeSchema,
})

export type MplokakiInput = z.input<typeof MplokakiInputSchema>

/** Confirmed Article 12(2)(f) tax treatment; insurance eligibility is independent. */
export function calculateMplokaki(input: MplokakiInput) {
  const { annualGrossInvoiced, efkaCategory, insurance, annualWithheld, children, age } =
    MplokakiInputSchema.parse(input)
  const annualEFKA = roundMoney(
    insurance.kind === 'article39'
      ? insurance.annualWorkerContributions
      : getAnnualEfka(efkaCategory) + insurance.additionalMonthly * 12,
  )

  const taxableIncome = Math.max(0, roundMoney(annualGrossInvoiced - annualEFKA))
  const taxBreakdown = calculateTax(taxableIncome, children, age)
  const { grossTax } = taxBreakdown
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
    taxBreakdown,
  }
}

export type MplokakiResult = ReturnType<typeof calculateMplokaki>
