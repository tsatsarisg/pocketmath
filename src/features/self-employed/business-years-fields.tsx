import { createFieldMap, useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { withFieldGroup } from '@/shared/form'
import { numeric } from '@/shared/parse'
import { Hint } from '@/shared/ui/hint'

import { eligibleEfka, needsMinimumIncome, SELF_EMPLOYED_FIELDS } from './self-employed'

const { years, efka, minimumIncome } = SELF_EMPLOYED_FIELDS
const GROUP = { years, efka, minimumIncome }

/** Where these fields are in a form: both forms that ask for them use the same names. */
export const BUSINESS_YEARS = createFieldMap(GROUP)

export const YearsField = withFieldGroup({
  defaultValues: GROUP,
  render: function YearsField({ group }) {
    const { t } = useTranslation()
    return (
      <group.AppField
        name="years"
        validators={numeric('years')}
        listeners={{
          onChange: ({ value }) => group.setFieldValue('efka', (category) => eligibleEfka(category, value)),
        }}
      >
        {(field) => <field.NumberField kind="years" label={t('inputs.yearsInBusiness')} />}
      </group.AppField>
    )
  },
})

export const MinimumIncomeField = withFieldGroup({
  defaultValues: GROUP,
  render: function MinimumIncomeField({ group }) {
    const { t } = useTranslation()
    const needed = useSelector(group.store, ({ values }) => needsMinimumIncome(values.years))
    if (!needed) {
      return null
    }
    return (
      <div className="space-y-2 sm:col-span-full">
        <group.AppField name="minimumIncome" validators={numeric('amount')}>
          {(field) => <field.NumberField kind="amount" label={t('inputs.minimumIncome')} />}
        </group.AppField>
        <Hint>{t('inputs.minimumHelp')}</Hint>
        <a
          href="https://minfin.gov.gr/forologiki-politiki/forologikos-odigos/forologia-eisodimatos/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-sm"
        >
          {t('inputs.minimumSource')}
        </a>
      </div>
    )
  },
})
