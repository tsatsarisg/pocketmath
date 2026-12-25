import type { ReactNode } from 'react'

export function Hint({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-pretty text-muted">{children}</p>
}
