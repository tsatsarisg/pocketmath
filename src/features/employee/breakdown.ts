import type { TFunction } from 'i18next'

import { formatPercent, formatRate } from '@/shared/format'
import type { Period } from '@/shared/period'
import type { BreakdownStep } from '@/shared/ui/breakdown'
import { EMPLOYEE_SS_RATE, EMPLOYEE_SS_RATE_UNTIL_APRIL, EMPLOYER_SS_RATE } from '@/tax/constants'
import type { EmployeeResult } from '@/tax/employee'

export function employeeSteps(t: TFunction, result: EmployeeResult, period: Period): BreakdownStep[] {
  return [
    {
      title: t('breakdown.steps.income'),
      rows: [
        {
          label: t('breakdown.employee.grossSalary'),
          value: result.annualGross,
          ...(period === 'monthly' && { sub: t('breakdown.employee.salaries') }),
        },
        {
          label: t('breakdown.employee.employeeSs'),
          sub: t('breakdown.employee.employeeSsRates', {
            before: formatRate(EMPLOYEE_SS_RATE_UNTIL_APRIL),
            after: formatRate(EMPLOYEE_SS_RATE),
          }),
          value: -result.annualEmployeeSS,
        },
        { label: t('breakdown.taxableIncome'), value: result.taxableIncome, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.tax'),
      rows: [
        { label: t('breakdown.grossTax'), value: -result.grossTax },
        result.taxCredit > 0 && { label: t('breakdown.taxCredit'), value: result.taxCredit, credit: true },
        { label: t('breakdown.netTax'), value: -result.annualTax, strong: true },
      ],
    },
    {
      title: t('breakdown.steps.net'),
      rows: [
        { label: t('breakdown.netIncome'), value: result.annualNet, strong: true },
        { label: t('breakdown.effectiveTaxRate'), value: formatPercent(result.effectiveTaxRate) },
        {
          label: t('breakdown.employee.employerCost', { rate: formatRate(EMPLOYER_SS_RATE) }),
          value: result.employerTotalCost,
        },
      ],
    },
  ]
}
