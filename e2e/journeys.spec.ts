import { adjust, choose, expect, test } from './test'

test('an employee sees their net salary per paycheck and per year', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2000')
  const results = page.getByRole('region', { name: 'Results' })
  await expect(results.getByText('Net', { exact: true })).toBeVisible()
  await expect(results.getByText('1.490')).not.toHaveCount(0)
  await results.getByRole('radio', { name: 'Annual' }).check()
  await expect(results.getByText('28.000')).not.toHaveCount(0)
  await results.getByText('Tax breakdown').click()
  await expect(results.getByText('Employee SS contributions')).toBeVisible()
})

test('an amount can be typed the way the results show it', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2.000')
  await expect(page.getByRole('main').getByRole('status')).toHaveText('Net: 1.490 €')
})

test('nothing typed while the scripts load is lost', async ({ page }) => {
  let load = () => {}
  const loaded = new Promise<void>((resolve) => {
    load = resolve
  })
  await page.route('**/_next/static/**/*.js', async (route) => {
    await loaded
    await route.continue()
  })
  await page.goto('./en', { waitUntil: 'commit' })
  const salary = page.getByLabel('Gross salary / month')
  await expect(salary).toBeDisabled()
  load()
  await salary.fill('2000')
  await expect(page.getByRole('main').getByRole('status')).toContainText('Net:')
})

test('each work type keeps what was typed', async ({ page }) => {
  await page.goto('./en')
  const mode = 'Work or business type'
  await page.getByLabel('Gross salary / month').fill('2000')
  await choose(page, mode, 'Single-member IKE')
  await page.getByLabel('Revenue before VAT / month').fill('5000')
  await choose(page, mode, 'Employee')
  await expect(page.getByLabel('Gross salary / month')).toHaveValue('2000')
  await choose(page, mode, 'Single-member IKE')
  await expect(page.getByLabel('Revenue before VAT / month')).toHaveValue('5000')
})

test('a mistake is explained next to its field', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2000')
  await adjust(page)
  const age = page.getByLabel('Age', { exact: true })
  await age.fill('15')
  await expect(age).toHaveAccessibleDescription('Enter a whole-number age from 16 to 120.')
  await expect(page.getByRole('main').getByRole('status')).toHaveText(
    'Correct the highlighted fields to see your result.',
  )
  // Someone may close the details, so their row says where the mistake is.
  await expect(page.getByRole('button', { name: 'Adjust the estimate' })).toContainText('needs correcting')
  await age.fill('35')
  await expect(page.getByRole('main').getByRole('status')).toContainText('Net:')
})

test('a mistake is still explained after a look at another work type', async ({ page }) => {
  await page.goto('./en')
  await adjust(page)
  await page.getByLabel('Age', { exact: true }).fill('15')
  await choose(page, 'Work or business type', 'E.E.')
  await choose(page, 'Work or business type', 'Employee')
  await adjust(page)
  const age = page.getByLabel('Age', { exact: true })
  await expect(age).toHaveValue('15')
  await expect(age).toHaveAccessibleDescription('Enter a whole-number age from 16 to 120.')
})

test('a field that is needed says so as soon as it appears', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await adjust(page)
  const minimum = page.getByLabel('Applicable minimum taxable income / year')
  await expect(minimum).toHaveCount(0)
  await page.getByLabel('Years in business').fill('4')
  await expect(minimum).toHaveAccessibleDescription(/Enter a value\.$/)
  await page.getByLabel('Years in business').fill('3')
  await expect(minimum).toHaveCount(0)
})

test('a new business starts without mistakes, and its first declaration follows its years', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await adjust(page)
  await expect(page.locator('main [aria-invalid=true]')).toHaveCount(0)
  await page.getByLabel('Revenue before VAT / month').fill('4000')
  await expect(page.getByRole('main').getByRole('status')).toContainText('Net:')
  const firstDeclaration = page.getByRole('switch', { name: 'First-ever declaration of business income' })
  await expect(firstDeclaration).toBeChecked()
  await page.getByLabel('Years in business').fill('2')
  await expect(firstDeclaration).not.toBeChecked()
  await firstDeclaration.click()
  await expect(firstDeclaration).toBeChecked()
})

