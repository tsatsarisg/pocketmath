import type { ReactNode } from 'react'

import { SiteShell } from '../site-shell'

export { metadata, viewport } from '../site-shell'

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell language="en">{children}</SiteShell>
}
