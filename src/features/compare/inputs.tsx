import { useSelector } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import { PartnershipSetupFields } from '@/features/partnership/setup-fields'
import { BUSINESS_YEARS, MinimumIncomeField, YearsField } from '@/features/self-employed/business-years-fields'
import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'
import type { Period } from '@/shared/period'

import { COMPARE_FIELDS } from './comparison'
import { displayOffer, offerKind } from './offer-amount'

const PERIOD: { period: Period } = { period: 'monthly' }

export const OfferField = withForm({
  defaultValues: COMPARE_FIELDS,
  props: PERIOD,
  render: function OfferField({ form, period }) {
    const { t } = useTranslation()
    return (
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
            label={t(period === 'annual' ? 'compare.offerAnnual' : 'compare.offerMonthly')}
            value={displayOffer(field.state.value, period)}
            onChange={(amount) => {
              field.handleChange({ amount, period })
            }}
          />
        )}
      </form.AppField>
    )
  },
})

/** What all work types share comes first, then what only one of them needs. */
export const CompareDetails = withForm({
  defaultValues: COMPARE_FIELDS,
  render: function CompareDetails({ form }) {
    const { t } = useTranslation()
    const years = useSelector(form.store, ({ values }) => values.years)
    return (
      <>
        <div className="grid gap-4 @md:grid-cols-2">
          <form.AppField name="commonExpenses" validators={numeric('expenses')}>
            {(field) => (
              <field.NumberField kind="expenses" label={t('compare.commonExpenses')} hint={t('inputs.expensesHelp')} />
            )}
          </form.AppField>
          <form.AppField name="efka">{(field) => <field.EfkaField years={years} />}</form.AppField>
          <form.AppField name="age" validators={numeric('age')}>
            {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
          </form.AppField>
          <form.AppField name="children" validators={numeric('children')}>
            {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
          </form.AppField>
        </div>
        <form.AppField name="reducedPrepayment">{(field) => <field.ReducedPrepaymentField />}</form.AppField>
        <h3>{t('modes.self-employed')}</h3>
        <div className="grid gap-4 @md:grid-cols-2">
          <YearsField form={form} fields={BUSINESS_YEARS} />
          <form.AppField name="selfEmployedExpenses" validators={numeric('expenses')}>
            {(field) => (
              <field.NumberField
                kind="expenses"
                label={t('compare.selfEmployedExpenses')}
                hint={t('compare.ownRegistryFee')}
              />
            )}
          </form.AppField>
          <MinimumIncomeField form={form} fields={BUSINESS_YEARS} />
        </div>
        <h3>{t('modes.ike')}</h3>
        <div className="grid gap-4 @md:grid-cols-2">
          <form.AppField name="ikeExpenses" validators={numeric('expenses')}>
            {(field) => (
              <field.NumberField
                kind="expenses"
                label={t('compare.ikeExpenses')}
                hint={t('compare.companyRegistryFee')}
              />
            )}
          </form.AppField>
          <form.AppField name="ikeLevy">
            {(field) => <field.HeadOfficeLevyField label={t('compare.ikeLevy')} />}
          </form.AppField>
        </div>
        <h3>{t('modes.partnership')}</h3>
        <div className="grid gap-4 @md:grid-cols-2">
          <PartnershipSetupFields
            form={form}
            fields="partnership"
            labels={{ expenses: t('compare.partnershipExpenses'), levy: t('compare.partnershipLevy') }}
          />
        </div>
      </>
    )
  },
})
