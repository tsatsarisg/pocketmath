import { createFieldMap } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'

import { PARTNERSHIP_FIELDS, PARTNERSHIP_SETUP } from './partnership'
import { PartnershipSetupFields } from './setup-fields'

const SETUP = createFieldMap(PARTNERSHIP_SETUP)

export const PartnershipDetails = withForm({
  defaultValues: PARTNERSHIP_FIELDS,
  render: function PartnershipDetails({ form }) {
    const { t } = useTranslation()
    return (
      <>
        <div className="grid gap-4 @md:grid-cols-2">
          <PartnershipSetupFields form={form} fields={SETUP} />
          <form.AppField name="distribution" validators={numeric('percentage')}>
            {(field) => <field.NumberField kind="percentage" label={t('ike.distribution')} />}
          </form.AppField>
        </div>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
      </>
    )
  },
})
