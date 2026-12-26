import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { PartnershipSetupFields } from '@/features/partnership/setup-fields'
import { BUSINESS_YEARS, MinimumIncomeField, YearsField } from '@/features/self-employed/business-years-fields'
import { isFirstYear } from '@/features/self-employed/self-employed'
import { withForm } from '@/shared/form'
import { formatMoneyWithCents } from '@/shared/format'
import { numeric } from '@/shared/parse'
import type { Period } from '@/shared/period'
import { Disclosure } from '@/shared/ui/disclosure'
import { Hint } from '@/shared/ui/hint'
import { SALARY_MONTHS } from '@/tax/constants'
import { DEFAULT_PARTNER_MONTHLY_EFKA, DEFAULT_PARTNER_PROFIT_SHARE } from '@/tax/partnership'

import { COMPARE_FIELDS } from './comparison'
import { displayOffer, offerKind } from './offer-amount'

const PERIOD: { period: Period } = { period: 'monthly' }

export const OfferFields = withForm({
  defaultValues: COMPARE_FIELDS,
  props: PERIOD,
  render: function OfferFields({ form, period }) {
    const { t } = useTranslation()
    const firstYear = useSelector(form.store, ({ values }) => isFirstYear(values.years))
    const annual = period === 'annual'
    return (
      <div className="space-y-4">
        <form.AppField
          name="offer"
          validators={{
            // The limits follow the period the offer was typed for.
            onChange: ({ value }) => numeric(offerKind(value.period)).onChange({ value: value.amount }),
          }}
        >
          {(field) => (
            <field.NumberField
              kind={offerKind(period)}
              label={t(annual ? 'compare.offerAnnual' : 'compare.offerMonthly')}
              value={displayOffer(field.state.value, period)}
              onChange={(amount) => {
                field.handleChange({ amount, period })
              }}
              placeholder={annual ? '48000' : '4000'}
            />
          )}
        </form.AppField>
        <form.AppField name="commonExpenses" validators={numeric('expenses', { optional: true })}>
          {(field) => <field.NumberField kind="expenses" label={t('compare.commonExpenses')} />}
        </form.AppField>
        <Hint>{t(firstYear ? 'compare.quickBasisFirst' : 'compare.quickBasis')}</Hint>
      </div>
    )
  },
})

export const ScenarioFields = withForm({
  defaultValues: COMPARE_FIELDS,
  render: function ScenarioFields({ form }) {
    const { t } = useTranslation()
    const withEmployee = useSelector(form.store, ({ values }) => values.withEmployee)
    const withMplokaki = useSelector(form.store, ({ values }) => values.withMplokaki)
    const withPartnership = useSelector(form.store, ({ values }) => values.withPartnership)
    return (
      <Disclosure label={t('compare.addScenarios')}>
        <form.AppField name="withEmployee">
          {(field) => <field.CheckField>{t('compare.includeEmployee')}</field.CheckField>}
        </form.AppField>
        {withEmployee && <Hint>{t('compare.basis', { salaries: SALARY_MONTHS })}</Hint>}
        <form.AppField name="withMplokaki">
          {(field) => <field.CheckField>{t('compare.includeMplokaki')}</field.CheckField>}
        </form.AppField>
        {withMplokaki && <Hint>{t('compare.mplokakiBasis')}</Hint>}
        <form.AppField name="withPartnership">
          {(field) => <field.CheckField>{t('compare.includePartnership')}</field.CheckField>}
        </form.AppField>
        {withPartnership && (
          <>
            <Hint>
              {t('compare.partnershipBasis', {
                share: DEFAULT_PARTNER_PROFIT_SHARE,
                otherShare: 100 - DEFAULT_PARTNER_PROFIT_SHARE,
                efka: formatMoneyWithCents(DEFAULT_PARTNER_MONTHLY_EFKA),
              })}
            </Hint>
            <Hint>{t('partnership.liability')}</Hint>
            <div className="grid gap-4 sm:grid-cols-2">
              <PartnershipSetupFields
                form={form}
                fields="partnership"
                labels={{ expenses: t('compare.partnershipExpenses'), levy: t('compare.partnershipLevy') }}
              />
            </div>
            <Hint>{t('partnership.efkaHelp')}</Hint>
          </>
        )}
      </Disclosure>
    )
  },
})

export const EstimateFields = withForm({
  defaultValues: COMPARE_FIELDS,
  render: function EstimateFields({ form }) {
    const { t } = useTranslation()
    const years = useSelector(form.store, ({ values }) => values.years)
    return (
      <Disclosure label={t('compare.taxProfile')}>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="efka">{(field) => <field.EfkaField years={years} />}</form.AppField>
          <form.AppField name="ikeLevy">
            {(field) => <field.HeadOfficeLevyField label={t('compare.ikeLevy')} />}
          </form.AppField>
          <form.AppField name="selfEmployedExpenses" validators={numeric('expenses')}>
            {(field) => <field.NumberField kind="expenses" label={t('compare.selfEmployedExpenses')} />}
          </form.AppField>
          <form.AppField name="ikeExpenses" validators={numeric('expenses')}>
            {(field) => <field.NumberField kind="expenses" label={t('compare.ikeExpenses')} />}
          </form.AppField>
          <form.AppField name="age" validators={numeric('age')}>
            {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
          </form.AppField>
          <form.AppField name="children" validators={numeric('children')}>
            {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
          </form.AppField>
          <YearsField form={form} fields={BUSINESS_YEARS} />
          <MinimumIncomeField form={form} fields={BUSINESS_YEARS} />
        </div>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
        <Hint>{t('compare.expensesHelp')}</Hint>
      </Disclosure>
    )
  },
})
