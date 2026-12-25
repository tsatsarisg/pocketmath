import { ChevronsUpDown } from 'lucide-react'
import { useId } from 'react'

import { Field } from './field'

interface SelectFieldProps<Value extends string | number> {
  label: string
  value: Value
  options: readonly { value: Value; label: string }[]
  onChange: (value: Value) => void
  hint?: string
  wide?: boolean
}

/** A native select, so each device shows the picker people already know. */
export function SelectField<Value extends string | number>({
  label,
  value,
  options,
  onChange,
  hint,
  wide = false,
}: SelectFieldProps<Value>) {
  const id = useId()
  return (
    <Field id={id} label={label} wide={wide}>
      <div className="relative">
        <select
          id={id}
          value={value}
          aria-describedby={hint && `${id}-hint`}
          onChange={(event) => {
            const chosen = options[event.target.selectedIndex]
            if (chosen) {
              onChange(chosen.value)
            }
          }}
          className="control cursor-pointer appearance-none truncate pr-10"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronsUpDown
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-3.5 my-auto size-4 text-muted"
        />
      </div>
      {hint !== undefined && (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
    </Field>
  )
}
