import { type CSSProperties, useId } from 'react'

interface SegmentedControlProps<Value extends string> {
  label: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

/** Native radio buttons under a glass lens that slides to the chosen one. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  const name = useId()
  const position = {
    '--count': options.length,
    '--selected': options.findIndex((option) => option.value === value),
  } as CSSProperties
  return (
    <div role="radiogroup" aria-label={label} className="segments lens-track" style={position}>
      {options.map((option) => (
        <label key={option.value} className="segment pressable">
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => {
              onChange(option.value)
            }}
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}
