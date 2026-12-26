import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'

import type { Mode } from '@/features/calculator/mode'
import { formatMoney, formatPercent } from '@/shared/format'
import { type Period, perPeriod } from '@/shared/period'
import { Breakdown, type BreakdownRow } from '@/shared/ui/breakdown'
import { Disclosure } from '@/shared/ui/disclosure'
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
  },
]

export function Ranking({ options, period }: { options: readonly RankedOption[]; period: Period }) {
  const { t } = useTranslation()
  const conditions = condition(t)
  const bases = basis(t)
  return (
    <>
      <ol className="ranking">
        {options.map(({ mode, annualNet }) => (
          <li key={mode}>
            <span>
              {t(`modes.${mode}`)}
              {conditions[mode] !== undefined && <small>{conditions[mode]}</small>}
            </span>
            <strong>{formatMoney(perPeriod(annualNet, period, 12))}</strong>
          </li>
        ))}
      </ol>
      <Disclosure label={t('compare.resultDetails')}>
        {options.map((option) => (
          <div key={option.mode}>
            <h3>{t(`modes.${option.mode}`)}</h3>
            {bases[option.mode] !== undefined && <Hint>{bases[option.mode]}</Hint>}
            <Breakdown rows={details(t, option)} period={period} payments={12} />
          </div>
        ))}
      </Disclosure>
    </>
  )
}
