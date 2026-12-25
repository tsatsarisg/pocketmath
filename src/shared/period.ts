export type Period = 'monthly' | 'annual'

/** How many payments a year has: 14 salaries for an employee, 12 months for everyone else. */
export type PaymentsPerYear = 12 | 14

export const perPeriod = (annual: number, period: Period, payments: PaymentsPerYear) =>
  period === 'annual' ? annual : annual / payments
