import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import { Answer } from '@/shared/ui/answer'
import { Breakdown } from '@/shared/ui/breakdown'
import { Disclosure } from '@/shared/ui/disclosure'
import { Hint } from '@/shared/ui/hint'
import { MoneySplit } from '@/shared/ui/money-split'
import { PeriodToggle } from '@/shared/ui/period-toggle'

import { type ModeResult, moneyParts } from './mode'

interface ResultsProps {
  result: ModeResult
  note: string | undefined
  period: Period
  onPeriodChange: (period: Period) => void
}

export function Results({ result, note, period, onPeriodChange }: ResultsProps) {
  const { t } = useTranslation()
  const { gross, net, labels, payments, steps } = result
  const isPaycheck = payments === 14 && period === 'monthly'

  return (
    <>
      <Answer
        label={t('results.net')}
        amount={formatMoney(perPeriod(net, period, payments))}
        loss={net < 0}
        note={isPaycheck ? t('results.paycheck') : undefined}
        action={<PeriodToggle value={period} onChange={onPeriodChange} />}
      />
      <MoneySplit
        total={{ label: labels.gross, value: gross }}
        parts={moneyParts(result, t('results.net'))}
        period={period}
        payments={payments}
      />
      {note !== undefined && <Hint>{note}</Hint>}
      <Disclosure label={t('results.breakdown')}>
        {steps(period).map(({ title, rows }) => (
          <div key={title}>
            <h3>{title}</h3>
            <Breakdown rows={rows} period={period} payments={payments} />
          </div>
        ))}
      </Disclosure>
    </>
  )
}
