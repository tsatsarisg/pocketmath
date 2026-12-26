import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

/** A section that folds. The browser's own search still finds the text inside a closed one, and opens it. */
export function Disclosure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Collapsible className="rounded-field bg-tint">
      <CollapsibleTrigger className="group pressable flex min-h-12 w-full items-center justify-between gap-3 rounded-field px-4 py-2.5 text-left text-sm font-semibold">
        {label}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted transition-transform group-aria-expanded:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel hiddenUntilFound className="fold">
        <div className="space-y-4 px-4 pt-1 pb-4">{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
