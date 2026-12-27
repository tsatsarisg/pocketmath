import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { formatRate } from '@/shared/format'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'
import { SegmentedControl } from '@/shared/ui/segmented-control'
import { MPLOKAKI_WITHHOLDING_RATE } from '@/tax/constants'

import { MPLOKAKI_FIELDS } from './mplokaki'

export const MplokakiDetails = withForm({
  defaultValues: MPLOKAKI_FIELDS,
  render: function MplokakiDetails({ form }) {
    const { t } = useTranslation()
    const byCategory = useSelector(form.store, ({ values }) => values.insuranceMethod === 'category')
    const actualWithholding = useSelector(form.store, ({ values }) => values.actualWithholding)
    return (
      <>
        <Hint>{t('inputs.article12Help')}</Hint>
        <div className="grid grid-cols-2 gap-4">
          <form.AppField name="age" validators={numeric('age')}>
            {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
          </form.AppField>
          <form.AppField name="children" validators={numeric('children')}>
            {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
          </form.AppField>
        </div>
        <div className="field">
          <p aria-hidden="true" className="field-label">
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
          <div className="grid gap-4 @md:grid-cols-2">
            <form.AppField name="efka">{(field) => <field.EfkaField />}</form.AppField>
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
        ) : (
          <form.AppField name="workerInsurance" validators={numeric('amount')}>
            {(field) => (
              <field.NumberField kind="amount" label={t('inputs.workerInsurance')} hint={t('inputs.article39Help')} />
            )}
          </form.AppField>
        )}
        <form.AppField name="actualWithholding">
          {(field) => (
            <field.CheckField>
              {t('inputs.actualWithholding')}
              <small>{t('inputs.withholdingHelp', { rate: formatRate(MPLOKAKI_WITHHOLDING_RATE) })}</small>
            </field.CheckField>
          )}
        </form.AppField>
        {actualWithholding && (
          <form.AppField name="withheld" validators={numeric('amount')}>
            {(field) => <field.NumberField kind="amount" label={t('inputs.withheld')} />}
          </form.AppField>
        )}
      </>
    )
  },
})
