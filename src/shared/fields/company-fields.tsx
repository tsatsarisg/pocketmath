// Fields that both company types (IKE and E.E.) and the comparison ask for.
import { useTranslation } from 'react-i18next'

import {
  CORPORATE_PREPAYMENT_RATE,
  CORPORATE_PREPAYMENT_RATE_REDUCED,
  HEAD_OFFICE_LEVIES,
  type HeadOfficeLevy,
} from '@/lib/tax/constants'
import { formatRate } from '@/shared/format'

import { CheckField } from './check-field'
import { SelectField } from './select-field'

interface HeadOfficeLevyFieldProps {
  value: HeadOfficeLevy
  onChange: (value: HeadOfficeLevy) => void
  label?: string
}

export function HeadOfficeLevyField({ value, onChange, label }: HeadOfficeLevyFieldProps) {
  const { t } = useTranslation()
  return (
    <SelectField
      wide
      label={label ?? t('ike.levyLabel')}
      value={value}
      onChange={onChange}
      options={HEAD_OFFICE_LEVIES.map((levy) => ({ value: levy, label: t(`ike.levy${levy}`) }))}
    />
  )
}

interface ReducedPrepaymentFieldProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function ReducedPrepaymentField({ checked, onChange }: ReducedPrepaymentFieldProps) {
  const { t } = useTranslation()
  return (
    <CheckField checked={checked} onChange={onChange}>
      {t('ike.reducedPrepayment', { rate: formatRate(CORPORATE_PREPAYMENT_RATE_REDUCED) })}
      <span className="block text-muted">{t('ike.reducedHelp', { rate: formatRate(CORPORATE_PREPAYMENT_RATE) })}</span>
    </CheckField>
  )
}
