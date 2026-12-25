import { useTranslation } from 'react-i18next'

import { NumberField } from '@/shared/fields/number-field'
import type { SetFields } from '@/shared/use-fields'

import type { EmployeeFields } from './employee'

export function EmployeeInputs({ fields, set }: { fields: EmployeeFields; set: SetFields<EmployeeFields> }) {
  const { t } = useTranslation()
  return (
    <div className="grid grid-cols-2 gap-4">
      <NumberField
        field="monthly"
        label={t('inputs.grossMonthly')}
        value={fields.monthly}
        onChange={(monthly) => {
          set({ monthly })
        }}
        placeholder="2000"
      />
      <NumberField
        field="children"
        label={t('inputs.children')}
        value={fields.children}
        onChange={(children) => {
          set({ children })
        }}
      />
      <NumberField
        field="age"
        label={t('inputs.age')}
        value={fields.age}
        onChange={(age) => {
          set({ age })
        }}
      />
    </div>
  )
}
