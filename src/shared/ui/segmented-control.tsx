import { SegmentedControl as Segments, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import type { CSSProperties } from 'react'

interface SegmentedControlProps<Value extends string> {
  label: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

/** Radio buttons over a glass lens that slides to the chosen one. The lens is plain CSS, so it is there before scripts run. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  const position = {
    '--count': options.length,
    '--selected': options.findIndex((option) => option.value === value),
  } as CSSProperties
  return (
    <Segments
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        if (next !== null) {
          onChange(next)
        }
      }}
      className="segments lens-track"
      style={position}
    >
      {options.map((option) => (
        <SegmentedControlItem key={option.value} value={option.value} className="segment pressable">
          {option.label}
        </SegmentedControlItem>
      ))}
    </Segments>
  )
}
