'use client'

import { Calculator, ChartNoAxesColumnIncreasing } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import { localizedPath } from '@/i18n/address'
import { useLanguage } from '@/i18n/language'

import { AppearanceSelect, LanguageLink } from './display-controls'

const TABS = [
  { path: '/', name: 'calculator', Icon: Calculator },
  { path: '/compare', name: 'compare', Icon: ChartNoAxesColumnIncreasing },
] as const

export function Header() {
  const { t } = useTranslation()
  const { language, pathname } = useLanguage()
  const selected = TABS.findIndex(({ path }) => path === pathname)

  return (
    <>
      <a href="#main-content" className="skip-link glass">
        {t('a11y.skipToContent')}
      </a>
      <header className="site-header">
        <div className="site-bar">
          <Link href={localizedPath('/', language)} className="site-name pressable">
            PocketMath
          </Link>
          {/* One list: inside the bar on wide screens, a floating tab bar on phones. */}
          <nav
            aria-label={t('nav.label')}
            className={selected < 0 ? 'tabs' : 'tabs lens-track'}
            style={{ '--count': TABS.length, '--selected': selected } as CSSProperties}
          >
            {TABS.map(({ path, name, Icon }) => (
              <Link
                key={path}
                href={localizedPath(path, language)}
                className="tab pressable"
                aria-current={path === pathname ? 'page' : undefined}
              >
                <Icon aria-hidden="true" />
                {t(`nav.${name}`)}
              </Link>
            ))}
          </nav>
          <div className="tools">
            <LanguageLink />
            <AppearanceSelect />
          </div>
        </div>
      </header>
    </>
  )
}
