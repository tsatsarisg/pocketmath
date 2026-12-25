import { expect, it } from 'vitest'

import { localizedPath } from './address'

it.each([
  ['/', '/en'],
  ['/compare', '/en/compare'],
  // Not a language, only a name that starts with the same letters.
  ['/energy', '/en/energy'],
])('pairs %s with %s', (greek, english) => {
  expect(localizedPath(greek, 'en')).toBe(english)
  expect(localizedPath(english, 'en')).toBe(english)
  expect(localizedPath(english, 'el')).toBe(greek)
  expect(localizedPath(greek, 'el')).toBe(greek)
})
