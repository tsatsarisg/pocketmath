import { expect, test as base } from '@playwright/test'

/** Every test fails if a page breaks its own security policy or throws an error. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = []
      page.on('pageerror', (error) => problems.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.text().includes('404')) {
          problems.push(message.text())
        }
      })
      // A violation that the code catches, such as Zod trying `eval`, only shows up as this event.
      await page.addInitScript(() => {
        addEventListener('securitypolicyviolation', ({ effectiveDirective, blockedURI }) => {
          console.error(`Security policy: ${effectiveDirective} ${blockedURI}`)
        })
      })
      await use(problems)
      expect(problems).toEqual([])
    },
    { auto: true },
  ],
})

export { expect }
