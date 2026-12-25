import { useTranslation } from 'react-i18next'

import { ReducedPrepaymentField } from '@/shared/fields/company-fields'
import { NumberField } from '@/shared/fields/number-field'
import { Hint } from '@/shared/ui/hint'
import type { SetFields } from '@/shared/use-fields'

import type { PartnershipFields } from './partnership'
import { PartnershipSetupFields } from './setup-fields'

export function PartnershipInputs({ fields, set }: { fields: PartnershipFields; set: SetFields<PartnershipFields> }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4">
      <Hint>{t('partnership.scope')}</Hint>
      <Hint>{t('partnership.liability')}</Hint>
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
        <PartnershipSetupFields fields={fields} set={set} />
        <NumberField
          field="percentage"
          label={t('ike.distribution')}
          value={fields.distribution}
          onChange={(distribution) => {
            set({ distribution })
          }}
        />
      </div>
      <Hint>{t('partnership.efkaHelp')}</Hint>
      <ReducedPrepaymentField
        checked={fields.reducedPrepayment}
        onChange={(reducedPrepayment) => {
          set({ reducedPrepayment })
        }}
      />
    </div>
  )
}
