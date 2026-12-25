import type { ReactNode } from 'react'

import { SAVED_LANGUAGE_SCRIPT } from '@/i18n/saved-language'

import { SiteShell } from '../site-shell'

export { metadata, viewport } from '../site-shell'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <SiteShell language="el" firstScript={SAVED_LANGUAGE_SCRIPT}>
      {children}
    </SiteShell>
  )
}
