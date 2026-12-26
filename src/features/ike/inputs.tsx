import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'

import { IKE_FIELDS } from './ike'

export const IkeDetails = withForm({
  defaultValues: IKE_FIELDS,
  render: function IkeDetails({ form }) {
    const { t } = useTranslation()
    return (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="expenses" validators={numeric('expenses')}>
            {(field) => (
              <field.NumberField kind="expenses" label={t('inputs.expenses')} hint={t('inputs.expensesHelp')} />
            )}
          </form.AppField>
          <form.AppField name="distribution" validators={numeric('percentage')}>
            {(field) => <field.NumberField kind="percentage" label={t('ike.distribution')} />}
          </form.AppField>
          <form.AppField name="efka">{(field) => <field.EfkaField help={t('ike.efkaHelp')} />}</form.AppField>
          <form.AppField name="additionalInsurance" validators={numeric('contributions')}>
            {(field) => (
              <field.NumberField
                kind="contributions"
                label={t('inputs.additionalInsurance')}
                hint={t('efka.additionalHelp')}
              />
            )}
          </form.AppField>
          <form.AppField name="levy">{(field) => <field.HeadOfficeLevyField />}</form.AppField>
        </div>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
        <Hint>{t('ike.transition')}</Hint>
      </>
    )
  },
})
