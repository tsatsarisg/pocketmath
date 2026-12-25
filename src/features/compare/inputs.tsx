import { useTranslation } from 'react-i18next'

import type { PartnershipSetup } from '@/features/partnership/partnership'
import { PartnershipSetupFields } from '@/features/partnership/setup-fields'
import { MinimumIncomeField, YearsField } from '@/features/self-employed/business-years-fields'
import { CheckField } from '@/shared/fields/check-field'
import { HeadOfficeLevyField, ReducedPrepaymentField } from '@/shared/fields/company-fields'
import { EfkaField } from '@/shared/fields/efka-field'
import { NumberField } from '@/shared/fields/number-field'
import { parseField } from '@/shared/parse'
import type { Period } from '@/shared/period'
import { Disclosure } from '@/shared/ui/disclosure'
import { Hint } from '@/shared/ui/hint'
import type { SetFields } from '@/shared/use-fields'

import type { CompareFields } from './comparison'

interface CompareInputsProps {
  fields: CompareFields
  set: SetFields<CompareFields>
}

interface OfferFieldsProps extends CompareInputsProps {
  period: Period
  amount: string
}

export function OfferFields({ fields, set, period, amount }: OfferFieldsProps) {
  const { t } = useTranslation()
  const annual = period === 'annual'
  return (
    <div className="space-y-4">
      <NumberField
        field={annual ? 'annual-offer' : 'monthly'}
        label={t(annual ? 'compare.offerAnnual' : 'compare.offerMonthly')}
        value={amount}
        onChange={(offer) => {
          set({ offer, offerPeriod: period })
        }}
        placeholder={annual ? '48000' : '4000'}
      />
      <NumberField
        field="expenses"
        label={t('compare.commonExpenses')}
        value={fields.commonExpenses}
        onChange={(commonExpenses) => {
          set({ commonExpenses })
        }}
        optional
      />
      <Hint>{t(parseField(fields.years, 'years') === 1 ? 'compare.quickBasisFirst' : 'compare.quickBasis')}</Hint>
    </div>
  )
}

interface ScenarioFieldsProps extends CompareInputsProps {
  partnership: PartnershipSetup
  setPartnership: SetFields<PartnershipSetup>
}

export function ScenarioFields({ fields, set, partnership, setPartnership }: ScenarioFieldsProps) {
  const { t } = useTranslation()
  return (
    <Disclosure label={t('compare.addScenarios')}>
      <CheckField
        checked={fields.withEmployee}
        onChange={(withEmployee) => {
          set({ withEmployee })
        }}
      >
        {t('compare.includeEmployee')}
      </CheckField>
      {fields.withEmployee && <Hint>{t('compare.basis')}</Hint>}
      <CheckField
        checked={fields.withMplokaki}
        onChange={(withMplokaki) => {
          set({ withMplokaki })
        }}
      >
        {t('compare.includeMplokaki')}
      </CheckField>
      {fields.withMplokaki && <Hint>{t('compare.mplokakiBasis')}</Hint>}
      <CheckField
        checked={fields.withPartnership}
        onChange={(withPartnership) => {
          set({ withPartnership })
        }}
      >
        {t('compare.includePartnership')}
      </CheckField>
      {fields.withPartnership && (
        <>
          <Hint>{t('compare.partnershipBasis')}</Hint>
          <Hint>{t('partnership.liability')}</Hint>
          <div className="grid gap-4 sm:grid-cols-2">
            <PartnershipSetupFields
              fields={partnership}
              set={setPartnership}
              labels={{ expenses: t('compare.partnershipExpenses'), levy: t('compare.partnershipLevy') }}
            />
          </div>
          <Hint>{t('partnership.efkaHelp')}</Hint>
        </>
      )}
    </Disclosure>
  )
}

export function EstimateFields({ fields, set }: CompareInputsProps) {
  const { t } = useTranslation()
  return (
    <Disclosure label={t('compare.taxProfile')}>
      <div className="grid gap-4 sm:grid-cols-2">
        <EfkaField
          value={fields.efka}
          onChange={(efka) => {
            set({ efka })
          }}
          years={fields.years}
        />
        <HeadOfficeLevyField
          label={t('compare.ikeLevy')}
          value={fields.ikeLevy}
          onChange={(ikeLevy) => {
            set({ ikeLevy })
          }}
        />
        <NumberField
          field="expenses"
          label={t('compare.selfEmployedExpenses')}
          value={fields.selfEmployedExpenses}
          onChange={(selfEmployedExpenses) => {
            set({ selfEmployedExpenses })
          }}
        />
        <NumberField
          field="expenses"
          label={t('compare.ikeExpenses')}
          value={fields.ikeExpenses}
          onChange={(ikeExpenses) => {
            set({ ikeExpenses })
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
        <NumberField
          field="children"
          label={t('inputs.children')}
          value={fields.children}
          onChange={(children) => {
            set({ children })
          }}
        />
        <YearsField fields={fields} set={set} />
        <MinimumIncomeField fields={fields} set={set} />
      </div>
      <ReducedPrepaymentField
        checked={fields.reducedPrepayment}
        onChange={(reducedPrepayment) => {
          set({ reducedPrepayment })
        }}
      />
      <Hint>{t('compare.expensesHelp')}</Hint>
    </Disclosure>
  )
}
