import { useTranslation } from 'react-i18next'

import type { EfkaCategoryId } from '@/lib/tax/types'
import { eligibleEfka } from '@/shared/fields/efka-field'
import { NumberField } from '@/shared/fields/number-field'
import { Hint } from '@/shared/ui/hint'
import type { SetFields } from '@/shared/use-fields'

import { needsMinimumIncome } from './self-employed'

interface BusinessYearsFieldsValue {
  years: string
  efka: EfkaCategoryId
  minimumIncome: string
}

interface BusinessYearsFieldsProps {
  fields: BusinessYearsFieldsValue
  set: SetFields<BusinessYearsFieldsValue>
}

export function YearsField({ fields, set }: BusinessYearsFieldsProps) {
  const { t } = useTranslation()
  return (
    <NumberField
      field="years"
      label={t('inputs.yearsInBusiness')}
      value={fields.years}
      onChange={(years) => {
        set({ years, efka: eligibleEfka(fields.efka, years) })
      }}
    />
  )
}

export function MinimumIncomeField({ fields, set }: BusinessYearsFieldsProps) {
  const { t } = useTranslation()
  if (!needsMinimumIncome(fields.years)) {
    return null
  }
  return (
    <div className="space-y-2 sm:col-span-full">
      <NumberField
        field="amount"
        label={t('inputs.minimumIncome')}
        value={fields.minimumIncome}
        onChange={(minimumIncome) => {
          set({ minimumIncome })
        }}
      />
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
}