test('the special EFKA category is replaced after five years in business', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await adjust(page)
  const efka = page.getByRole('combobox', { name: 'EFKA Category' })
  await choose(page, 'EFKA Category', 'Special')
  await expect(efka).toContainText('Special')
  await page.getByLabel('Years in business').fill('6')
  await expect(efka).toContainText('1st')
  await page.getByLabel('Years in business').fill('4')
  await expect(efka).toContainText('1st')
})

test('an offer is compared across all work types, for the chosen period', async ({ page }) => {
  await page.goto('./en/compare')
  await page.getByLabel('Fee before VAT / month').fill('4000')
  const monthly = page.getByRole('region', { name: 'Net income / month' }).getByRole('listitem')
  await expect(monthly).toHaveCount(5)
  await expect(monthly.filter({ hasText: 'Self-Employed' })).toContainText('2.839')
  await page.getByRole('radio', { name: 'Annual' }).check()
  await expect(page.getByLabel('Fee before VAT / year')).toHaveValue('48000')
  const annual = page.getByRole('region', { name: 'Net income / year' }).getByRole('listitem')
  const selfEmployed = annual.filter({ hasText: 'Self-Employed' })
  await expect(selfEmployed).toContainText('34.071')
  await expect(selfEmployed.getByText('Effective rate')).toBeHidden()
  await selfEmployed.getByRole('button').click()
  await expect(selfEmployed.getByText('Effective rate')).toBeVisible()
})

test('typing replaces what a field starts with', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await adjust(page)
  for (const [label, x] of [
    ['Expenses / month', 44],
    ['Years in business', 16],
    ['Years in business', 60],
  ] as const) {
    const field = page.getByLabel(label)
    await field.click({ position: { x, y: 24 } })
    await page.keyboard.type('3')
    await expect(field).toHaveValue('3')
    await field.blur()
  }
})

test('a look at the comparison loses nothing, and it starts from the same amount', async ({ page }) => {
  await page.goto('./en')
  const nav = page.getByRole('navigation')
  await choose(page, 'Work or business type', 'Self-Employed')
  await page.getByLabel('Revenue before VAT / month').fill('4000')
  await adjust(page)
  await page.getByLabel('Expenses / month').fill('500')

  await nav.getByRole('link', { name: 'Compare' }).click()
  const offer = page.getByLabel('Fee before VAT / month')
  await expect(offer).toHaveValue('4000')
  await nav.getByRole('link', { name: 'Calculator' }).click()
  await expect(page.getByRole('combobox', { name: 'Work or business type' })).toContainText('Self-Employed')
  await expect(page.getByLabel('Revenue before VAT / month')).toHaveValue('4000')
  await expect(page.getByRole('button', { name: 'Adjust the estimate' })).toContainText('Expenses 500')

  // It follows the calculator until an offer is typed there.
  await page.getByLabel('Revenue before VAT / month').fill('5000')
  await nav.getByRole('link', { name: 'Compare' }).click()
  await expect(offer).toHaveValue('5000')
  await offer.fill('6000')
  await nav.getByRole('link', { name: 'Calculator' }).click()
  await expect(page.getByLabel('Revenue before VAT / month')).toHaveValue('5000')
  await nav.getByRole('link', { name: 'Compare' }).click()
  await expect(offer).toHaveValue('6000')
})

test('a salary is compared as 14 payments a year', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2000')
  await page.getByRole('navigation').getByRole('link', { name: 'Compare' }).click()
  await expect(page.getByLabel('Fee before VAT / year')).toHaveValue('28000')
})

test('invoice work gives an answer at once, and says what it assumes', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Block Invoice')
  await page.getByLabel('Invoiced before VAT / month').fill('4000')
  const results = page.getByRole('region', { name: 'Results' })
  await expect(page.getByRole('main').getByRole('status')).toContainText('Net:')
  await expect(results.getByText('Assumes you are taxed as an employee under Article 12(2)(f)')).toBeVisible()
})

test('the parts of a company’s revenue add up to it', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Single-member IKE')
  await page.getByLabel('Revenue before VAT / month').fill('4000')
  const results = page.getByRole('region', { name: 'Results' })
  await results.getByRole('radio', { name: 'Annual' }).check()
  await expect(results.locator('dl').first().getByRole('definition')).toHaveText([
    '48.000 €',
    '30.590 €',
    '15.442 €',
    '1.968 €',
  ])
  await expect(results.locator('.answer-amount')).toHaveText('30.590 €')
})

