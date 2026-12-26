import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { formatRate } from '@/shared/format'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'
import { SegmentedControl } from '@/shared/ui/segmented-control'
import { MPLOKAKI_WITHHOLDING_RATE } from '@/tax/constants'

import { MPLOKAKI_FIELDS } from './mplokaki'

export const MplokakiInputs = withForm({
  defaultValues: MPLOKAKI_FIELDS,
  render: function MplokakiInputs({ form }) {
    const { t } = useTranslation()
    const byCategory = useSelector(form.store, ({ values }) => values.insuranceMethod === 'category')
    const actualWithholding = useSelector(form.store, ({ values }) => values.actualWithholding)
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <form.AppField name="monthly" validators={numeric('monthly')}>
            {(field) => <field.NumberField kind="monthly" label={t('inputs.invoiced')} placeholder="2000" />}
          </form.AppField>
          <form.AppField name="children" validators={numeric('children')}>
            {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
          </form.AppField>
          <form.AppField name="age" validators={numeric('age')}>
            {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
          </form.AppField>
        </div>
        <form.AppField name="qualified">
          {(field) => <field.CheckField>{t('inputs.article12Confirmed')}</field.CheckField>}
        </form.AppField>
        <Hint>{t('inputs.article12Help')}</Hint>
        <div className="space-y-2">
          <p aria-hidden="true" className="text-sm font-medium">
            {t('inputs.insuranceMethod')}
          </p>
          <form.AppField name="insuranceMethod">
            {(field) => (
              <SegmentedControl
                label={t('inputs.insuranceMethod')}
                value={field.state.value}
                onChange={field.handleChange}
                options={[
                  { value: 'category', label: t('inputs.categoryInsurance') },
                  { value: 'article39', label: t('inputs.article39Insurance') },
                ]}
              />
            )}
          </form.AppField>
        </div>
        {byCategory ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <form.AppField name="efka">{(field) => <field.EfkaField />}</form.AppField>
              <form.AppField name="additionalInsurance" validators={numeric('amount')}>
                {(field) => <field.NumberField kind="amount" label={t('inputs.additionalInsurance')} />}
              </form.AppField>
            </div>
            <Hint>{t('efka.additionalHelp')}</Hint>
          </>
        ) : (
          <>
            <form.AppField name="workerInsurance" validators={numeric('amount')}>
              {(field) => <field.NumberField kind="amount" label={t('inputs.workerInsurance')} />}
            </form.AppField>
            <Hint>{t('inputs.article39Help')}</Hint>
          </>
        )}
        <form.AppField name="actualWithholding">
          {(field) => <field.CheckField>{t('inputs.actualWithholding')}</field.CheckField>}
        </form.AppField>
        {actualWithholding && (
          <form.AppField name="withheld" validators={numeric('amount')}>
            {(field) => <field.NumberField kind="amount" label={t('inputs.withheld')} />}
          </form.AppField>
        )}
        <Hint>{t('inputs.withholdingHelp', { rate: formatRate(MPLOKAKI_WITHHOLDING_RATE) })}</Hint>
      </div>
    )
  },
})
