interface FieldRule {
  kind: 'euros' | 'whole' | 'percent'
  min: number
  max: number
  /** The limits themselves are not allowed. */
  exclusive?: boolean
  /** The amount a form starts from. It is larger, and shows no error while it is empty. */
  main?: boolean
  /** Counts as zero while it is empty, so nobody has to delete a zero before typing. */
  optional?: boolean
  /** The text under `validation` that explains the limits. */
  error: string
}

const EUROS = { kind: 'euros', min: 0, max: 10_000_000, error: 'amount' } as const

/** Every type of number field. `NumberField` takes its keyboard and euro sign from here too. */
export const FIELD_RULES = {
  monthly: { ...EUROS, main: true },
  expenses: { ...EUROS, optional: true },
  contributions: { ...EUROS, optional: true },
  amount: EUROS,
  'annual-offer': { kind: 'euros', min: 0, max: 120_000_000, main: true, error: 'annual-offer' },
  age: { kind: 'whole', min: 16, max: 120, error: 'age' },
  children: { kind: 'whole', min: 0, max: 10, optional: true, error: 'children' },
  years: { kind: 'whole', min: 1, max: Number.MAX_SAFE_INTEGER, error: 'years' },
  percentage: { kind: 'percent', min: 0, max: 100, error: 'percentage' },
  profitShare: { kind: 'percent', min: 0, max: 100, exclusive: true, error: 'profitShare' },
} as const satisfies Record<string, FieldRule>

export type NumericField = keyof typeof FIELD_RULES
export type FieldError = 'required' | (typeof FIELD_RULES)[NumericField]['error']

export const isBlank = (value: string) => value.trim() === ''

/** Groups of three digits, such as `2.000`, `1.500,50`, `12,500.50` or `2 000`. */
const GROUPED = /^([1-9]\d{0,2})((?:([., ])\d{3})(?:\3\d{3})*)(?:(?!\3)[.,](\d+))?$/

/**
 * Accepts a comma or a dot for decimals. In an amount of money, a comma, dot or space before every three digits
 * separates thousands, as in the results of this site.
 */
function toNumber(value: string, kind: FieldRule['kind']) {
  const text = value.trim().replaceAll(/\s/g, ' ')
  const grouped = kind === 'euros' ? GROUPED.exec(text) : null
  if (grouped) {
    const [, first = '', groups = '', , decimals = '0'] = grouped
    return Number(`${first}${groups.replaceAll(/\D/g, '')}.${decimals}`)
  }
  return /^\d+(?:[.,]\d+)?$/.test(text) ? Number(text.replace(',', '.')) : Number.NaN
}

/** The one check of a number field: gives its number, or the name of what is wrong with it. */
export function readField(value: string, field: NumericField): number | FieldError {
  const rule: FieldRule & { error: FieldError } = FIELD_RULES[field]
  const { kind, min, max, exclusive = false, optional = false, error } = rule
  if (isBlank(value)) {
    return optional ? 0 : 'required'
  }
  const number = toNumber(value, kind)
  const inRange = exclusive ? number > min && number < max : number >= min && number <= max
  return inRange && (kind !== 'whole' || Number.isInteger(number)) ? number : error
}

export function parseField(value: string, field: NumericField): number | null {
  const result = readField(value, field)
  return typeof result === 'number' ? result : null
}

export const fieldRule = (field: NumericField): FieldRule => FIELD_RULES[field]

/** The checks a form runs when a number field appears and each time it changes. */
export function numeric(field: NumericField) {
  const { main = false } = fieldRule(field)
  const check = ({ value }: { value: string }) => {
    const result = main && isBlank(value) ? 0 : readField(value, field)
    return typeof result === 'string' ? result : undefined
  }
  return { onMount: check, onChange: check }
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
