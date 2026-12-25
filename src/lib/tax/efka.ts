import { EFKA_CATEGORIES, SPECIAL_EFKA_MAX_YEARS, UNEMPLOYMENT_CONTRIBUTION_MONTHLY } from './constants'
import { roundMoney } from './money'
import { type EfkaCategoryId, EfkaCategoryIdSchema } from './schemas'

/** What is paid each month, with the unemployment contribution. */
export function getMonthlyEfka(category: EfkaCategoryId): number {
  const { pension, health } = EFKA_CATEGORIES[category]
  return roundMoney(pension + health + UNEMPLOYMENT_CONTRIBUTION_MONTHLY)
}

export function getAnnualEfka(category: EfkaCategoryId): number {
  return roundMoney(getMonthlyEfka(category) * 12)
}

export function isEfkaAvailable(category: EfkaCategoryId, yearsInBusiness: number): boolean {
  return category !== 'special' || yearsInBusiness <= SPECIAL_EFKA_MAX_YEARS
}

/** The categories someone can choose. All of them, while the years in business are not known. */
export function getAvailableCategories(yearsInBusiness: number | null = null): readonly EfkaCategoryId[] {
  const all = EfkaCategoryIdSchema.options
  return yearsInBusiness === null ? all : all.filter((category) => isEfkaAvailable(category, yearsInBusiness))
}
