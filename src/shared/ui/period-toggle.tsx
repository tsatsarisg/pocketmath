import { useTranslation } from 'react-i18next'

import type { Period } from '@/shared/period'

import { SegmentedControl } from './segmented-control'

export function PeriodToggle({ value, onChange }: { value: Period; onChange: (value: Period) => void }) {
  const { t } = useTranslation()
  return (
    <SegmentedControl
      label={t('a11y.period')}
      value={value}
      onChange={onChange}
      options={[
        { value: 'monthly', label: t('period.monthly') },
        { value: 'annual', label: t('period.annual') },
      ]}
    />
  )
}
