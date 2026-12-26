import { expect, type Page, test as base } from '@playwright/test'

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
      // A violation that the code catches, such as a library trying `eval`, only shows up as this event.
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

/** Picks from a dropdown, which is a list on large screens and a sheet on phones. */
export async function choose(page: Page, label: string, option: string) {
  await page.getByRole('combobox', { name: label }).click()
  await page.getByRole('option', { name: option }).click()
  await expect(page.getByRole('listbox')).toHaveCount(0)
}

/** Opens the details, which start closed because their usual answers fit most people. */
export async function adjust(page: Page) {
  await page.getByRole('button', { name: 'Adjust the estimate' }).click()
}

export { expect }
