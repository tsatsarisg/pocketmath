interface FieldRule {
  kind: 'euros' | 'whole' | 'percent'
  min: number
  max: number
  /** The limits themselves are not allowed. */
  exclusive?: boolean
  /** The text under `validation` that explains the limits. */
  error: string
}

const EUROS = { kind: 'euros', min: 0, max: 10_000_000, error: 'amount' } as const

/** Every type of number field. `NumberField` takes its keyboard and euro sign from here too. */
export const FIELD_RULES = {
  monthly: EUROS,
  expenses: EUROS,
  amount: EUROS,
  'annual-offer': { kind: 'euros', min: 0, max: 120_000_000, error: 'annual-offer' },
  age: { kind: 'whole', min: 16, max: 120, error: 'age' },
  children: { kind: 'whole', min: 0, max: 10, error: 'children' },
  years: { kind: 'whole', min: 1, max: Number.MAX_SAFE_INTEGER, error: 'years' },
  percentage: { kind: 'percent', min: 0, max: 100, error: 'percentage' },
  profitShare: { kind: 'percent', min: 0, max: 100, exclusive: true, error: 'profitShare' },
} as const satisfies Record<string, FieldRule>

export type NumericField = keyof typeof FIELD_RULES
type FieldError = 'required' | (typeof FIELD_RULES)[NumericField]['error']

export const isBlank = (value: string) => value.trim() === ''

/** Accepts a comma or a dot for decimals, and no thousands separators. */
function toNumber(value: string) {
  const text = value.trim().replace(',', '.')
  return /^\d+(?:\.\d+)?$/.test(text) ? Number(text) : Number.NaN
}

export function validateField(value: string, field: NumericField): FieldError | undefined {
  if (isBlank(value)) {
    return 'required'
  }
  const { kind, min, max, exclusive = false, error }: FieldRule & { error: FieldError } = FIELD_RULES[field]
  const number = toNumber(value)
  const inRange = exclusive ? number > min && number < max : number >= min && number <= max
  return inRange && (kind !== 'whole' || Number.isInteger(number)) ? undefined : error
}

export function parseField(value: string, field: NumericField): number | null {
  return validateField(value, field) === undefined ? toNumber(value) : null
}

/** Reads several fields together, or returns null when any of them is not valid. */
export function parseFields<Key extends string>(
  fields: Record<Key, readonly [value: string, field: NumericField]>,
): Record<Key, number> | null {
  const numbers: Partial<Record<Key, number>> = {}
  for (const key in fields) {
    const [value, field] = fields[key]
    const number = parseField(value, field)
    if (number === null) {
      return null
    }
    numbers[key] = number
  }
  return numbers as Record<Key, number>
}
