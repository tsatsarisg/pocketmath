import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { SALARY_MONTHS } from '@/lib/tax/constants'
import { isBlank } from '@/shared/parse'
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
