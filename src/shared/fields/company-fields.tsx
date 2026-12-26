// Fields that both company types (IKE and E.E.) and the comparison ask for.
import { useTranslation } from 'react-i18next'

import { formatMoney, formatRate } from '@/shared/format'
import {
  CORPORATE_PREPAYMENT_RATE,
  CORPORATE_PREPAYMENT_RATE_REDUCED,
  HEAD_OFFICE_LEVIES,
  type HeadOfficeLevy,
} from '@/tax/constants'

import { CheckField } from './check-field'
import { useFieldContext } from './field-context'
import { SelectField } from './select-field'

export function HeadOfficeLevyField({ label }: { label?: string }) {
  const { t } = useTranslation()
  const field = useFieldContext<HeadOfficeLevy>()
  return (
    <SelectField
      wide
      label={label ?? t('ike.levyLabel')}
      value={field.state.value}
      onChange={field.handleChange}
      options={HEAD_OFFICE_LEVIES.map((levy) => ({
        value: levy,
        label: `${formatMoney(levy)} · ${t(`ike.levy${levy}`)}`,
      }))}
      hint={t('ike.levyHelp')}
    />
  )
}

export function ReducedPrepaymentField() {
  const { t } = useTranslation()
  return (
    <CheckField>
      {t('ike.reducedPrepayment', { rate: formatRate(CORPORATE_PREPAYMENT_RATE_REDUCED) })}
      <small>{t('ike.reducedHelp', { rate: formatRate(CORPORATE_PREPAYMENT_RATE) })}</small>
    </CheckField>
  )
}
