'use client'

import { useSelector } from '@tanstack/react-form'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useAppForm } from '@/shared/form'
import { formatMoney } from '@/shared/format'
import { isBlank } from '@/shared/parse'
import type { Period } from '@/shared/period'
import { PageHeading } from '@/shared/ui/page-heading'
import { Panel, Panels } from '@/shared/ui/panel'
import { PeriodToggle } from '@/shared/ui/period-toggle'
import { ResultsPlaceholder } from '@/shared/ui/results-placeholder'

import { COMPARE_FIELDS, rankOptions } from './comparison'
import { EstimateFields, OfferFields, ScenarioFields } from './inputs'
import { getAnnualOffer } from './offer-amount'
import { Ranking } from './ranking'

export function ComparePage() {
  const { t } = useTranslation()
  const form = useAppForm({ defaultValues: COMPARE_FIELDS })
  const fields = useSelector(form.store, ({ values }) => values)
  const [period, setPeriod] = useState<Period>('monthly')
  const ranked = rankOptions(fields)
  const best = ranked?.[0]
  const hasInput = !isBlank(fields.offer.amount)

  function changePeriod(next: Period) {
    // An amount that cannot be converted stays as typed, and now belongs to the new period.
    if (getAnnualOffer(fields.offer) === null) {
      form.setFieldValue('offer', { ...fields.offer, period: next })
    }
    setPeriod(next)
  }

  return (
    <>
      <PageHeading title={t('compare.headline')} description={t('compare.subtitle')} />
      <Panels>
        <Panel title={t('compare.offerDetails')} action={<PeriodToggle value={period} onChange={changePeriod} />}>
          <OfferFields form={form} period={period} />
          <ScenarioFields form={form} />
          <EstimateFields form={form} />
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
