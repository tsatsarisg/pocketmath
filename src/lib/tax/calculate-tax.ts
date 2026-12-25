import {
  getBracket2Rate,
  getBracket3Rate,
  STANDARD_BRACKETS,
  type TaxBracket,
  YOUTH_EXEMPT_MAX_AGE,
  YOUTH_REDUCED_MAX_AGE,
  YOUTH_REDUCED_RATE,
} from './constants'
import { roundMoney } from './money'

interface TaxedBracket {
  from: number
  to: number
  rate: number
  taxable: number
  tax: number
}

export interface CalculateTaxResult {
  grossTax: number
  effectiveRate: number
  brackets: TaxedBracket[]
}

/** Article 15 scale, including family and youth rates, also applies to business profits. */
function buildBrackets(children: number, age: number): TaxBracket[] {
  return STANDARD_BRACKETS.map((bracket, index) => {
    let rate = bracket.rate
    if (index === 0 && (age <= YOUTH_EXEMPT_MAX_AGE || children >= 4)) {
      rate = 0
    }
    if (index === 1) {
      rate = getBracket2Rate(children)
      if (age <= YOUTH_EXEMPT_MAX_AGE) {
        rate = 0
      } else if (age <= YOUTH_REDUCED_MAX_AGE) {
        rate = Math.min(rate, YOUTH_REDUCED_RATE)
      }
    }
    if (index === 2) {
      rate = getBracket3Rate(children)
    }
    return { limit: bracket.limit, rate }
  })
}

/** Progressive income tax before Article 16 credits and new-business relief. */
export function calculateTax(income: number, children = 0, age = 35): CalculateTaxResult {
  if (income <= 0) {
    return { grossTax: 0, effectiveRate: 0, brackets: [] }
  }

  const brackets: TaxedBracket[] = []
  let from = 0
  for (const { limit, rate } of buildBrackets(children, age)) {
    if (income <= from) {
      break
    }
    const to = Math.min(income, limit)
    const taxable = to - from
    brackets.push({ from, to, rate, taxable, tax: roundMoney(taxable * rate) })
    from = limit
  }

  const grossTax = roundMoney(brackets.reduce((sum, { tax }) => sum + tax, 0))
  return { grossTax, effectiveRate: grossTax / income, brackets }
}
