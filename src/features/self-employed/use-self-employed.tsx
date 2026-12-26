import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { isBlank } from '@/shared/parse'

import { selfEmployedRows } from './breakdown'
import { SelfEmployedInputs } from './inputs'
import { estimateSelfEmployed, isFirstYear, SELF_EMPLOYED_FIELDS } from './self-employed'

export function useSelfEmployed(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({
    defaultValues: SELF_EMPLOYED_FIELDS,
    listeners: {
      // The first year usually has the first declaration. The person can still say otherwise.
      onChange: ({ formApi, fieldApi }) => {
        if (fieldApi.name === 'years') {
          formApi.setFieldValue('firstDeclaration', isFirstYear(formApi.getFieldValue('years')))
        }
      },
    },
  })
  const fields = useSelector(form.store, ({ values }) => values)
  return () => {
    const estimate = estimateSelfEmployed(fields)
    return {
      inputs: <SelfEmployedInputs form={form} />,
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
}
