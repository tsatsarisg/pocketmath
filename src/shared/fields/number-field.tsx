import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { clsx } from 'clsx'
import { useTranslation } from 'react-i18next'

import { type FieldError as ErrorName, fieldRule, type NumericField } from '@/shared/parse'

import { useFieldContext } from './field-context'

interface NumberFieldProps {
  kind: NumericField
  label: string
  placeholder?: string
  /** For an amount that is shown differently from how it was typed. */
  value?: string
  onChange?: (value: string) => void
}

export function NumberField({ kind, label, placeholder = '0', value, onChange }: NumberFieldProps) {
  const { t } = useTranslation()
  const field = useFieldContext<string>()
  const error = field.state.meta.errors[0] as ErrorName | undefined
  const { kind: unit, main = false } = fieldRule(kind)
  const euros = unit === 'euros'

  return (
    <Field invalid={error !== undefined} className={clsx('field', main && 'col-span-full')}>
      <FieldLabel className="field-label">{label}</FieldLabel>
      <div className="relative">
        {euros && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center font-medium text-muted"
          >
            €
          </span>
        )}
        <Input
          inputMode={unit === 'whole' ? 'numeric' : 'decimal'}
          autoComplete="off"
          value={value ?? field.state.value}
          placeholder={placeholder}
          onValueChange={(next) => (onChange ?? field.handleChange)(next)}
          onBlur={field.handleBlur}
          className={clsx('control tabular-nums', euros && 'pl-10', main && 'min-h-14 text-xl font-semibold')}
        />
      </div>
      {error && (
        <FieldError match className="text-sm text-danger">
          {t(`validation.${error}`)}
        </FieldError>
      )}
    </Field>
  )
}
