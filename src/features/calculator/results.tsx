import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import { Breakdown } from '@/shared/ui/breakdown'
import { Disclosure } from '@/shared/ui/disclosure'
import { StatCard } from '@/shared/ui/stat-card'

import type { ModeResult } from './mode'

export function Results({ result, period }: { result: ModeResult; period: Period }) {
  const { t } = useTranslation()
  const { gross, taxes, net, labels, payments, rows } = result
  const show = (amount: number) => formatMoney(perPeriod(amount, period, payments))
  const note = t(period === 'monthly' ? 'results.perMonth' : 'results.perYear')
  const isPaycheck = payments === 14 && period === 'monthly'

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          main
          label={labels.net}
          amount={show(net)}
          note={isPaycheck ? `${note} · ${t('results.paycheck')}` : note}
        />
        <StatCard label={labels.gross} amount={show(gross)} note={note} />
        <StatCard label={labels.taxes} amount={show(taxes)} note={note} />
      </div>
      <Disclosure label={t('results.breakdown')}>
        <Breakdown rows={rows(period)} period={period} payments={payments} />
      </Disclosure>
      <p className="text-xs leading-relaxed text-pretty text-muted">{t('disclaimer')}</p>
    </>
  )
}
