import { expect, it } from 'vitest'

import el from './locales/el.json'
import en from './locales/en.json'

/** Each text's key with the values it is given, such as `ike.reserve {{amount}} {{rate}}`. */
const texts = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, entry]: [string, unknown]) =>
    typeof entry === 'object' && entry !== null
      ? texts(entry, `${prefix}${key}.`)
      : [[prefix + key, ...(String(entry).match(/{{\w+}}/g) ?? []).toSorted()].join(' ')],
  )

it('has the same texts, with the same values in them, in Greek and English', () => {
  expect(texts(el).toSorted()).toEqual(texts(en).toSorted())
})
