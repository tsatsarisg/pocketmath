import type { TFunction } from 'i18next'

import { EMPLOYEE_SS_RATE, EMPLOYER_SS_RATE } from '@/lib/tax/constants'
import type { EmployeeResult } from '@/lib/tax/employee'
import { formatPercent, formatRate } from '@/shared/format'
import type { Period } from '@/shared/period'
import type { BreakdownRow } from '@/shared/ui/breakdown'

export function employeeRows(t: TFunction, result: EmployeeResult, period: Period): (BreakdownRow | false)[] {
  return [
    {
      label: t('breakdown.employee.grossSalary'),
      value: result.annualGross,
      ...(period === 'monthly' && { sub: t('breakdown.employee.salaries') }),
    },
    {
      label: t('breakdown.employee.employeeSs'),
      sub: formatRate(EMPLOYEE_SS_RATE),
      value: -result.annualEmployeeSS,
    },
    { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
    { label: t('breakdown.grossTax'), value: -result.grossTax },
    result.taxCredit > 0 && { label: t('breakdown.taxCredit'), value: result.taxCredit, credit: true },
    { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
    { label: t('breakdown.netIncome'), value: result.annualNet, strong: true },
    { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
    {
      label: t('breakdown.employee.employerCost', { rate: formatRate(EMPLOYER_SS_RATE) }),
      value: result.employerTotalCost,
    },
  ]
}
