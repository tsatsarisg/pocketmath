import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { isBlank } from '@/shared/parse'
import { useFields } from '@/shared/use-fields'

import { ikeRows } from './breakdown'
import { estimateIke, IKE_FIELDS } from './ike'
import { IkeInputs } from './inputs'

export function useIke(): ModeView {
  const { t } = useTranslation()
  const [fields, set] = useFields(IKE_FIELDS)
  const estimate = estimateIke(fields)
  return {
    inputs: <IkeInputs fields={fields} set={set} />,
    hasInput: !isBlank(fields.monthly),
    result: estimate && {
      gross: estimate.annualRevenue,
      taxes: estimate.totalTaxesAnnual,
      net: estimate.annualNet,
      labels: { gross: t('results.revenue'), taxes: t('ike.taxes'), net: t('ike.net') },
      payments: 12,
      rows: (period) => ikeRows(t, estimate, period),
    },
  }
}
