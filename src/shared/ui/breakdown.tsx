import { formatMoney } from '@/shared/format'
import { type PaymentsPerYear, type Period, perPeriod } from '@/shared/period'

export interface BreakdownRow {
  label: string
  sub?: string
  /** Euros for the whole year, or text that does not depend on the period. Costs are negative. */
  value: number | string
  /** Shows a plus sign, for amounts that reduce the tax. */
  credit?: boolean
  /** Red, for money that is owed or missing. An ordinary cost only has its minus sign. */
  negative?: boolean
  strong?: boolean
}

/** Rows that belong together, such as the ones that lead to the tax. Rows that do not apply can be `false`. */
export interface BreakdownStep {
  title: string
  rows: readonly (BreakdownRow | false)[]
}

interface BreakdownProps {
  rows: BreakdownStep['rows']
  period: Period
  payments: PaymentsPerYear
}

export function Breakdown({ rows, period, payments }: BreakdownProps) {
  return (
    <dl className="rows">
      {rows
        .filter((row) => row !== false)
        .map(({ label, sub, value, credit = false, strong = false, negative = false }) => (
          <div key={label} data-strong={strong || undefined}>
            <dt>
              {label}
              {sub !== undefined && <small>{sub}</small>}
            </dt>
            <dd data-negative={negative || undefined}>
              {credit && '+'}
              {typeof value === 'number' ? formatMoney(perPeriod(value, period, payments)) : value}
            </dd>
          </div>
        ))}
    </dl>
  )
}
