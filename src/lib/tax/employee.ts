import { calculateTax } from './calculate-tax'
import { EMPLOYEE_SS_CEILING_MONTHLY, EMPLOYEE_SS_RATE, EMPLOYER_SS_RATE, SALARY_MONTHS } from './constants'
import { roundMoney } from './money'
import { AgeSchema, AmountSchema, ChildrenSchema } from './schemas'
import { taxCredit } from './tax-credit'
import { z } from './zod'

const EmployeeInputSchema = z.object({
  monthlyGross: AmountSchema,
  children: ChildrenSchema,
  age: AgeSchema,
})

export type EmployeeInput = z.input<typeof EmployeeInputSchema>

/** A private-sector employee with standard coverage (KPK 101) and 14 salaries a year. */
export function calculateEmployee(input: EmployeeInput) {
  const { monthlyGross, children, age } = EmployeeInputSchema.parse(input)
  const annualGross = roundMoney(monthlyGross * SALARY_MONTHS)

  // Both contributions stop at the monthly ceiling.
  const insuredAnnual = Math.min(monthlyGross, EMPLOYEE_SS_CEILING_MONTHLY) * SALARY_MONTHS
  const annualEmployeeSS = roundMoney(insuredAnnual * EMPLOYEE_SS_RATE)
  const employerAnnualSS = roundMoney(insuredAnnual * EMPLOYER_SS_RATE)

  const taxableIncome = roundMoney(annualGross - annualEmployeeSS)
  const taxBreakdown = calculateTax(taxableIncome, children, age)
  const { grossTax } = taxBreakdown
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
    employerAnnualSS,
    employerTotalCost: roundMoney(annualGross + employerAnnualSS),
    effectiveTaxRate: annualGross > 0 ? totalTaxesAnnual / annualGross : 0,
    taxBreakdown,
  }
}

export type EmployeeResult = ReturnType<typeof calculateEmployee>
