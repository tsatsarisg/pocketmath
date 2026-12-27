import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import type { TFunction } from 'i18next'
import { ChevronDown } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import type { Mode } from '@/features/calculator/mode'
import { formatMoney, formatPercent } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import { Breakdown, type BreakdownRow } from '@/shared/ui/breakdown'
import { Hint } from '@/shared/ui/hint'
import { SALARY_MONTHS } from '@/tax/constants'

import type { RankedOption } from './comparison'

/** What someone needs to have before a work type is an option at all. */
const condition = (t: TFunction): Partial<Record<Mode, string>> => ({
  mplokaki: t('compare.ifQualified'),
  partnership: t('compare.secondPartner'),
})

const basis = (t: TFunction): Partial<Record<Mode, string>> => ({
  employee: t('compare.basis', { salaries: SALARY_MONTHS }),
  mplokaki: t('compare.mplokakiBasis'),
  partnership: t('compare.partnershipBasis'),
})

const details = (t: TFunction, { mode, ...entry }: RankedOption): (BreakdownRow | false)[] => [
  mode === 'employee' && {
    label: `${t('compare.actualPaycheck')} (${SALARY_MONTHS}×)`,
    value: formatMoney(entry.monthlyNet),
  },
  { label: t('results.taxAndContributions'), value: entry.totalTaxesAnnual },
  { label: t('compare.effectiveTaxRate'), value: formatPercent(entry.effectiveTaxRate) },
  entry.cashAfterAdvance !== undefined && {
    label: t('compare.cashHeading'),
    sub: t(mode === 'self-employed' ? 'compare.personalCash' : 'compare.companyCash'),
    value: entry.cashAfterAdvance,
    negative: entry.cashAfterAdvance < 0,
  },
]

interface RankingProps {
  options: readonly RankedOption[]
  annualOffer: number
  period: Period
}

/** The work types from the best to the worst. The bars share one scale, the whole offer, and each row opens its details. */
export function Ranking({ options, annualOffer, period }: RankingProps) {
  const { t } = useTranslation()
  const conditions = condition(t)
  const bases = basis(t)
  const best = options[0]?.annualNet ?? 0
  const money = (annual: number) => formatMoney(perPeriod(annual, period, 12))
  const offer = `${money(annualOffer)}${t(period === 'annual' ? 'results.perYear' : 'results.perMonth')}`
  return (
    <div>
      <Hint>{t('compare.ofOffer', { offer })}</Hint>
      <ol className="ranking">
        {options.map((option, index) => (
          <Collapsible key={option.mode} render={<li />}>
            <h3>
              <CollapsibleTrigger className="ranking-row pressable">
                <span className="ranking-text">
                  <span className="ranking-name">
                    {t(`modes.${option.mode}`)}
                    {conditions[option.mode] !== undefined && <small>{conditions[option.mode]}</small>}
                  </span>
                  <span className="ranking-amount">
                    {money(option.annualNet)}
                    <small>
                      {index === 0 ? t('compare.best') : t('compare.less', { amount: money(best - option.annualNet) })}
                    </small>
                  </span>
                </span>
                <ChevronDown aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="ranking-bar"
                  style={
                    { '--share': annualOffer > 0 ? Math.max(0, option.annualNet / annualOffer) : 0 } as CSSProperties
                  }
                />
              </CollapsibleTrigger>
            </h3>
            <CollapsiblePanel hiddenUntilFound className="fold">
              <div className="ranking-details">
                {bases[option.mode] !== undefined && <Hint>{bases[option.mode]}</Hint>}
                <Breakdown rows={details(t, option)} period={period} payments={12} />
              </div>
            </CollapsiblePanel>
          </Collapsible>
        ))}
      </ol>
    </div>
  )
}
