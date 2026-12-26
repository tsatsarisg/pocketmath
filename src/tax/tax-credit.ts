import {
  TAX_CREDIT_BASE,
  TAX_CREDIT_EXTRA_PER_CHILD,
  TAX_CREDIT_PHASE_OUT_PER_1000,
  TAX_CREDIT_PHASE_OUT_THRESHOLD,
} from './constants'
import { roundMoney } from './money'

/** Article 16 base credit, before the income taper and liability cap. */
function getBaseCredit(children: number): number {
  if (children <= 5) {
    return TAX_CREDIT_BASE[children] ?? 777
  }
  return TAX_CREDIT_BASE[5] + (children - 5) * TAX_CREDIT_EXTRA_PER_CHILD
}

/** The credit for employees and invoice work. Above the threshold it shrinks by 2% of the excess, down to zero. */
export function taxCredit(taxableIncome: number, children = 0): number {
  const base = getBaseCredit(children)

  // Phase-out does NOT apply for 5+ children
  if (children >= 5 || taxableIncome <= TAX_CREDIT_PHASE_OUT_THRESHOLD) {
    return base
  }

  const excess = taxableIncome - TAX_CREDIT_PHASE_OUT_THRESHOLD
  const reduction = (excess / 1_000) * TAX_CREDIT_PHASE_OUT_PER_1000

  return Math.max(0, roundMoney(base - reduction))
}
