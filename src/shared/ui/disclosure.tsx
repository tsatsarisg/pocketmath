import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export function Disclosure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group rounded-field bg-tint">
      <summary className="pressable flex min-h-12 list-none items-center justify-between gap-3 rounded-field px-4 py-2.5 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-4 px-4 pt-1 pb-4">{children}</div>
    </details>
  )
}
