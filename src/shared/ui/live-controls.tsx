'use client'

import { type ReactNode, useSyncExternalStore } from 'react'

const subscribe = () => () => undefined

/**
 * Keeps every control inside disabled until React runs. Without this, what someone types or picks
 * while the scripts still load stays on the screen, but never reaches the calculation.
 * Links and folding sections work without scripts, so they stay available.
 */
export function LiveControls({ children }: { children: ReactNode }) {
  const live = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  return (
    <fieldset role="none" disabled={!live} className="contents">
      {children}
    </fieldset>
  )
}
