'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'

import { localizedPath } from '@/i18n/address'
import { useLanguage } from '@/i18n/language'

export function Footer() {
  const { t } = useTranslation()
  const { language } = useLanguage()
  return (
    <footer className="shell flex flex-wrap gap-x-6 border-t border-line py-2 text-sm text-muted">
      <Link href={localizedPath('/privacy', language)} className="text-link">
        {t('footer.privacy')}
      </Link>
      <a href="https://github.com/tsatsarisg/pocketmath/blob/main/docs/tax-formulas.md" className="text-link">
        {t('footer.sources')}
      </a>
    </footer>
  )
}
