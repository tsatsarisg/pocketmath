import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'

import { IKE_FIELDS } from './ike'

export const IkeInputs = withForm({
  defaultValues: IKE_FIELDS,
  render: function IkeInputs({ form }) {
    const { t } = useTranslation()
    return (
      <div className="space-y-4">
        <Hint>{t('ike.scope')}</Hint>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="monthly" validators={numeric('monthly')}>
            {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} placeholder="2000" />}
          </form.AppField>
          <form.AppField name="expenses" validators={numeric('expenses')}>
            {(field) => <field.NumberField kind="expenses" label={t('ike.expenses')} />}
          </form.AppField>
          <form.AppField name="levy">{(field) => <field.HeadOfficeLevyField />}</form.AppField>
          <form.AppField name="distribution" validators={numeric('percentage')}>
            {(field) => <field.NumberField kind="percentage" label={t('ike.distribution')} />}
          </form.AppField>
          <form.AppField name="efka">{(field) => <field.EfkaField />}</form.AppField>
          <form.AppField name="additionalInsurance" validators={numeric('amount')}>
            {(field) => <field.NumberField kind="amount" label={t('inputs.additionalInsurance')} />}
          </form.AppField>
        </div>
        <Hint>{t('ike.efkaHelp')}</Hint>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
        <Hint>{t('ike.transition')}</Hint>
      </div>
    )
  },
})
