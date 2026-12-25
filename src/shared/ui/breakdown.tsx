import { clsx } from 'clsx'

import { formatMoney } from '@/shared/format'
import { type PaymentsPerYear, type Period, perPeriod } from '@/shared/period'

export interface BreakdownRow {
  label: string
  sub?: string
  /** Euros for the whole year, or text that does not depend on the period. Costs are negative. */
  value: number | string
  /** Shows a plus sign, for amounts that reduce the tax. */
  credit?: boolean
  /** Red, as costs are. Set it for an amount that is owed but shown without a minus sign. */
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
    <dl className="divide-y divide-line">
      {rows
        .filter((row) => row !== false)
        .map(({ label, sub, value, credit = false, strong = false, negative = Number(value) < 0 }) => (
          <div
            key={label}
            className={clsx('flex items-baseline justify-between gap-3 py-2.5 text-sm', strong && 'font-semibold')}
          >
            <dt className={clsx('leading-snug', !strong && 'text-muted')}>
              {label}
              {sub !== undefined && <span className="mt-0.5 block text-xs font-normal text-muted">{sub}</span>}
            </dt>
            <dd
              className={clsx(
                'max-w-[55%] min-w-0 text-right font-medium wrap-anywhere tabular-nums',
                negative ? 'text-danger' : !strong && 'text-muted',
              )}
            >
              {credit && '+'}
              {typeof value === 'number' ? formatMoney(perPeriod(value, period, payments)) : value}
            </dd>
          </div>
        ))}
    </dl>
  )
}
