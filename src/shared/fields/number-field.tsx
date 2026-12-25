import { clsx } from 'clsx'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'

import { type NumericField, validateField } from '@/shared/parse'

import { Field } from './field'

interface NumberFieldProps {
  field: NumericField
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  optional?: boolean
}

const EURO_FIELDS = new Set<NumericField>(['monthly', 'annual-offer', 'expenses', 'amount'])
const WHOLE_NUMBER_FIELDS = new Set<NumericField>(['age', 'children', 'years'])

export function NumberField({ field, label, value, onChange, placeholder = '0', optional = false }: NumberFieldProps) {
  const id = useId()
  const { t } = useTranslation()
  // The main amount starts empty, so it only shows an error once something is typed.
  const main = field === 'monthly' || field === 'annual-offer'
  const error = (main || optional) && value.trim() === '' ? undefined : validateField(value, field)
  const euros = EURO_FIELDS.has(field)

  return (
    <Field id={id} label={label} wide={main} error={error && t(`validation.${error}`)}>
      <div className="relative">
        {euros && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center font-medium text-muted"
          >
            €
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode={WHOLE_NUMBER_FIELDS.has(field) ? 'numeric' : 'decimal'}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          aria-invalid={error !== undefined}
          aria-describedby={error && `${id}-error`}
          onChange={(event) => {
            onChange(event.target.value)
          }}
          className={clsx('control tabular-nums', euros && 'pl-10', main && 'min-h-14 text-xl font-semibold')}
        />
      </div>
    </Field>
  )
}
