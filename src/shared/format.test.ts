import { expect, it } from 'vitest'

import { formatMoney } from './format'
import { perPeriod } from './period'

it('shows no minus sign on an amount that rounds to zero', () => {
  expect(formatMoney(-0)).toBe(formatMoney(0))
  expect(formatMoney(-0.4)).toBe(formatMoney(0))
  expect(formatMoney(-2000)).toContain('-2.000')
})

it('splits a year into 14 salaries or 12 months', () => {
  expect(perPeriod(28_000, 'monthly', 14)).toBe(2000)
  expect(perPeriod(24_000, 'monthly', 12)).toBe(2000)
  expect(perPeriod(28_000, 'annual', 14)).toBe(28_000)
})
