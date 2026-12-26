import { createFieldMap } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'

import { PARTNERSHIP_FIELDS, PARTNERSHIP_SETUP } from './partnership'
import { PartnershipSetupFields } from './setup-fields'

const SETUP = createFieldMap(PARTNERSHIP_SETUP)

export const PartnershipInputs = withForm({
  defaultValues: PARTNERSHIP_FIELDS,
  render: function PartnershipInputs({ form }) {
    const { t } = useTranslation()
    return (
      <div className="space-y-4">
        <Hint>{t('partnership.scope')}</Hint>
        <Hint>{t('partnership.liability')}</Hint>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="monthly" validators={numeric('monthly')}>
            {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} placeholder="2000" />}
          </form.AppField>
          <PartnershipSetupFields form={form} fields={SETUP} />
          <form.AppField name="distribution" validators={numeric('percentage')}>
            {(field) => <field.NumberField kind="percentage" label={t('ike.distribution')} />}
          </form.AppField>
        </div>
        <Hint>{t('partnership.efkaHelp')}</Hint>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
      </div>
    )
  },
})
