import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { formatSummary } from '@/shared/format'
import { createKept, useKeep, useKept } from '@/shared/kept'
import { numeric } from '@/shared/parse'

import { partnershipSteps } from './breakdown'
import { PartnershipDetails } from './inputs'
import { estimatePartnership, PARTNERSHIP_FIELDS } from './partnership'

const PARTNERSHIP = createKept(PARTNERSHIP_FIELDS)

export function usePartnership(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: useKept(PARTNERSHIP) })
  const fields = useSelector(form.store, ({ values }) => values)
  useKeep(PARTNERSHIP, fields)
  return () => {
    const estimate = estimatePartnership(fields)
    return {
      amountField: (
        <form.AppField name="monthly" validators={numeric('monthly')}>
          {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} />}
        </form.AppField>
      ),
      amount: fields.monthly,
      details: <PartnershipDetails form={form} />,
      summary: [
        `${t('partnership.shareShort')} ${fields.share}%`,
        `${t('breakdown.expenses')} ${formatSummary(fields.expenses)}`,
        `${t('ike.distributionShort')} ${fields.distribution}%`,
      ],
      note: t('notes.partnership'),
      result: estimate && {
        gross: estimate.annualRevenue,
        expenses: estimate.annualExpenses,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: {
          gross: t('results.revenue'),
          expenses: t('breakdown.expenses'),
          taxes: t('partnership.taxes'),
          rest: t('partnership.rest'),
        },
        payments: 12,
        steps: () => partnershipSteps(t, estimate),
      },
    }
  }
}
