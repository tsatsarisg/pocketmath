import { SelectContent, SelectGroup, SelectGroupLabel, SelectItem, SelectItemIndicator } from '@ui-sdk/react/select'
import { Check, type LucideIcon } from 'lucide-react'

interface SelectOptionsProps {
  items: readonly { value: string; label: string; Icon?: LucideIcon }[]
  /** For a button that shows no label of its own. */
  title?: string
  align?: 'start' | 'end'
}

/** The choices of a dropdown: a list under its button, or a sheet from the bottom on small touch screens. */
export function SelectOptions({ items, title, align = 'start' }: SelectOptionsProps) {
  const options = items.map(({ value, label, Icon }) => (
    <SelectItem key={value} value={value} label={label} className="select-option">
      {Icon && <Icon aria-hidden="true" className="select-icon" />}
      <span>{label}</span>
      <SelectItemIndicator>
        <Check aria-hidden="true" />
      </SelectItemIndicator>
    </SelectItem>
  ))
  return (
    <SelectContent className="select-list" align={align} sideOffset={6} collisionPadding={16}>
      {title === undefined ? (
        options
      ) : (
        <SelectGroup>
          <SelectGroupLabel className="select-title">{title}</SelectGroupLabel>
          {options}
        </SelectGroup>
      )}
    </SelectContent>
  )
}
