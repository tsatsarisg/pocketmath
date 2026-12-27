'use client'

import { createColorScheme, createLocalStorage } from '@ui-sdk/core'
import { Preferences } from '@ui-sdk/react/preferences'
import type { ReactNode } from 'react'

/** Follows the device until someone chooses light or dark. The choice goes on <html>, where globals.css reads it. */
export const colorScheme = createColorScheme({ global: true, storage: createLocalStorage('color-scheme') })

/** Its small script shows a saved choice from the first paint. */
export function ColorScheme({ children }: { children: ReactNode }) {
  return <Preferences preferences={[colorScheme]}>{children}</Preferences>
}
