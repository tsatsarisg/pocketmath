import { expect, it } from 'vitest'

import el from './locales/el.json'
import en from './locales/en.json'

const keys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, entry]: [string, unknown]) =>
    typeof entry === 'object' && entry !== null ? keys(entry, `${prefix}${key}.`) : [prefix + key],
  )

it('has the same texts in Greek and English', () => {
  expect(keys(el).toSorted()).toEqual(keys(en).toSorted())
})
