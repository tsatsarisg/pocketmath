import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { createKept, useKeep, useKept } from '@/shared/kept'
import { numeric } from '@/shared/parse'
import { SALARY_MONTHS } from '@/tax/constants'

import { employeeSteps } from './breakdown'
import { EMPLOYEE_FIELDS, estimateEmployee } from './employee'
import { EmployeeDetails } from './inputs'

const EMPLOYEE = createKept(EMPLOYEE_FIELDS)

export function useEmployee(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: useKept(EMPLOYEE) })
  const fields = useSelector(form.store, ({ values }) => values)
  useKeep(EMPLOYEE, fields)
  return () => {
    const estimate = estimateEmployee(fields)
    return {
      amountField: (
        <form.AppField name="monthly" validators={numeric('monthly')}>
          {(field) => <field.NumberField kind="monthly" label={t('inputs.grossMonthly')} />}
        </form.AppField>
      ),
      amount: fields.monthly,
      details: <EmployeeDetails form={form} />,
      summary: [`${t('inputs.age')} ${fields.age}`, `${t('inputs.children')} ${fields.children || '0'}`],
      result: estimate && {
        gross: estimate.annualGross,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: { gross: t('results.gross'), taxes: t('results.taxAndContributions') },
        payments: SALARY_MONTHS,
        steps: (period) => employeeSteps(t, estimate, period),
      },
    }
  }
}
