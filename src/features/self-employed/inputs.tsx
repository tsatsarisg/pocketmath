import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'

import { BUSINESS_YEARS, MinimumIncomeField, YearsField } from './business-years-fields'
import { SELF_EMPLOYED_FIELDS } from './self-employed'

export const SelfEmployedDetails = withForm({
  defaultValues: SELF_EMPLOYED_FIELDS,
  render: function SelfEmployedDetails({ form }) {
    const { t } = useTranslation()
    const years = useSelector(form.store, ({ values }) => values.years)
    return (
      <>
        <div className="grid gap-4 @md:grid-cols-2">
          <form.AppField name="expenses" validators={numeric('expenses')}>
            {(field) => (
              <field.NumberField kind="expenses" label={t('inputs.expenses')} hint={t('inputs.expensesHelp')} />
            )}
          </form.AppField>
          <YearsField form={form} fields={BUSINESS_YEARS} />
          <form.AppField name="age" validators={numeric('age')}>
            {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
          </form.AppField>
          <form.AppField name="children" validators={numeric('children')}>
            {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
          </form.AppField>
          <form.AppField name="efka">{(field) => <field.EfkaField years={years} />}</form.AppField>
          <MinimumIncomeField form={form} fields={BUSINESS_YEARS} />
          <form.AppField name="additionalInsurance" validators={numeric('contributions')}>
            {(field) => (
              <field.NumberField
                kind="contributions"
                label={t('inputs.additionalInsurance')}
                hint={t('efka.additionalHelp')}
              />
            )}
          </form.AppField>
        </div>
        <form.AppField name="firstDeclaration">
          {(field) => <field.CheckField>{t('inputs.firstDeclaration')}</field.CheckField>}
        </form.AppField>
      </>
    )
  },
})
