import { useTranslation } from 'react-i18next'

import { SelectField } from '@/shared/fields/select-field'
import { withFieldGroup } from '@/shared/form'
import { formatRate } from '@/shared/format'
import { numeric } from '@/shared/parse'
import { DIVIDEND_TAX_RATE } from '@/tax/constants'
import { PARTNERSHIP_BOOKKEEPING } from '@/tax/partnership'

import { PARTNERSHIP_SETUP } from './partnership'

interface PartnershipSetupFieldsProps {
  /** The comparison has several businesses on one page, so its labels name this one. */
  labels?: { expenses: string; levy: string }
}
const PROPS: PartnershipSetupFieldsProps = {}

export const PartnershipSetupFields = withFieldGroup({
  defaultValues: PARTNERSHIP_SETUP,
  props: PROPS,
  render: function PartnershipSetupFields({ group, labels }) {
    const { t } = useTranslation()
    return (
      <>
        <group.AppField name="share" validators={numeric('profitShare')}>
          {(field) => <field.NumberField kind="profitShare" label={t('partnership.share')} />}
        </group.AppField>
        <group.AppField name="expenses" validators={numeric('expenses')}>
          {(field) => (
            <field.NumberField
              kind="expenses"
              label={labels?.expenses ?? t('inputs.expenses')}
              hint={t('inputs.expensesHelp')}
            />
          )}
        </group.AppField>
        <group.AppField name="partnerEfka" validators={numeric('amount')}>
          {(field) => (
            <field.NumberField
              kind="amount"
              label={t('partnership.partnerEfka')}
              hint={t('partnership.partnerEfkaHelp')}
            />
          )}
        </group.AppField>
        <group.AppField name="otherPartnerEfka" validators={numeric('amount')}>
          {(field) => (
            <field.NumberField
              kind="amount"
              label={t('partnership.otherPartnerEfka')}
              hint={t('partnership.efkaHelp')}
            />
          )}
        </group.AppField>
        <group.AppField name="bookkeeping">
          {(field) => (
            <SelectField
              wide
              label={t('partnership.bookkeeping')}
              value={field.state.value}
              onChange={field.handleChange}
              options={PARTNERSHIP_BOOKKEEPING.map((value) => ({
                value,
                label: t(`partnership.${value}`, { rate: formatRate(DIVIDEND_TAX_RATE) }),
              }))}
            />
          )}
        </group.AppField>
        <group.AppField name="levy">
          {(field) => <field.HeadOfficeLevyField label={labels?.levy ?? t('ike.levyLabel')} />}
        </group.AppField>
      </>
    )
  },
})
