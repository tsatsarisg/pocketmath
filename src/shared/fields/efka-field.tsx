import { useTranslation } from 'react-i18next'

import { UNEMPLOYMENT_CONTRIBUTION_MONTHLY } from '@/lib/tax/constants'
import { getAnnualEfka, getAvailableCategories, getMonthlyEfka } from '@/lib/tax/efka'
import type { EfkaCategoryId } from '@/lib/tax/schemas'
import { formatMoney } from '@/shared/format'
import { parseField } from '@/shared/parse'

import { SelectField } from './select-field'

interface EfkaFieldProps {
  value: EfkaCategoryId
  onChange: (value: EfkaCategoryId) => void
  /** Leaves out categories that are not available after this many years in business. */
  years?: string
}

export function EfkaField({ value, onChange, years = '' }: EfkaFieldProps) {
  const { t } = useTranslation()
  const unemployment = t('efka.includesUnemployment', { amount: formatMoney(UNEMPLOYMENT_CONTRIBUTION_MONTHLY) })
  return (
    <SelectField
      label={t('inputs.efkaCategory')}
      value={value}
      onChange={onChange}
      options={getAvailableCategories(parseField(years, 'years')).map((category) => ({
        value: category,
        label: `${t(`efka.${category}`)} · ${formatMoney(getMonthlyEfka(category))}${t('results.perMonth')}${category === 'special' ? ` (${t('efka.specialNote')})` : ''}`,
      }))}
      hint={`${formatMoney(getAnnualEfka(value))}${t('results.perYear')}. ${unemployment}`}
    />
  )
}
