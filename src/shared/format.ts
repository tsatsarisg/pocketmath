// Greek number format in both languages. A negative amount that rounds to zero shows no minus sign.
const euros = new Intl.NumberFormat('el-GR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  signDisplay: 'negative',
})
const eurosAndCents = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR' })
const percent = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 1 })
const rate = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 2 })

export const formatMoney = (amount: number) => euros.format(amount)
export const formatMoneyWithCents = (amount: number) => eurosAndCents.format(amount)
export const formatPercent = (share: number) => percent.format(share)
/** A rate set by law, such as 13,37%, without rounding it. */
export const formatRate = (value: number) => rate.format(value)
