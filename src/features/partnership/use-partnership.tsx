import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { isBlank } from '@/shared/parse'

import { partnershipRows } from './breakdown'
import { PartnershipInputs } from './inputs'
import { estimatePartnership, PARTNERSHIP_FIELDS } from './partnership'

export function usePartnership(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: PARTNERSHIP_FIELDS })
  const fields = useSelector(form.store, ({ values }) => values)
  return () => {
    const estimate = estimatePartnership(fields)
    return {
      inputs: <PartnershipInputs form={form} />,
      hasInput: !isBlank(fields.monthly),
      result: estimate && {
        gross: estimate.annualRevenue,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: { gross: t('results.revenue'), taxes: t('partnership.taxes'), net: t('ike.net') },
        payments: 12,
        rows: () => partnershipRows(t, estimate),
      },
    }
  }
}
