import { useTranslation } from 'react-i18next'

import { DIVIDEND_TAX_RATE } from '@/lib/tax/constants'
import { PARTNERSHIP_BOOKKEEPING } from '@/lib/tax/partnership'
import { HeadOfficeLevyField } from '@/shared/fields/company-fields'
import { NumberField } from '@/shared/fields/number-field'
import { SelectField } from '@/shared/fields/select-field'
import { formatRate } from '@/shared/format'
import type { SetFields } from '@/shared/use-fields'

import type { PartnershipSetup } from './partnership'

interface PartnershipSetupFieldsProps {
  fields: PartnershipSetup
  set: SetFields<PartnershipSetup>
  /** The comparison has several businesses on one page, so its labels name this one. */
  labels?: { expenses: string; levy: string }
}

export function PartnershipSetupFields({ fields, set, labels }: PartnershipSetupFieldsProps) {
  const { t } = useTranslation()
  return (
    <>
      <NumberField
        field="expenses"
        label={labels?.expenses ?? t('ike.expenses')}
        value={fields.expenses}
        onChange={(expenses) => set({ expenses })}
      />
      <SelectField
        label={t('partnership.bookkeeping')}
        value={fields.bookkeeping}
        onChange={(bookkeeping) => set({ bookkeeping })}
        options={PARTNERSHIP_BOOKKEEPING.map((value) => ({
          value,
          label: t(`partnership.${value}`, { rate: formatRate(DIVIDEND_TAX_RATE) }),
        }))}
      />
      <HeadOfficeLevyField
        label={labels?.levy ?? t('ike.levyLabel')}
        value={fields.levy}
        onChange={(levy) => set({ levy })}
      />
      <NumberField
        field="profitShare"
        label={t('partnership.share')}
        value={fields.share}
        onChange={(share) => set({ share })}
      />
      <NumberField
        field="amount"
        label={t('partnership.partnerEfka')}
        value={fields.partnerEfka}
        onChange={(partnerEfka) => set({ partnerEfka })}
      />
      <NumberField
        field="amount"
        label={t('partnership.otherPartnerEfka')}
        value={fields.otherPartnerEfka}
        onChange={(otherPartnerEfka) => set({ otherPartnerEfka })}
      />
    </>
  )
}
