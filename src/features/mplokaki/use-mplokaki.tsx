import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { isBlank } from '@/shared/parse'
import { useFields } from '@/shared/use-fields'

import { mplokakiRows } from './breakdown'
import { MplokakiInputs } from './inputs'
import { estimateMplokaki, MPLOKAKI_FIELDS } from './mplokaki'

export function useMplokaki(): ModeView {
  const { t } = useTranslation()
  const [fields, set] = useFields(MPLOKAKI_FIELDS)
  const estimate = estimateMplokaki(fields)
  return {
    inputs: <MplokakiInputs fields={fields} set={set} />,
    hasInput: !isBlank(fields.monthly),
    problem: fields.qualified ? undefined : t('inputs.article12Required'),
    result: estimate && {
      gross: estimate.annualGrossInvoiced,
      taxes: estimate.totalTaxesAnnual,
      net: estimate.annualNet,
      labels: { gross: t('results.invoiced'), taxes: t('results.taxAndEfka'), net: t('results.net') },
      payments: 12,
      rows: () => mplokakiRows(t, estimate),
    },
  }
}
