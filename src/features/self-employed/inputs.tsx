import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'

import { BUSINESS_YEARS, MinimumIncomeField, YearsField } from './business-years-fields'
import { SELF_EMPLOYED_FIELDS } from './self-employed'

export const SelfEmployedInputs = withForm({
  defaultValues: SELF_EMPLOYED_FIELDS,
  render: function SelfEmployedInputs({ form }) {
    const { t } = useTranslation()
    const years = useSelector(form.store, ({ values }) => values.years)
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="monthly" validators={numeric('monthly')}>
            {(field) => <field.NumberField kind="monthly" label={t('inputs.revenue')} placeholder="2000" />}
          </form.AppField>
          <form.AppField name="expenses" validators={numeric('expenses')}>
            {(field) => <field.NumberField kind="expenses" label={t('inputs.expenses')} />}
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
          <form.AppField name="additionalInsurance" validators={numeric('amount')}>
            {(field) => <field.NumberField kind="amount" label={t('inputs.additionalInsurance')} />}
          </form.AppField>
        </div>
        <Hint>{t('efka.additionalHelp')}</Hint>
        <form.AppField name="firstDeclaration">
          {(field) => <field.CheckField>{t('inputs.firstDeclaration')}</field.CheckField>}
        </form.AppField>
        <Hint>{t('inputs.businessScope')}</Hint>
      </div>
    )
  },
})
