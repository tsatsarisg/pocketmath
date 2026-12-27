import { usePreference } from '@ui-sdk/react/preferences'
import { Select, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Globe, Moon, Sun, SunMoon } from 'lucide-react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

import { localizedPath } from '@/i18n/address'
import { useLanguage } from '@/i18n/language'
import { SelectOptions } from '@/shared/ui/select-options'

import { colorScheme } from './color-scheme'

/** One tap, because there are only two languages. It is named in the language it leads to. */
export function LanguageLink() {
  const { t } = useTranslation()
  const { language, setLanguage, pathname } = useLanguage()
  const other = language === 'el' ? 'en' : 'el'
  return (
    // A real link, so it also works without scripts. With them, the page changes in place and keeps what was typed.
    <Link
      href={localizedPath(pathname, other)}
      hrefLang={other}
      lang={other}
      prefetch={false}
      onNavigate={(event) => {
        event.preventDefault()
        setLanguage(other)
      }}
      className="tool pressable"
    >
      <Globe aria-hidden="true" />
      {t('display.otherLanguage')}
    </Link>
  )
}

const SCHEMES = [
  { value: 'system', Icon: SunMoon },
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
] as const

/** The button shows the current choice. */
export function AppearanceSelect() {
  const { t } = useTranslation()
  const { value } = usePreference(colorScheme)
  const items = SCHEMES.map((scheme) => ({ ...scheme, label: t(`display.${scheme.value}`) }))
  const Current = SCHEMES.find((scheme) => scheme.value === value)?.Icon ?? SunMoon
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(next) => {
        const chosen = SCHEMES.find((scheme) => scheme.value === next)
        if (chosen) {
          colorScheme.set(chosen.value)
        }
      }}
      presentation="auto"
    >
      <SelectTrigger aria-label={t('display.appearance')} className="tool pressable">
        <Current aria-hidden="true" />
        <SelectValue className="sr-only" />
      </SelectTrigger>
      <SelectOptions title={t('display.appearance')} items={items} align="end" />
    </Select>
  )
}
