import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { isBlank } from '@/shared/parse'
import { useFields } from '@/shared/use-fields'

import { partnershipRows } from './breakdown'
import { PartnershipInputs } from './inputs'
import { estimatePartnership, PARTNERSHIP_FIELDS } from './partnership'

export function usePartnership(): ModeView {
  const { t } = useTranslation()
  const [fields, set] = useFields(PARTNERSHIP_FIELDS)
  const estimate = estimatePartnership(fields)
  return {
    inputs: <PartnershipInputs fields={fields} set={set} />,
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
