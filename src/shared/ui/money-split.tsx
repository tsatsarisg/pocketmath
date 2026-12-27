import type { CSSProperties } from 'react'

import { formatMoney, formatShare } from '@/shared/format'
import { type PaymentsPerYear, type Period, perPeriod } from '@/shared/period'

import { Breakdown } from './breakdown'

/** Each kind has its own colour, the same for every work type. */
export interface MoneyPart {
  kind: 'net' | 'taxes' | 'rest' | 'expenses'
  label: string
  /** Euros for the whole year. */
  value: number
}

interface MoneySplitProps {
  total: { label: string; value: number }
  /** They add up to the total. */
  parts: readonly MoneyPart[]
  period: Period
  payments: PaymentsPerYear
}

/** Where the money goes: one bar for the total, then a line for each part of it. */
export function MoneySplit({ total, parts, period, payments }: MoneySplitProps) {
  // A loss is not a part of the revenue, so it is told as a subtraction.
  if (total.value <= 0 || parts.some(({ value }) => value < 0)) {
    const costs = parts.filter(({ kind }) => kind !== 'net').map(({ label, value }) => ({ label, value: -value }))
    const net = parts
      .filter(({ kind }) => kind === 'net')
      .map(({ label, value }) => ({ label, value, strong: true, negative: value < 0 }))
    return <Breakdown rows={[total, ...costs, ...net]} period={period} payments={payments} />
  }
  return (
    <div className="split">
      {/* The lines below say the same in words. */}
      <div aria-hidden="true" className="split-bar">
        {parts
          .filter(({ value }) => value > 0)
          .map(({ kind, value }) => (
            <span key={kind} data-part={kind} style={{ '--share': value / total.value } as CSSProperties} />
          ))}
      </div>
      <dl className="rows">
        <div data-strong="">
          <dt>{total.label}</dt>
          <dd>{formatMoney(perPeriod(total.value, period, payments))}</dd>
        </div>
        {parts.map(({ kind, label, value }) => (
          <div key={kind}>
            <dt data-part={kind}>
              {label} <span className="split-share">{formatShare(value / total.value)}</span>
            </dt>
            <dd>{formatMoney(perPeriod(value, period, payments))}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
