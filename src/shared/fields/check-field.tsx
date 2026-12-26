import { FieldLabel } from '@ui-sdk/react/field'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import type { ReactNode } from 'react'

import { useFieldContext } from './field-context'

/** The label is around the switch, so all of the row can be tapped. */
export function CheckField({ children }: { children: ReactNode }) {
  const field = useFieldContext<boolean>()
  return (
    <FieldLabel className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-1.5 text-sm leading-snug">
      <span>{children}</span>
      <Switch
        checked={field.state.value}
        onCheckedChange={(checked) => field.handleChange(checked)}
        onBlur={field.handleBlur}
        className="switch"
      >
        <SwitchThumb className="switch-thumb" />
      </Switch>
    </FieldLabel>
  )
}
