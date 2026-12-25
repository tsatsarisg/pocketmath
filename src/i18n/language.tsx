'use client'

import { createInstance } from 'i18next'
import { usePathname } from 'next/navigation'
import { type ReactNode, useState } from 'react'
import { I18nextProvider, useTranslation } from 'react-i18next'

import { pageText } from '@/shared/pages'
import { BASE_PATH } from '@/shared/site'

import { type Language, localizedPath } from './address'
import el from './locales/el.json'
import en from './locales/en.json'
import { LANGUAGE_KEY } from './saved-language'

const logError = (error: unknown) => {
  console.error('The language could not be set', error)
}

function createI18n(language: Language) {
  const i18n = createInstance()
  i18n
    .init({
      resources: { el: { translation: el }, en: { translation: en } },
      lng: language,
      fallbackLng: 'el',
      // React escapes values itself.
      interpolation: { escapeValue: false },
    })
    .catch(logError)
  return i18n
}

/** The address decides the language, so each page is built in the one its link promises. */
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  const [i18n] = useState(() => createI18n(language))
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}

export function useLanguage() {
  const { i18n } = useTranslation()
  const pathname = usePathname()
  const language: Language = i18n.language === 'en' ? 'en' : 'el'

  /** Changes the texts and the address in place, so amounts that were typed stay. */
  function setLanguage(next: Language) {
    i18n.changeLanguage(next).catch(logError)
    const path = localizedPath(pathname, next)
    history.replaceState(null, '', BASE_PATH + path + location.search + location.hash)
    document.documentElement.lang = next
    document.title = pageText(path, next)?.title ?? document.title
    try {
      localStorage.setItem(LANGUAGE_KEY, next)
    } catch {
      // Storage is blocked, so the choice lasts for this visit.
    }
  }

  return { language, setLanguage, pathname: localizedPath(pathname, 'el') }
}
