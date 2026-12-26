import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import { clsx } from 'clsx'
import { Check, ChevronsUpDown } from 'lucide-react'

interface SelectFieldProps<Value extends string | number> {
  label: string
  value: Value
  options: readonly { value: Value; label: string }[]
  onChange: (value: Value) => void
  hint?: string
  wide?: boolean
}

/** A list under its button, or a sheet from the bottom on small touch screens. */
export function SelectField<Value extends string | number>({
  label,
  value,
  options,
  onChange,
  hint,
  wide = false,
}: SelectFieldProps<Value>) {
  const items = options.map((option) => ({ value: String(option.value), label: option.label }))
  return (
    <Field className={clsx('field', wide && 'col-span-full')}>
      <FieldLabel className="field-label">{label}</FieldLabel>
      <Select
        items={items}
        value={String(value)}
        onValueChange={(next) => {
          const chosen = options.find((option) => String(option.value) === next)
          if (chosen) {
            onChange(chosen.value)
          }
        }}
        presentation="auto"
      >
        <SelectTrigger className="control select-trigger">
          <SelectValue />
          <ChevronsUpDown aria-hidden="true" />
        </SelectTrigger>
        <SelectContent className="select-list" sideOffset={6} collisionPadding={16}>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value} label={item.label} className="select-option">
              {item.label}
              <SelectItemIndicator>
                <Check aria-hidden="true" />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hint !== undefined && <FieldDescription className="field-hint">{hint}</FieldDescription>}
    </Field>
  )
}
