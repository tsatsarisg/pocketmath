import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

interface DisclosureProps {
  label: string
  /** What is inside, in a few words, so most people never need to open it. */
  summary?: string
  /** Shown instead of the summary while something inside needs correcting. */
  problem?: string | undefined
  children: ReactNode
}

/** A section that folds. The browser's own search still finds the text inside a closed one, and opens it. */
export function Disclosure({ label, summary, problem, children }: DisclosureProps) {
  return (
    <Collapsible className="disclosure">
      <CollapsibleTrigger className="disclosure-trigger pressable">
        <span>
          {label}
          {problem === undefined ? (
            summary !== undefined && <small>{summary}</small>
          ) : (
            <small data-invalid="">{problem}</small>
          )}
        </span>
        <ChevronDown aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsiblePanel hiddenUntilFound className="fold">
        <div className="disclosure-content">{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
