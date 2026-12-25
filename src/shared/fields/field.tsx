import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface FieldProps {
  /** Takes the whole row of a two-column form. */
  wide?: boolean
  id: string
  label: string
  error?: string | undefined
  children: ReactNode
}

export function Field({ id, label, error, wide = false, children }: FieldProps) {
  return (
    <div className={clsx('flex min-w-0 flex-col gap-2', wide && 'col-span-full')}>
      <label htmlFor={id} className="text-sm leading-snug font-medium">
        {label}
      </label>
      {children}
      {error !== undefined && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
