import type { ReactNode } from 'react'

interface CheckFieldProps {
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
}

export function CheckField({ checked, onChange, children }: CheckFieldProps) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-1.5 text-sm leading-snug">
      <span>{children}</span>
      <input
        type="checkbox"
        className="switch"
        checked={checked}
        onChange={(event) => {
          onChange(event.target.checked)
        }}
      />
    </label>
  )
}
