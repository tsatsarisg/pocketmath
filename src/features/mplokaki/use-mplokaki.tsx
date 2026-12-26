import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { isBlank } from '@/shared/parse'

import { mplokakiRows } from './breakdown'
import { MplokakiInputs } from './inputs'
import { estimateMplokaki, MPLOKAKI_FIELDS } from './mplokaki'

export function useMplokaki(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: MPLOKAKI_FIELDS })
  const fields = useSelector(form.store, ({ values }) => values)
  return () => {
    const estimate = estimateMplokaki(fields)
    return {
      inputs: <MplokakiInputs form={form} />,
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
}
