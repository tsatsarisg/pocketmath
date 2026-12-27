import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { formatSummary } from '@/shared/format'
import { createKept, useKeep, useKept } from '@/shared/kept'
import { numeric } from '@/shared/parse'

import { ikeSteps } from './breakdown'
import { estimateIke, IKE_FIELDS } from './ike'
import { IkeDetails } from './inputs'

const IKE = createKept(IKE_FIELDS)

export function useIke(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: useKept(IKE) })
  const fields = useSelector(form.store, ({ values }) => values)
  useKeep(IKE, fields)
  return () => {
    const estimate = estimateIke(fields)
    return {
      amountField: (
        <form.AppField name="monthly" validators={numeric('monthly')}>
          {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} />}
        </form.AppField>
      ),
      amount: fields.monthly,
      details: <IkeDetails form={form} />,
      summary: [
        `${t('breakdown.expenses')} ${formatSummary(fields.expenses)}`,
        `${t('breakdown.efka')} ${t(`efka.${fields.efka}`)}`,
        `${t('ike.distributionShort')} ${fields.distribution}%`,
      ],
      note: t('notes.ike'),
      result: estimate && {
        gross: estimate.annualRevenue,
        expenses: estimate.annualExpenses,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: {
          gross: t('results.revenue'),
          expenses: t('breakdown.expenses'),
          taxes: t('ike.taxes'),
          rest: t('ike.rest'),
        },
        payments: 12,
        steps: (period) => ikeSteps(t, estimate, period),
      },
    }
  }
}
