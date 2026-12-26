import { useEffect, useState } from 'react'

/** A value that outlives its page while the site stays open. It is only in memory, so a reload clears it. */
export interface Kept<Value> {
  get: () => Value
  set: (value: Value) => void
}

export function createKept<Value>(initial: Value): Kept<Value> {
  let current = initial
  return {
    get: () => current,
    set: (value) => {
      current = value
    },
  }
}

/** What was kept when the page opened. */
export function useKept<Value>(kept: Kept<Value>) {
  const [value] = useState(() => kept.get())
  return value
}

/** Keeps the value for the next time its page opens. */
export function useKeep<Value>(kept: Kept<Value>, value: Value) {
  useEffect(() => {
    kept.set(value)
  }, [kept, value])
}
