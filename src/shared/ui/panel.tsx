import { type ReactNode, useId } from 'react'

interface PanelProps {
  title: string
  /** A control beside the title. */
  action?: ReactNode
  children: ReactNode
}

export function Panel({ title, action, children }: PanelProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} className="min-w-0 space-y-5 rounded-card bg-surface p-5 shadow-card sm:p-7">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 id={id} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

/** The form and its result: one after the other on phones, side by side from an iPad in landscape. */
export function Panels({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2 lg:gap-6">{children}</div>
}
