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
import { type Period, perPeriod } from '@/shared/period'
import { PageHeading } from '@/shared/ui/page-heading'
import { Panel, Panels } from '@/shared/ui/panel'
import { PeriodToggle } from '@/shared/ui/period-toggle'
import { ResultsPlaceholder } from '@/shared/ui/results-placeholder'

import { type Mode, MODES, type ModeView } from './mode'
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
  const [mode, setMode] = useState<Mode>('employee')
  const [period, setPeriod] = useState<Period>('monthly')
  const { inputs, hasInput, problem = t('results.invalid'), result } = useModes()[mode]()

  return (
    <>
      <PageHeading title={t('hero.headline')} description={t('hero.subtitle')} />
      <Panels>
        <Panel title={t('inputs.details')}>
          <SelectField
            label={t('inputs.mode')}
            value={mode}
            onChange={setMode}
            options={MODES.map((value) => ({ value, label: t(`modes.${value}`) }))}
          />
          {inputs}
        </Panel>
        <Panel title={t('results.headline')} action={result && <PeriodToggle value={period} onChange={setPeriod} />}>
          <p role="status" className="sr-only">
            {result
              ? `${result.labels.net}: ${formatMoney(perPeriod(result.net, period, result.payments))}`
              : hasInput && problem}
          </p>
          {result ? (
            <Results key={mode} result={result} period={period} />
          ) : (
            <ResultsPlaceholder invalid={hasInput} message={hasInput ? problem : t('results.emptyState')} />
          )}
        </Panel>
      </Panels>
    </>
  )
}
