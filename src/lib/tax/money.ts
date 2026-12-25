/** Rounds to cents. Each step of a calculation is rounded, as on a tax return. */
export const roundMoney = (amount: number) => Math.round(amount * 100) / 100
