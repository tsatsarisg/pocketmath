import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/shared/format'
import { parseField } from '@/shared/parse'
import { type EfkaCategoryId, UNEMPLOYMENT_CONTRIBUTION_MONTHLY } from '@/tax/constants'
import { getAnnualEfka, getAvailableCategories, getMonthlyEfka } from '@/tax/efka'

import { useFieldContext } from './field-context'
import { SelectField } from './select-field'

/** With `years`, leaves out categories that are not available after this many years in business. */
export function EfkaField({ years = '' }: { years?: string }) {
  const { t } = useTranslation()
  const field = useFieldContext<EfkaCategoryId>()
  const unemployment = t('efka.includesUnemployment', { amount: formatMoney(UNEMPLOYMENT_CONTRIBUTION_MONTHLY) })
  return (
    <SelectField
      label={t('inputs.efkaCategory')}
      value={field.state.value}
      onChange={field.handleChange}
      options={getAvailableCategories(parseField(years, 'years')).map((category) => ({
        value: category,
        label: `${t(`efka.${category}`)} · ${formatMoney(getMonthlyEfka(category))}${t('results.perMonth')}${category === 'special' ? ` (${t('efka.specialNote')})` : ''}`,
      }))}
      hint={`${formatMoney(getAnnualEfka(field.state.value))}${t('results.perYear')}. ${unemployment}`}
    />
  )
}
