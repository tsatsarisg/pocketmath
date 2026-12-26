import { Button } from '@ui-sdk/react/button'
import { Moon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { matchBrowserBars, switchTheme } from './theme'

export function ThemeToggle() {
  const { t } = useTranslation()
  useEffect(matchBrowserBars, [])
  return (
    <Button
      aria-label={t('a11y.theme')}
      onClick={switchTheme}
      className="pressable grid size-11 place-items-center rounded-full"
    >
      <Sun aria-hidden="true" className="size-4.5 dark:hidden" />
      <Moon aria-hidden="true" className="hidden size-4.5 dark:block" />
    </Button>
  )
}
