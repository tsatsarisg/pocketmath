import { useTranslation } from 'react-i18next'

import { CheckField } from '@/shared/fields/check-field'
import { EfkaField } from '@/shared/fields/efka-field'
import { NumberField } from '@/shared/fields/number-field'
import { Hint } from '@/shared/ui/hint'
import type { SetFields } from '@/shared/use-fields'

import { MinimumIncomeField, YearsField } from './business-years-fields'
import type { SelfEmployedFields } from './self-employed'

interface SelfEmployedInputsProps {
  fields: SelfEmployedFields
  set: SetFields<SelfEmployedFields>
}

export function SelfEmployedInputs({ fields, set }: SelfEmployedInputsProps) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4">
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
          label={t('inputs.expenses')}
          value={fields.expenses}
          onChange={(expenses) => {
            set({ expenses })
          }}
        />
        <YearsField fields={fields} set={set} />
        <NumberField
          field="age"
          label={t('inputs.age')}
          value={fields.age}
          onChange={(age) => {
            set({ age })
          }}
        />
        <NumberField
          field="children"
          label={t('inputs.children')}
          value={fields.children}
          onChange={(children) => {
            set({ children })
          }}
        />
        <EfkaField
          value={fields.efka}
          onChange={(efka) => {
            set({ efka })
          }}
          years={fields.years}
        />
        <MinimumIncomeField fields={fields} set={set} />
        <NumberField
          field="amount"
          label={t('inputs.additionalInsurance')}
          value={fields.additionalInsurance}
          onChange={(additionalInsurance) => {
            set({ additionalInsurance })
          }}
        />
      </div>
      <Hint>{t('efka.additionalHelp')}</Hint>
      <CheckField
        checked={fields.firstDeclaration}
        onChange={(firstDeclaration) => {
          set({ firstDeclaration })
        }}
      >
        {t('inputs.firstDeclaration')}
      </CheckField>
      <Hint>{t('inputs.businessScope')}</Hint>
    </div>
  )
}
