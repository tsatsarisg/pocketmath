import { useState } from 'react'

export type SetFields<Fields> = (changes: Partial<Fields>) => void

/** The state of one form. Pass only the fields that change. */
export function useFields<Fields extends object>(initial: Fields): [Fields, SetFields<Fields>] {
  const [fields, setFields] = useState(initial)
  return [
    fields,
    (changes) => {
      setFields((current) => ({ ...current, ...changes }))
    },
  ]
}
