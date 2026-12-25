import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useFields } from '@/shared/use-fields'

import { employeeRows } from './breakdown'
import { EMPLOYEE_FIELDS, estimateEmployee } from './employee'
import { EmployeeInputs } from './inputs'

export function useEmployee(): ModeView {
  const { t } = useTranslation()
  const [fields, set] = useFields(EMPLOYEE_FIELDS)
  const estimate = estimateEmployee(fields)
  return {
    inputs: <EmployeeInputs fields={fields} set={set} />,
    hasInput: fields.monthly !== '',
    result: estimate && {
      gross: estimate.annualGross,
      taxes: estimate.annualTax + estimate.annualEmployeeSS,
      net: estimate.annualNet,
      labels: { gross: t('results.gross'), taxes: t('results.taxAndContributions'), net: t('results.net') },
      payments: 14,
      rows: (period) => employeeRows(t, estimate, period),
    },
  }
}
