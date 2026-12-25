import { AxeBuilder } from '@axe-core/playwright'
import type { Page } from '@playwright/test'

import { expect, test } from './test'

const PAGES = ['./', './compare', './privacy', './en', './en/compare', './missing']

for (const path of PAGES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible in ${colorScheme}, with everything open`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      await fillAndOpen(page)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([])
    })
  }

  test(`${path} fits the screen, with controls big enough to tap`, async ({ page }) => {
    await page.goto(path)
    await fillAndOpen(page)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)

    // A radio button or switch is tapped through its label.
    const small = await page
      .locator('a, button, summary, select, input[inputmode], label:has(input)')
      .evaluateAll((controls) =>
        controls
          .map((control) => ({ text: control.textContent, height: control.getBoundingClientRect().height }))
          .filter(({ height }) => height > 0 && height < 44),
      )
    expect(small).toEqual([])
  })
}

test('the last control can be scrolled clear of the floating bars', async ({ page }) => {
  await page.goto('./')
  const last = page.getByRole('contentinfo').getByRole('link').last()
  await last.scrollIntoViewIfNeeded()
  await page.evaluate(() => {
    scrollTo({ top: document.documentElement.scrollHeight })
  })
  const covered = await last.evaluate((link) => {
    const { x, y, width, height } = link.getBoundingClientRect()
    return !link.contains(document.elementFromPoint(x + width / 2, y + height / 2))
  })
  expect(covered).toBe(false)
})

async function fillAndOpen(page: Page) {
  const amount = page.locator('main input[inputmode]').first()
  if ((await amount.count()) > 0) {
    await amount.fill('3000')
    await expect(page.getByRole('status')).not.toBeEmpty()
  }
  await page.evaluate(() => {
    for (const details of document.querySelectorAll('details')) {
      details.open = true
    }
  })
}
