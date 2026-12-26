import { formatMoney } from '@/shared/format'
import { type PaymentsPerYear, type Period, perPeriod } from '@/shared/period'

export interface BreakdownRow {
  label: string
  sub?: string
  /** Euros for the whole year, or text that does not depend on the period. Costs are negative. */
  value: number | string
  /** Shows a plus sign, for amounts that reduce the tax. */
  credit?: boolean
  /** Red, as costs are. Set it for an amount that is owed but shown without a minus sign, or to keep a cost plain. */
  negative?: boolean
  strong?: boolean
}

interface BreakdownProps {
  /** Rows that do not apply can be `false`. */
  rows: readonly (BreakdownRow | false)[]
  period: Period
  payments: PaymentsPerYear
}

export function Breakdown({ rows, period, payments }: BreakdownProps) {
  return (
    <dl className="rows">
      {rows
        .filter((row) => row !== false)
        .map(({ label, sub, value, credit = false, strong = false, negative = Number(value) < 0 }) => (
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
