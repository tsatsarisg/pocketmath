import { clsx } from 'clsx'
import { useTranslation } from 'react-i18next'

import { SALARY_MONTHS } from '@/lib/tax/constants'
import { formatMoney, formatPercent } from '@/shared/format'
import { Breakdown, type BreakdownRow } from '@/shared/ui/breakdown'
import { Disclosure } from '@/shared/ui/disclosure'

import type { RankedOption } from './comparison'

export function Ranking({ options }: { options: readonly RankedOption[] }) {
  const { t } = useTranslation()

  const details = ({ mode, ...entry }: RankedOption): (BreakdownRow | false)[] => [
    { label: t('compare.monthlyEquiv'), value: formatMoney(entry.annualNet / 12) },
    mode === 'employee' && {
      label: `${t('compare.actualPaycheck')} (${SALARY_MONTHS}×)`,
      value: formatMoney(entry.monthlyNet),
    },
    { label: t('compare.totalTaxes'), value: entry.totalTaxesAnnual },
    { label: t('compare.effectiveTaxRate'), value: formatPercent(entry.effectiveTaxRate) },
    entry.cashAfterAdvance !== undefined && {
      label: t('compare.cashHeading'),
      sub: t(mode === 'self-employed' ? 'compare.personalCash' : 'compare.companyCash'),
      value: entry.cashAfterAdvance,
    },
  ]

  return (
    <>
      <ol className="space-y-2">
        {options.map(({ mode, annualNet }, index) => (
          <li
            key={mode}
            className={clsx(
              'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-field px-4 py-3.5 font-semibold',
              index === 0 ? 'stat-main text-good' : 'bg-tint',
            )}
          >
            <span>{t(`modes.${mode}`)}</span>
            <strong className={clsx('font-semibold tabular-nums', index === 0 ? 'text-2xl' : 'text-lg')}>
              {formatMoney(annualNet)}
            </strong>
          </li>
        ))}
      </ol>
      <Disclosure label={t('compare.resultDetails')}>
        {options.map((option) => (
          <div key={option.mode}>
            <h3 className="text-sm font-semibold">{t(`modes.${option.mode}`)}</h3>
            <Breakdown rows={details(option)} period="annual" payments={12} />
          </div>
        ))}
      </Disclosure>
      <div className="space-y-2 text-xs leading-relaxed text-pretty text-muted">
        <p>{t('disclaimer')}</p>
        <p>{t('compare.defaults')}</p>
        <p>{t('ike.transition')}</p>
      </div>
    </>
  )
}
