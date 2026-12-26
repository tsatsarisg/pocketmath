import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { clsx } from 'clsx'
import { type MouseEvent, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { type FieldError as ErrorName, fieldRule, type NumericField } from '@/shared/parse'

import { useFieldContext } from './field-context'

interface NumberFieldProps {
  kind: NumericField
  label: string
  hint?: string
  /** For an amount that is shown differently from how it was typed. */
  value?: string
  onChange?: (value: string) => void
}

export function NumberField({ kind, label, hint, value, onChange }: NumberFieldProps) {
  const { t } = useTranslation()
  const field = useFieldContext<string>()
  const error = field.state.meta.errors[0] as ErrorName | undefined
  const { kind: unit, main = false } = fieldRule(kind)
  const euros = unit === 'euros'
  const arrived = useRef(false)

  /**
   * The first click in a field selects what is there, as the Tab key does, so typing replaces it. Otherwise 5 typed
   * next to a 1 would quietly become 15 or 51. Not on focus: Safari places the cursor after that.
   */
  function selectOnArrival({ currentTarget }: MouseEvent<HTMLInputElement>) {
    if (!arrived.current && currentTarget.selectionStart === currentTarget.selectionEnd) {
      currentTarget.select()
    }
    arrived.current = true
  }

  return (
    <Field invalid={error !== undefined} className="field">
      <FieldLabel className="field-label">{label}</FieldLabel>
      <div className={clsx(euros && 'euros')}>
        {euros && <span aria-hidden="true">€</span>}
        <Input
          inputMode={unit === 'whole' ? 'numeric' : 'decimal'}
          autoComplete="off"
          value={value ?? field.state.value}
          placeholder="0"
          onValueChange={(next) => (onChange ?? field.handleChange)(next)}
          onClick={selectOnArrival}
          onBlur={() => {
            arrived.current = false
            field.handleBlur()
          }}
          className={clsx('control', main && 'control-main')}
        />
      </div>
      {error && (
        <FieldError match className="field-error">
          {t(`validation.${error}`)}
        </FieldError>
      )}
      {hint !== undefined && <FieldDescription className="field-hint">{hint}</FieldDescription>}
    </Field>
  )
}
