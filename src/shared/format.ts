// Greek number format in both languages. A negative amount that rounds to zero shows no minus sign.
const euros = new Intl.NumberFormat('el-GR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  signDisplay: 'negative',
})
const percent = new Intl.NumberFormat('el-GR', { style: 'percent', maximumFractionDigits: 1 })

export const formatMoney = (amount: number) => euros.format(amount)
export const formatPercent = (rate: number) => percent.format(rate)
