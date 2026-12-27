'use client'

import { useSelector } from '@tanstack/react-form'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { CALCULATOR } from '@/features/calculator/mode'
import { useAppForm } from '@/shared/form'
import { formatMoney, formatSummary } from '@/shared/format'
import { createKept, useKeep } from '@/shared/kept'
import { isBlank } from '@/shared/parse'
import { type Period, perPeriod } from '@/shared/period'
import { NoAnswer } from '@/shared/ui/answer'
import { Disclosure } from '@/shared/ui/disclosure'
import { PageHeading } from '@/shared/ui/page-heading'
import { PeriodToggle } from '@/shared/ui/period-toggle'
import { Worksheet } from '@/shared/ui/worksheet'
import { SALARY_MONTHS } from '@/tax/constants'

import { COMPARE_FIELDS, rankOptions } from './comparison'
import { CompareDetails, OfferField } from './inputs'
import { getAnnualOffer, offerFrom } from './offer-amount'
import { Ranking } from './ranking'

const COMPARISON = createKept<{ fields: typeof COMPARE_FIELDS; period: Period }>({
  fields: COMPARE_FIELDS,
  period: 'monthly',
})

/** What was here before. Until an offer is typed on this page, it follows the amount in the calculator. */
function openComparison() {
  const kept = COMPARISON.get()
  const { mode, amount } = CALCULATOR.get()
  const offer = offerFrom(mode, amount)
  const follows = isBlank(kept.fields.offer.amount) && !isBlank(offer.amount)
  return follows ? { fields: { ...kept.fields, offer }, period: offer.period, followed: offer } : kept
}

export function ComparePage() {
  const { t } = useTranslation()
  const [start] = useState<ReturnType<typeof openComparison>>(openComparison)
  const form = useAppForm({ defaultValues: start.fields })
  const fields = useSelector(form.store, ({ values }) => values)
  const [period, setPeriod] = useState(start.period)

  const typedHere = !('followed' in start) || fields.offer.amount !== start.followed.amount
  useKeep(COMPARISON, { fields: typedHere ? fields : { ...fields, offer: COMPARE_FIELDS.offer }, period })

  const ranked = rankOptions(fields)
  const best = ranked?.[0]
  const hasInput = !isBlank(fields.offer.amount)
  const annualOffer = getAnnualOffer(fields.offer)

  function changePeriod(next: Period) {
    // An amount that cannot be converted stays as typed, and now belongs to the new period.
    if (annualOffer === null) {
      form.setFieldValue('offer', { ...fields.offer, period: next })
    }
    setPeriod(next)
  }

  return (
    <>
      <PageHeading title={t('compare.headline')} description={t('compare.subtitle')} />
      <Worksheet
        titles={{
          question: t('compare.offerDetails'),
          answer: t(period === 'annual' ? 'compare.netAnnual' : 'compare.netMonthly'),
        }}
        question={
          <>
            <PeriodToggle value={period} onChange={changePeriod} />
            <OfferField form={form} period={period} />
          </>
        }
        answer={
          <>
            <p role="status" className="sr-only">
              {best
                ? `${t(`modes.${best.mode}`)}: ${formatMoney(perPeriod(best.annualNet, period, 12))}`
                : hasInput && t('results.invalid')}
            </p>
            {ranked && annualOffer !== null ? (
              <Ranking options={ranked} annualOffer={annualOffer} period={period} />
            ) : (
              <NoAnswer
                label={t('results.net')}
                invalid={hasInput}
                message={t(hasInput ? 'results.invalid' : 'compare.emptyState')}
              />
            )}
          </>
        }
        details={
          <Disclosure
            label={t('results.adjust')}
            summary={[
              `${t('breakdown.expenses')} ${formatSummary(fields.commonExpenses)}`,
              `${t('inputs.yearsInBusiness')} ${fields.years}`,
              `${t('breakdown.efka')} ${t(`efka.${fields.efka}`)}`,
            ].join(' · ')}
            problem={annualOffer !== null && ranked === null ? t('results.adjustInvalid') : undefined}
          >
            <CompareDetails form={form} />
          </Disclosure>
        }
      />
      <div className="small-print">
        <p>{t('compare.salaryHelp', { salaries: SALARY_MONTHS })}</p>
        <p>{t('disclaimer')}</p>
        <p>{t('compare.defaults')}</p>
      </div>
    </>
  )
}
