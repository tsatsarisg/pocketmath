import { calculateTax, DEFAULT_AGE, type Person } from './calculate-tax'
import {
  EMPLOYEE_SS_CEILING_MONTHLY,
  EMPLOYEE_SS_RATE,
  EMPLOYEE_SS_RATE_UNTIL_APRIL,
  EMPLOYER_SS_RATE,
  SALARIES_UNTIL_APRIL,
  SALARY_MONTHS,
} from './constants'
import { roundMoney } from './money'
import { taxCredit } from './tax-credit'

interface EmployeeInput extends Person {
  monthlyGross: number
}

/** A private-sector employee with standard coverage (KPK 101) and 14 salaries a year. */
export function calculateEmployee({ monthlyGross, children = 0, age = DEFAULT_AGE }: EmployeeInput) {
  const annualGross = roundMoney(monthlyGross * SALARY_MONTHS)

  // Both contributions stop at the monthly ceiling.
  const insured = Math.min(monthlyGross, EMPLOYEE_SS_CEILING_MONTHLY)
  const annualEmployeeSS = roundMoney(
    insured * SALARIES_UNTIL_APRIL * EMPLOYEE_SS_RATE_UNTIL_APRIL +
      insured * (SALARY_MONTHS - SALARIES_UNTIL_APRIL) * EMPLOYEE_SS_RATE,
  )
  const employerAnnualSS = roundMoney(insured * SALARY_MONTHS * EMPLOYER_SS_RATE)

  const taxableIncome = roundMoney(annualGross - annualEmployeeSS)
  const { grossTax } = calculateTax(taxableIncome, children, age)
  const credit = Math.min(grossTax, taxCredit(taxableIncome, children))
  const annualTax = roundMoney(grossTax - credit)
  const totalTaxesAnnual = roundMoney(annualTax + annualEmployeeSS)
  const annualNet = roundMoney(annualGross - totalTaxesAnnual)

  return {
    monthlyGross,
    annualGross,
    annualEmployeeSS,
    taxableIncome,
    grossTax,
    taxCredit: credit,
    annualTax,
    totalTaxesAnnual,
    annualNet,
    monthlyNet: roundMoney(annualNet / SALARY_MONTHS),
    employerTotalCost: roundMoney(annualGross + employerAnnualSS),
    effectiveTaxRate: annualGross > 0 ? totalTaxesAnnual / annualGross : 0,
  }
}

export type EmployeeResult = ReturnType<typeof calculateEmployee>
