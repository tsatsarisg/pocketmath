// Every amount and rate set by law, for tax year 2027. A new tax year starts here.
// The sources are in docs/tax-formulas.md.

// --- Income tax (Article 15, Laws 5246/2025 and 5355/2026) ---

export interface TaxBracket {
  limit: number
  rate: number
}

export const STANDARD_BRACKETS: readonly TaxBracket[] = [
  { limit: 10_000, rate: 0.09 },
  { limit: 20_000, rate: 0.2 },
  { limit: 30_000, rate: 0.26 },
  { limit: 40_000, rate: 0.34 },
  { limit: 60_000, rate: 0.39 },
  { limit: Infinity, rate: 0.44 },
]

/** Up to this age the first two brackets are free of tax. */
export const YOUTH_EXEMPT_MAX_AGE = 25
/** Up to this age the second bracket has the reduced rate. */
export const YOUTH_REDUCED_MAX_AGE = 30
export const YOUTH_REDUCED_RATE = 0.09

/** From this many children the first two brackets are free of tax. */
export const FAMILY_EXEMPT_MIN_CHILDREN = 3
const FAMILY_RATES_BRACKET_2: Readonly<Record<number, number>> = { 0: 0.2, 1: 0.18, 2: 0.16 }
const FAMILY_RATES_BRACKET_3: Readonly<Record<number, number>> = { 0: 0.26, 1: 0.24, 2: 0.22, 3: 0.2, 4: 0.18 }

/** The rate from €10,000 to €20,000. It is zero from the third child. */
export function getBracket2Rate(children: number): number {
  if (children >= FAMILY_EXEMPT_MIN_CHILDREN) {
    return 0
  }
  return FAMILY_RATES_BRACKET_2[children] ?? 0.2
}

/** The rate from €20,000 to €30,000. Each child after the fourth takes off two more points, down to zero. */
export function getBracket3Rate(children: number): number {
  if (children >= 5) {
    return Math.max(0, (26 - 2 * children) / 100)
  }
  return FAMILY_RATES_BRACKET_3[children] ?? 0.26
}

// --- Tax credit (Article 16), for employees and qualifying invoice work ---

export const TAX_CREDIT_BASE: Readonly<Record<number, number>> & { readonly 5: number } = {
  0: 777,
  1: 900,
  2: 1_120,
  3: 1_340,
  4: 1_580,
  5: 1_780,
}
export const TAX_CREDIT_EXTRA_PER_CHILD = 220
export const TAX_CREDIT_PHASE_OUT_THRESHOLD = 12_000
/** Taken off the credit for each €1,000 above the threshold. */
export const TAX_CREDIT_PHASE_OUT_PER_1000 = 20

// --- Employee contributions (KPK 101, e-EFKA Circular 38/2024 and Law 5355/2026) ---

/** The unemployment contribution, and so the whole rate, falls by half a point on 1 April 2027. */
export const EMPLOYEE_SS_RATE_UNTIL_APRIL = 0.1337
export const EMPLOYEE_SS_RATE = 0.1287
/** January, February and March. The Easter payment is due at the end of April. */
export const SALARIES_UNTIL_APRIL = 3
export const EMPLOYER_SS_RATE = 0.2179
/** Of 2026. The one of 2027 depends on the inflation of 2026 and is not published yet. */
export const EMPLOYEE_SS_CEILING_MONTHLY = 7_761.94
/** 12 months and the Christmas, Easter and summer payments. */
export const SALARY_MONTHS = 14

// --- Contributions of the self-employed (EFKA) ---

export const EFKA_CATEGORY_IDS = ['special', '1st', '2nd', '3rd', '4th', '5th', '6th'] as const
export type EfkaCategoryId = (typeof EFKA_CATEGORY_IDS)[number]

/**
 * Monthly amounts without unemployment. `getMonthlyEfka` gives the amount to pay.
 * Of 2026. Those of 2027 depend on the inflation of 2026 and are not published yet.
 */
export const EFKA_CATEGORIES: Readonly<Record<EfkaCategoryId, { pension: number; health: number }>> = {
  special: { pension: 111.06, health: 39.4 },
  '1st': { pension: 185.09, health: 65.68 },
  '2nd': { pension: 222.12, health: 78.81 },
  '3rd': { pension: 281.82, health: 78.81 },
  '4th': { pension: 354.66, health: 78.81 },
  '5th': { pension: 440.64, health: 78.81 },
  '6th': { pension: 597.06, health: 78.81 },
}
export const UNEMPLOYMENT_CONTRIBUTION_MONTHLY = 10
/** The special category is for the first years in business. */
export const SPECIAL_EFKA_MAX_YEARS = 5

// --- Sole proprietors and invoice work ---

/**
 * The tax advances are those the Ministry of Finance announced on 15 December 2026. They are not law yet.
 * The law still has 50% here, and 80% for companies.
 */
export const PREPAYMENT_RATE_STANDARD = 0.35
/** Half the standard advance, for the first declaration of business income. */
export const PREPAYMENT_RATE_FIRST_YEAR = 0.175

/** The minimum taxable income of Articles 28A–28C applies after these years. */
export const MINIMUM_INCOME_EXEMPT_YEARS = 3

/** New businesses with low revenue pay half the tax of the first bracket. */
export const NEW_BUSINESS_DISCOUNT = 0.5
export const NEW_BUSINESS_MAX_YEARS = 3
export const NEW_BUSINESS_MAX_REVENUE = 10_000

export const MPLOKAKI_WITHHOLDING_RATE = 0.2

// --- Companies (IKE and E.E.) ---

export const CORPORATE_TAX_RATE = 0.22
export const DIVIDEND_TAX_RATE = 0.05
export const CORPORATE_PREPAYMENT_RATE = 0.6
/** Half, for the first three years of an eligible new company. */
export const CORPORATE_PREPAYMENT_RATE_REDUCED = 0.3

/** The business levy depends on where the head office is. It is half of what it was, and ends with 2027. */
export const HEAD_OFFICE_LEVIES = [0, 400, 500] as const
export type HeadOfficeLevy = (typeof HEAD_OFFICE_LEVIES)[number]

export const IKE_LEGAL_RESERVE_RATE = 0.05
export const IKE_ANNUAL_GEMI_FEE = 100
export const PARTNERSHIP_ANNUAL_GEMI_FEE = 80
