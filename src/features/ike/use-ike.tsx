import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { isBlank } from '@/shared/parse'

import { ikeRows } from './breakdown'
import { estimateIke, IKE_FIELDS } from './ike'
import { IkeInputs } from './inputs'

export function useIke(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: IKE_FIELDS })
  const fields = useSelector(form.store, ({ values }) => values)
  return () => {
    const estimate = estimateIke(fields)
    return {
      inputs: <IkeInputs form={form} />,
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
}
