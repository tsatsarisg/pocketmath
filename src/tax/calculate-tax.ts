import {
  FAMILY_EXEMPT_MIN_CHILDREN,
  getBracket2Rate,
  getBracket3Rate,
  STANDARD_BRACKETS,
  type TaxBracket,
  YOUTH_EXEMPT_MAX_AGE,
  YOUTH_REDUCED_MAX_AGE,
  YOUTH_REDUCED_RATE,
} from './constants'
import { roundMoney } from './money'

/** What the tax scale depends on, besides the income. */
export interface Person {
  age?: number | undefined
  children?: number | undefined
}
export const DEFAULT_AGE = 35

/** Article 15 scale, including family and youth rates, also applies to business profits. */
function buildBrackets(children: number, age: number): TaxBracket[] {
  return STANDARD_BRACKETS.map((bracket, index) => {
    let rate = bracket.rate
    if (index === 0 && (age <= YOUTH_EXEMPT_MAX_AGE || children >= FAMILY_EXEMPT_MIN_CHILDREN)) {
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
export function calculateTax(income: number, children: number, age: number) {
  const taxes = buildBrackets(children, age).map(({ limit, rate }, index) => {
    const from = STANDARD_BRACKETS[index - 1]?.limit ?? 0
    return roundMoney(Math.max(0, Math.min(income, limit) - from) * rate)
  })
  return {
    grossTax: roundMoney(taxes.reduce((sum, tax) => sum + tax, 0)),
    firstBracketTax: taxes[0] ?? 0,
  }
}
