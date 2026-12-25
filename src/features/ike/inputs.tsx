import { useTranslation } from 'react-i18next'

import { HeadOfficeLevyField, ReducedPrepaymentField } from '@/shared/fields/company-fields'
import { EfkaField } from '@/shared/fields/efka-field'
import { NumberField } from '@/shared/fields/number-field'
import { Hint } from '@/shared/ui/hint'
import type { SetFields } from '@/shared/use-fields'

import type { IkeFields } from './ike'

export function IkeInputs({ fields, set }: { fields: IkeFields; set: SetFields<IkeFields> }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4">
      <Hint>{t('ike.scope')}</Hint>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField
          field="monthly"
          label={t('inputs.revenue')}
          value={fields.monthly}
          onChange={(monthly) => {
            set({ monthly })
          }}
          placeholder="2000"
        />
        <NumberField
          field="expenses"
          label={t('ike.expenses')}
          value={fields.expenses}
          onChange={(expenses) => {
            set({ expenses })
          }}
        />
        <HeadOfficeLevyField
          value={fields.levy}
          onChange={(levy) => {
            set({ levy })
          }}
        />
        <NumberField
          field="percentage"
          label={t('ike.distribution')}
          value={fields.distribution}
          onChange={(distribution) => {
            set({ distribution })
          }}
        />
        <EfkaField
          value={fields.efka}
          onChange={(efka) => {
            set({ efka })
          }}
        />
        <NumberField
          field="amount"
          label={t('inputs.additionalInsurance')}
          value={fields.additionalInsurance}
          onChange={(additionalInsurance) => {
            set({ additionalInsurance })
          }}
        />
      </div>
      <Hint>{t('ike.efkaHelp')}</Hint>
      <ReducedPrepaymentField
        checked={fields.reducedPrepayment}
        onChange={(reducedPrepayment) => {
          set({ reducedPrepayment })
        }}
      />
      <Hint>{t('ike.transition')}</Hint>
    </div>
  )
}
