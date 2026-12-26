import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { isBlank } from '@/shared/parse'
import { SALARY_MONTHS } from '@/tax/constants'

import { employeeRows } from './breakdown'
import { EMPLOYEE_FIELDS, estimateEmployee } from './employee'
import { EmployeeInputs } from './inputs'

export function useEmployee(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: EMPLOYEE_FIELDS })
  const fields = useSelector(form.store, ({ values }) => values)
  return () => {
    const estimate = estimateEmployee(fields)
    return {
      inputs: <EmployeeInputs form={form} />,
      hasInput: !isBlank(fields.monthly),
      result: estimate && {
        gross: estimate.annualGross,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: { gross: t('results.gross'), taxes: t('results.taxAndContributions'), net: t('results.net') },
        payments: SALARY_MONTHS,
        rows: (period) => employeeRows(t, estimate, period),
      },
    }
  }
}