test('a loss is not shown as a gain', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await page.getByLabel('Revenue before VAT / month').fill('100')
  const results = page.getByRole('region', { name: 'Results' })
  await expect(results.locator('.answer-amount')).toHaveText('-161 €')
  await expect(results.locator('.answer[data-loss]')).toBeVisible()
  await expect(results.locator('.split-bar')).toHaveCount(0)
})

test('the answer is on the first screen of a phone, for every work type', async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) > 500, 'Only phones are this narrow')
  for (const type of ['Employee', 'Self-Employed', 'Block Invoice', 'Single-member IKE', 'E.E.']) {
    await page.goto('./en')
    await choose(page, 'Work or business type', type)
    await page.locator('.control-main').fill('4000')
    await page.evaluate(() => {
      scrollTo({ top: 0 })
    })
    const { bottom, bar } = await page.evaluate(() => ({
      bottom: document.querySelector('.answer-amount')?.getBoundingClientRect().bottom ?? Infinity,
      bar: document.querySelector('.tabs')?.getBoundingClientRect().top ?? 0,
    }))
    expect(bottom, type).toBeLessThan(bar)
  }
})

test('the answer stays in view on a wide screen while the details change', async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) < 768, 'The answer is above the details')
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Single-member IKE')
  await page.getByLabel('Revenue before VAT / month').fill('4000')
  await adjust(page)
  await page.getByRole('switch').last().scrollIntoViewIfNeeded()
  await expect(page.locator('.answer-amount')).toBeInViewport({ ratio: 1 })
})

test('the limits of an offer follow its period', async ({ page }) => {
  await page.goto('./en/compare')
  await page.getByLabel('Fee before VAT / month').fill('20000000')
  await expect(page.getByLabel('Fee before VAT / month')).toHaveAccessibleDescription(/from 0 to 10\.000\.000/)
  await page.getByRole('radio', { name: 'Annual' }).check()
  const offer = page.getByLabel('Fee before VAT / year')
  await expect(offer).toHaveValue('20000000')
  await expect(offer).toHaveAccessibleDescription('')
  await expect(page.getByRole('main').getByRole('status')).toContainText('€')
})

test('changing the language keeps what was typed and moves to its address', async ({ page }) => {
  await page.goto('./')
  await page.getByLabel('Μεικτός μισθός / μήνα').fill('2000')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/pocketmath\/en$/)
  await expect(page).toHaveTitle(/Net Salary Calculator/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByLabel('Gross salary / month')).toHaveValue('2000')
  await page.getByRole('navigation').getByRole('link', { name: 'Compare' }).click()
  await expect(page).toHaveURL(/\/en\/compare$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Compare take-home pay from an offer')
})

test('a saved language opens at its address, and Greek can be chosen again', async ({ page }) => {
  await page.goto('./compare')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en\/compare$/)
  await page.goto('./')
  await expect(page).toHaveURL(/\/pocketmath\/en$/)
  await page.getByRole('link', { name: 'Ελληνικά' }).click()
  await expect(page).toHaveURL(/\/pocketmath\/$/)
  await page.goto('./compare')
  await expect(page).toHaveURL(/\/pocketmath\/compare$/)
})

test('a wrong address stays put when English is saved', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'English' }).click()
  await page.goto('./missing')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL(/\/pocketmath\/missing$/)
})

const PAGE_COLOUR = { light: 'rgb(238, 242, 248)', dark: 'rgb(11, 15, 23)' }

test('light and dark follow the device', async ({ page }) => {
  await page.goto('./en')
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme })
    await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOUR[colorScheme])
  }
})

test('a chosen appearance stays, in both languages, until it is automatic again', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('./en')
  await choose(page, 'Appearance', 'Dark')
  await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOUR.dark)
  await page.goto('./en/compare')
  await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOUR.dark)
  await page.getByRole('link', { name: 'Ελληνικά' }).click()
  await expect(page.getByRole('combobox', { name: 'Εμφάνιση' })).toContainText('Σκούρα')
  await choose(page, 'Εμφάνιση', 'Αυτόματη')
  await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOUR.light)
})
