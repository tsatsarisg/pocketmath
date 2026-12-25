import { useTranslation } from 'react-i18next'

import { getAllEfkaCategories, getAnnualEfka, getAvailableCategories, getMonthlyEfka } from '@/lib/tax/efka'
import type { EfkaCategoryId } from '@/lib/tax/types'
import { formatMoney } from '@/shared/format'
import { parseField } from '@/shared/parse'

import { SelectField } from './select-field'

function categoriesFor(years: string | undefined) {
  const parsed = years === undefined ? null : parseField(years, 'years')
  return parsed === null ? getAllEfkaCategories() : getAvailableCategories(parsed)
}

/** The chosen category, or the 1st when the business is too old for the special one. */
export function eligibleEfka(category: EfkaCategoryId, years: string): EfkaCategoryId {
  return categoriesFor(years).some(({ id }) => id === category) ? category : '1st'
}

interface EfkaFieldProps {
  value: EfkaCategoryId
  onChange: (value: EfkaCategoryId) => void
  /** Leaves out categories that are not available after this many years in business. */
  years?: string
}

export function EfkaField({ value, onChange, years }: EfkaFieldProps) {
  const { t } = useTranslation()
  return (
    <SelectField
      label={t('inputs.efkaCategory')}
      value={value}
      onChange={onChange}
      options={categoriesFor(years).map(({ id }) => ({
        value: id,
        label: `${t(`efka.${id}`)} · ${formatMoney(getMonthlyEfka(id))}${t('results.perMonth')}${id === 'special' ? ` (${t('efka.specialNote')})` : ''}`,
      }))}
      hint={`${formatMoney(getAnnualEfka(value))}${t('results.perYear')}. ${t('efka.includesUnemployment')}`}
    />
  )
}
