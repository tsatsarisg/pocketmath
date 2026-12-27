import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { formatSummary } from '@/shared/format'
import { createKept, useKeep, useKept } from '@/shared/kept'
import { numeric } from '@/shared/parse'

import { selfEmployedSteps } from './breakdown'
import { SelfEmployedDetails } from './inputs'
import { estimateSelfEmployed, isFirstYear, SELF_EMPLOYED_FIELDS } from './self-employed'

const SELF_EMPLOYED = createKept(SELF_EMPLOYED_FIELDS)

export function useSelfEmployed(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({
    defaultValues: useKept(SELF_EMPLOYED),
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
  useKeep(SELF_EMPLOYED, fields)
  return () => {
    const estimate = estimateSelfEmployed(fields)
    return {
      amountField: (
        <form.AppField name="monthly" validators={numeric('monthly')}>
          {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} />}
        </form.AppField>
      ),
      amount: fields.monthly,
      details: <SelfEmployedDetails form={form} />,
      summary: [
        `${t('inputs.yearsInBusiness')} ${fields.years}`,
        `${t('breakdown.expenses')} ${formatSummary(fields.expenses)}`,
        `${t('breakdown.efka')} ${t(`efka.${fields.efka}`)}`,
      ],
      note: t('notes.selfEmployed'),
      result: estimate && {
        gross: estimate.annualRevenue,
        expenses: estimate.annualExpenses,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: { gross: t('results.revenue'), expenses: t('breakdown.expenses'), taxes: t('results.taxAndEfka') },
        payments: 12,
        steps: () => selfEmployedSteps(t, estimate),
      },
    }
  }
}
