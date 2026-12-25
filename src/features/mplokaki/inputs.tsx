import { useTranslation } from 'react-i18next'

import { CheckField } from '@/shared/fields/check-field'
import { EfkaField } from '@/shared/fields/efka-field'
import { NumberField } from '@/shared/fields/number-field'
import { Hint } from '@/shared/ui/hint'
import { SegmentedControl } from '@/shared/ui/segmented-control'
import type { SetFields } from '@/shared/use-fields'

import type { MplokakiFields } from './mplokaki'

export function MplokakiInputs({ fields, set }: { fields: MplokakiFields; set: SetFields<MplokakiFields> }) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <NumberField
          field="monthly"
          label={t('inputs.invoiced')}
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
      <CheckField
        checked={fields.qualified}
        onChange={(qualified) => {
          set({ qualified })
        }}
      >
        {t('inputs.article12Confirmed')}
      </CheckField>
      <Hint>{t('inputs.article12Help')}</Hint>
      <div className="space-y-2">
        <p aria-hidden="true" className="text-sm font-medium">
          {t('inputs.insuranceMethod')}
        </p>
        <SegmentedControl
          label={t('inputs.insuranceMethod')}
          value={fields.insuranceMethod}
          onChange={(insuranceMethod) => {
            set({ insuranceMethod })
          }}
          options={[
            { value: 'category', label: t('inputs.categoryInsurance') },
            { value: 'article39', label: t('inputs.article39Insurance') },
          ]}
        />
      </div>
      {fields.insuranceMethod === 'category' ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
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
          <Hint>{t('efka.additionalHelp')}</Hint>
        </>
      ) : (
        <>
          <NumberField
            field="amount"
            label={t('inputs.workerInsurance')}
            value={fields.workerInsurance}
            onChange={(workerInsurance) => {
              set({ workerInsurance })
            }}
          />
          <Hint>{t('inputs.article39Help')}</Hint>
        </>
      )}
      <CheckField
        checked={fields.actualWithholding}
        onChange={(actualWithholding) => {
          set({ actualWithholding })
        }}
      >
        {t('inputs.actualWithholding')}
      </CheckField>
      {fields.actualWithholding && (
        <NumberField
          field="amount"
          label={t('inputs.withheld')}
          value={fields.withheld}
          onChange={(withheld) => {
            set({ withheld })
          }}
        />
      )}
      <Hint>{t('inputs.withholdingHelp')}</Hint>
    </div>
  )
}
