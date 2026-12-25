import type { Metadata } from 'next'

import { NotFoundPage } from '@/features/navigation/not-found-page'

import { metadata as siteMetadata, SiteShell } from './site-shell'

// Next.js adds the `noindex` tag itself.
export const metadata: Metadata = { ...siteMetadata, title: '404 – PocketMath' }
export { viewport } from './site-shell'

export default function GlobalNotFound() {
  return (
    <SiteShell language="el">
      <NotFoundPage />
    </SiteShell>
  )
}
