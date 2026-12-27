import { parseField } from './parse'

// Greek number format in both languages. A negative amount that rounds to zero shows no minus sign.
const euros = new Intl.NumberFormat('el-GR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  signDisplay: 'negative',
})
const eurosAndCents = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR' })
const typed = new Intl.NumberFormat('el-GR', { useGrouping: false, maximumFractionDigits: 2 })
const percent = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 1 })
const wholePercent = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 0 })
const rate = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 2 })

export const formatMoney = (amount: number) => euros.format(amount)
export const formatMoneyWithCents = (amount: number) => eurosAndCents.format(amount)
/** An amount the site puts in a field, with a decimal comma as in the results. */
export const formatTyped = (amount: number) => typed.format(amount)
/** An amount from a field, for a summary. Text that is not an amount stays as typed. */
export function formatSummary(typedAmount: string) {
  const amount = parseField(typedAmount, 'expenses')
  return amount === null ? typedAmount : formatMoney(amount)
}
export const formatPercent = (share: number) => percent.format(share)
/** A part of a total, such as 64%, where a decimal would only distract. */
export const formatShare = (share: number) => wholePercent.format(share)
/** A rate set by law, such as 13,37%, without rounding it. */
export const formatRate = (value: number) => rate.format(value)
