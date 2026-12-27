import { expect, test } from './test'

const SITE = 'https://tsatsarisg.github.io/pocketmath'
const PATHS = ['/', '/compare', '/privacy', '/en', '/en/compare', '/en/privacy']

test.skip(({ browserName }) => browserName !== 'chromium', 'The markup is the same in every browser')

test('each page describes itself to search engines and link previews', async ({ page }) => {
  const titles = new Set<string>()
  for (const path of PATHS) {
    await page.goto(`.${path}`)
    const title = await page.title()
    titles.add(title)
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/en') ? 'en' : 'el')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', SITE + path)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE + path)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title)
  }
  expect(titles.size).toBe(PATHS.length)
})

test('each language names the other, for search engines', async ({ page }) => {
  for (const path of ['/compare', '/en/compare']) {
    await page.goto(`.${path}`)
    for (const [language, address] of [
      ['el', '/compare'],
      ['en', '/en/compare'],
      ['x-default', '/compare'],
    ]) {
      await expect(page.locator(`link[hreflang="${language}"]`)).toHaveAttribute('href', `${SITE}${address}`)
    }
  }
})

test('a wrong address leads back to the calculator and stays out of search results', async ({ page }) => {
  expect((await page.goto('./missing'))?.status()).toBe(404)
  await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content', /noindex/)
  await page.getByRole('link', { name: 'Open the calculator' }).click()
  await expect(page).toHaveURL(/\/pocketmath\/en$/)
})

test('the sitemap lists every page', async ({ request }) => {
  const xml = await (await request.get('./sitemap.xml')).text()
  expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)).toEqual(PATHS.map((path) => SITE + path))
})

test('the licenses of the libraries go with the site', async ({ request }) => {
  const text = await (await request.get('./third-party-licenses.txt')).text()
  for (const library of ['next', 'react', '@ui-sdk/core', 'lucide-react', 'tailwindcss']) {
    expect(text).toMatch(new RegExp(`^${library} \\d`, 'm'))
  }
})

test('the icons exist', async ({ page, request }) => {
  await page.goto('./')
  const icons = await page
    .locator('link[rel=icon], link[rel=apple-touch-icon]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
  expect(icons.length).toBeGreaterThan(0)
  for (const icon of icons) {
    expect((await request.get(icon)).status()).toBe(200)
  }
})

test('the security policy blocks injected scripts', async ({ page, problems }) => {
  await page.goto('./')
  await page.evaluate(() => {
    const script = document.createElement('script')
    script.textContent = 'document.documentElement.dataset.injected = "true"'
    document.body.append(script)
  })
  await expect.poll(() => problems.length).toBeGreaterThan(0)
  await expect(page.locator('html')).not.toHaveAttribute('data-injected')
  problems.length = 0
})
