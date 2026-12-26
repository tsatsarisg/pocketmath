import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import { Answer } from '@/shared/ui/answer'
import { Breakdown } from '@/shared/ui/breakdown'
import { Disclosure } from '@/shared/ui/disclosure'
import { Hint } from '@/shared/ui/hint'
import { PeriodToggle } from '@/shared/ui/period-toggle'

import { type ModeResult, totalRows } from './mode'

interface ResultsProps {
  result: ModeResult
  note: string | undefined
  period: Period
  onPeriodChange: (period: Period) => void
}

export function Results({ result, note, period, onPeriodChange }: ResultsProps) {
  const { t } = useTranslation()
  const { net, payments, rows } = result
  const isPaycheck = payments === 14 && period === 'monthly'

  return (
    <>
      <Answer
        label={t('results.net')}
        amount={formatMoney(perPeriod(net, period, payments))}
        note={isPaycheck ? t('results.paycheck') : undefined}
        action={<PeriodToggle value={period} onChange={onPeriodChange} />}
      />
      <Breakdown rows={totalRows(result)} period={period} payments={payments} />
      {note !== undefined && <Hint>{note}</Hint>}
      <Disclosure label={t('results.breakdown')}>
        <Breakdown rows={rows(period)} period={period} payments={payments} />
      </Disclosure>
    </>
  )
}
