'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useEmployee } from '@/features/employee/use-employee'
import { useIke } from '@/features/ike/use-ike'
import { useMplokaki } from '@/features/mplokaki/use-mplokaki'
import { usePartnership } from '@/features/partnership/use-partnership'
import { useSelfEmployed } from '@/features/self-employed/use-self-employed'
import { SelectField } from '@/shared/fields/select-field'
import { formatMoney } from '@/shared/format'
import { useKeep, useKept } from '@/shared/kept'
import { isBlank, parseField } from '@/shared/parse'
import { perPeriod } from '@/shared/period'
import { NoAnswer } from '@/shared/ui/answer'
import { Disclosure } from '@/shared/ui/disclosure'
import { PageHeading } from '@/shared/ui/page-heading'
import { Worksheet } from '@/shared/ui/worksheet'

import { CALCULATOR, type Mode, MODES, type ModeView } from './mode'
import { Results } from './results'

/**
 * Every work type keeps its own fields, so nothing is lost when switching between them.
 * Each gives a function, so only the chosen one is estimated.
 */
function useModes(): Record<Mode, () => ModeView> {
  return {
    employee: useEmployee(),
    'self-employed': useSelfEmployed(),
    mplokaki: useMplokaki(),
    ike: useIke(),
    partnership: usePartnership(),
  }
}

export function CalculatorPage() {
  const { t } = useTranslation()
  const kept = useKept(CALCULATOR)
  const [mode, setMode] = useState(kept.mode)
  const [period, setPeriod] = useState(kept.period)
  const { amountField, amount, details, summary, note, result } = useModes()[mode]()
  useKeep(CALCULATOR, { mode, period, amount })

  const hasInput = !isBlank(amount)
  // The amount explains its own mistake. Any other one is in the details, which may be closed.
  const problemInDetails = result === null && parseField(amount, 'monthly') !== null

  return (
    <>
      <PageHeading title={t('hero.headline')} description={t('hero.subtitle')} />
      <Worksheet
        titles={{ question: t('inputs.details'), answer: t('results.headline') }}
        question={
          <>
            <SelectField
              label={t('inputs.mode')}
              value={mode}
              onChange={setMode}
              options={MODES.map((value) => ({ value, label: t(`modes.${value}`) }))}
            />
            {amountField}
          </>
        }
        answer={
          <>
            <p role="status" className="sr-only">
              {result
                ? `${t('results.net')}: ${formatMoney(perPeriod(result.net, period, result.payments))}`
                : hasInput && t('results.invalid')}
            </p>
            {result ? (
              <Results key={mode} result={result} note={note} period={period} onPeriodChange={setPeriod} />
            ) : (
              <NoAnswer
                label={t('results.net')}
                invalid={hasInput}
                message={t(hasInput ? 'results.invalid' : 'results.emptyState')}
              />
            )}
          </>
        }
        details={
          <Disclosure
            key={mode}
            label={t('results.adjust')}
            summary={summary.join(' · ')}
            problem={problemInDetails ? t('results.adjustInvalid') : undefined}
          >
            {details}
          </Disclosure>
        }
      />
      <div className="small-print">
        <p>{t('disclaimer')}</p>
      </div>
    </>
  )
}
