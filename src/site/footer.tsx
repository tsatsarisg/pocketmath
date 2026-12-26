'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'

import { localizedPath } from '@/i18n/address'
import { useLanguage } from '@/i18n/language'

export function Footer() {
  const { t } = useTranslation()
  const { language, setLanguage, pathname } = useLanguage()
  const other = language === 'el' ? 'en' : 'el'
  return (
    <footer className="site-footer shell">
      {/* A real link, so it also works without scripts. With them, the page changes in place and keeps what was typed. */}
      <Link
        href={localizedPath(pathname, other)}
        hrefLang={other}
        lang={other}
        prefetch={false}
        onNavigate={(event) => {
          event.preventDefault()
          setLanguage(other)
          scrollTo({ top: 0 })
        }}
        className="text-link"
      >
        {t('footer.otherLanguage')}
      </Link>
      <Link href={localizedPath('/privacy', language)} className="text-link">
        {t('footer.privacy')}
      </Link>
      <a href="https://github.com/tsatsarisg/pocketmath/blob/main/docs/tax-formulas.md" className="text-link">
        {t('footer.sources')}
      </a>
    </footer>
  )
}
