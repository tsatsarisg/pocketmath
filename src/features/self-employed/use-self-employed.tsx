import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { isBlank } from '@/shared/parse'
import { useFields } from '@/shared/use-fields'

import { selfEmployedRows } from './breakdown'
import { SelfEmployedInputs } from './inputs'
import { estimateSelfEmployed, SELF_EMPLOYED_FIELDS } from './self-employed'

export function useSelfEmployed(): ModeView {
  const { t } = useTranslation()
  const [fields, set] = useFields(SELF_EMPLOYED_FIELDS)
  const estimate = estimateSelfEmployed(fields)
  return {
    inputs: <SelfEmployedInputs fields={fields} set={set} />,
    hasInput: !isBlank(fields.monthly),
    result: estimate && {
      gross: estimate.annualRevenue,
      taxes: estimate.totalTaxesAnnual,
      net: estimate.annualNet,
      labels: { gross: t('results.revenue'), taxes: t('results.taxAndEfka'), net: t('results.net') },
      payments: 12,
      rows: () => selfEmployedRows(t, estimate),
    },
  }
}
