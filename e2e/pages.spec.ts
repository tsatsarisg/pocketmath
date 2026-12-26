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
      expect(await findViolations(page)).toEqual([])
    })
  }

  test(`${path} fits the screen, with controls big enough to tap`, async ({ page }) => {
    await page.goto(path)
    await fillAndOpen(page)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)

    // A switch is tapped through its label.
    const small = await page
      .locator('a, button:not([role=switch]), input[inputmode], label:has(button)')
      .evaluateAll((controls) =>
        controls
          .map((control) => ({ text: control.textContent, height: control.getBoundingClientRect().height }))
          .filter(({ height }) => height > 0 && height < 44),
      )
    expect(small).toEqual([])
  })
}

test('text at twice the size still fits the screen', async ({ page }) => {
  for (const path of ['./', './compare', './en', './en/compare']) {
    await page.goto(path)
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%'
      // System fonts differ in width. This wide one stands in for the widest, such as those on Linux.
      document.documentElement.style.setProperty('--font-sans', 'Verdana, sans-serif')
    })
    await fillAndOpen(page)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})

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

test('an open dropdown is accessible and fits the screen', async ({ page }) => {
  await page.goto('./en/compare')
  await fillAndOpen(page)
  await page.getByRole('combobox', { name: 'IKE head office' }).click()
  const options = page.getByRole('option')
  await expect(options).toHaveCount(3)
  await expect(options.last()).toBeInViewport({ ratio: 1 })
  // On phones the sheet fades in, and half-faded text fails the contrast check.
  await expect.poll(() => options.last().evaluate(opacityOnScreen)).toBe(1)
  expect(await findViolations(page)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(options).toHaveCount(0)
})

function opacityOnScreen(element: Element) {
  let opacity = 1
  for (let part: Element | null = element; part; part = part.parentElement) {
    opacity *= Number(getComputedStyle(part).opacity)
  }
  return opacity
}

async function findViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  return violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))
}

async function fillAndOpen(page: Page) {
  const amount = page.locator('main input[inputmode]').first()
  if ((await amount.count()) > 0) {
    await amount.fill('3000')
    await expect(page.getByRole('main').getByRole('status')).not.toBeEmpty()
  }
  // Colours are only right once a section has finished opening.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const section of await page.locator('[data-slot=collapsible-trigger]').all()) {
    await section.click()
  }
}
