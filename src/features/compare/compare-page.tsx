'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PARTNERSHIP_SETUP } from '@/features/partnership/partnership'
import { formatMoney } from '@/shared/format'
import { isBlank } from '@/shared/parse'
import type { Period } from '@/shared/period'
import { PageHeading } from '@/shared/ui/page-heading'
import { Panel, Panels } from '@/shared/ui/panel'
import { PeriodToggle } from '@/shared/ui/period-toggle'
import { ResultsPlaceholder } from '@/shared/ui/results-placeholder'
import { useFields } from '@/shared/use-fields'

import { COMPARE_FIELDS, rankOptions } from './comparison'
import { EstimateFields, OfferFields, ScenarioFields } from './inputs'
import { getOfferAmounts } from './offer-amount'
import { Ranking } from './ranking'

export function ComparePage() {
  const { t } = useTranslation()
  const [fields, set] = useFields(COMPARE_FIELDS)
  const [partnership, setPartnership] = useFields(PARTNERSHIP_SETUP)
  const [period, setPeriod] = useState<Period>('monthly')
  const { displayedAmount, monthlyGross } = getOfferAmounts(fields.offer, fields.offerPeriod, period)
  const ranked = rankOptions(fields, partnership)
  const best = ranked?.[0]
  const hasInput = !isBlank(fields.offer)

  function changePeriod(next: Period) {
    // An amount that cannot be converted stays as typed, and now belongs to the new period.
    if (monthlyGross === null) {
      set({ offerPeriod: next })
    }
    setPeriod(next)
  }

  return (
    <>
      <PageHeading title={t('compare.headline')} description={t('compare.subtitle')} />
      <Panels>
        <Panel title={t('compare.offerDetails')} action={<PeriodToggle value={period} onChange={changePeriod} />}>
          <OfferFields fields={fields} set={set} period={period} amount={displayedAmount} />
          <ScenarioFields fields={fields} set={set} partnership={partnership} setPartnership={setPartnership} />
          <EstimateFields fields={fields} set={set} />
        </Panel>
        <Panel title={t('compare.annualNetLabel')}>
          <p role="status" className="sr-only">
            {best ? `${t(`modes.${best.mode}`)}: ${formatMoney(best.annualNet)}` : hasInput && t('results.invalid')}
          </p>
          {ranked ? (
            <Ranking options={ranked} />
          ) : (
            <ResultsPlaceholder invalid={hasInput} message={t(hasInput ? 'results.invalid' : 'compare.emptyState')} />
          )}
        </Panel>
      </Panels>
    </>
  )
}
