import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { ModeView } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { formatRate } from '@/shared/format'
import { createKept, useKeep, useKept } from '@/shared/kept'
import { numeric } from '@/shared/parse'
import { MPLOKAKI_WITHHOLDING_RATE } from '@/tax/constants'

import { mplokakiSteps } from './breakdown'
import { MplokakiDetails } from './inputs'
import { estimateMplokaki, MPLOKAKI_FIELDS } from './mplokaki'

const MPLOKAKI = createKept(MPLOKAKI_FIELDS)

export function useMplokaki(): () => ModeView {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: useKept(MPLOKAKI) })
  const fields = useSelector(form.store, ({ values }) => values)
  useKeep(MPLOKAKI, fields)
  return () => {
    const estimate = estimateMplokaki(fields)
    return {
      amountField: (
        <form.AppField name="monthly" validators={numeric('monthly')}>
          {(field) => <field.NumberField kind="monthly" label={t('inputs.invoiced')} />}
        </form.AppField>
      ),
      amount: fields.monthly,
      details: <MplokakiDetails form={form} />,
      summary: [
        `${t('inputs.age')} ${fields.age}`,
        fields.insuranceMethod === 'category'
          ? `${t('breakdown.efka')} ${t(`efka.${fields.efka}`)}`
          : t('inputs.article39Insurance'),
        ...(fields.actualWithholding ? [] : [`${t('inputs.withholding')} ${formatRate(MPLOKAKI_WITHHOLDING_RATE)}`]),
      ],
      note: t('notes.mplokaki', { other: t('modes.self-employed') }),
      result: estimate && {
        gross: estimate.annualGrossInvoiced,
        taxes: estimate.totalTaxesAnnual,
        net: estimate.annualNet,
        labels: { gross: t('results.invoiced'), taxes: t('results.taxAndEfka') },
        payments: 12,
        steps: () => mplokakiSteps(t, estimate),
      },
    }
  }
}
