import { choose, expect, test } from './test'

test('an employee sees their net salary per paycheck and per year', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2000')
  const results = page.getByRole('region', { name: 'Results' })
  await expect(results.getByText('Net', { exact: true })).toBeVisible()
  await expect(results.getByText('1.484')).not.toHaveCount(0)
  await results.getByRole('radio', { name: 'Annual' }).check()
  await expect(results.getByText('28.000')).not.toHaveCount(0)
  await results.getByText('Tax breakdown').click()
  await expect(results.getByText('Employee SS contributions')).toBeVisible()
})

test('an amount can be typed the way the results show it', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2.000')
  await expect(page.getByRole('main').getByRole('status')).toHaveText('Net: 1.484 €')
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
  await page.getByLabel('Revenue / month').fill('5000')
  await choose(page, mode, 'Employee')
  await expect(page.getByLabel('Gross salary / month')).toHaveValue('2000')
  await choose(page, mode, 'Single-member IKE')
  await expect(page.getByLabel('Revenue / month')).toHaveValue('5000')
})

test('a mistake is explained next to its field', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Gross salary / month').fill('2000')
  const age = page.getByLabel('Age', { exact: true })
  await age.fill('15')
  await expect(age).toHaveAccessibleDescription('Enter a whole-number age from 16 to 120.')
  await expect(page.getByRole('main').getByRole('status')).toHaveText(
    'Correct the highlighted fields to see your result.',
  )
  await age.fill('35')
  await expect(page.getByRole('main').getByRole('status')).toContainText('Net:')
})

test('a mistake is still explained after a look at another work type', async ({ page }) => {
  await page.goto('./en')
  await page.getByLabel('Age', { exact: true }).fill('15')
  await choose(page, 'Work or business type', 'E.E.')
  await choose(page, 'Work or business type', 'Employee')
  const age = page.getByLabel('Age', { exact: true })
  await expect(age).toHaveValue('15')
  await expect(age).toHaveAccessibleDescription('Enter a whole-number age from 16 to 120.')
})

test('a field that is needed says so as soon as it appears', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  const minimum = page.getByLabel('Applicable minimum taxable income / year')
  await expect(minimum).toHaveCount(0)
  await page.getByLabel('Years in business').fill('4')
  await expect(minimum).toHaveAccessibleDescription('Enter a value.')
  await page.getByLabel('Years in business').fill('3')
  await expect(minimum).toHaveCount(0)
})

test('a new business starts without mistakes, and its first declaration follows its years', async ({ page }) => {
  await page.goto('./en')
  await choose(page, 'Work or business type', 'Self-Employed')
  await expect(page.locator('main [aria-invalid=true]')).toHaveCount(0)
  await page.getByLabel('Revenue / month').fill('4000')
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
  const efka = page.getByRole('combobox', { name: 'EFKA Category' })
  await choose(page, 'EFKA Category', 'Special')
  await expect(efka).toContainText('Special')
  await page.getByLabel('Years in business').fill('6')
  await expect(efka).toContainText('1st')
  await page.getByLabel('Years in business').fill('4')
  await expect(efka).toContainText('1st')
})

test('an offer is compared across business types', async ({ page }) => {
  await page.goto('./en')
  await page.getByRole('navigation').getByRole('link', { name: 'Compare' }).click()
  await expect(page).toHaveURL(/\/en\/compare$/)
  await page.getByLabel('Fee before VAT / month').fill('4000')
  const ranking = page.getByRole('region', { name: 'Annual net income' }).getByRole('listitem')
  await expect(ranking).toHaveCount(2)
  await page.getByText('Add scenarios').click()
  await page.getByLabel('Include employment').check()
  await expect(ranking).toHaveCount(3)
  await page.getByRole('radio', { name: 'Annual' }).check()
  await expect(page.getByLabel('Fee before VAT / year')).toHaveValue('48000')
})

test('the limits of an offer follow its period', async ({ page }) => {
  await page.goto('./en/compare')
  await page.getByLabel('Fee before VAT / month').fill('20000000')
  await expect(page.getByLabel('Fee before VAT / month')).toHaveAccessibleDescription(/from 0 to 10,000,000/)
  await page.getByRole('radio', { name: 'Annual' }).check()
  const offer = page.getByLabel('Fee before VAT / year')
  await expect(offer).toHaveValue('20000000')
  await expect(offer).toHaveAccessibleDescription('')
  await expect(page.getByRole('main').getByRole('status')).toContainText('€')
})

test('changing the language keeps what was typed and moves to its address', async ({ page }) => {
  await page.goto('./')
  await page.getByLabel('Μεικτός μισθός / μήνα').fill('2000')
  await page.getByRole('radio', { name: 'EN' }).check()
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
  await page.getByRole('radio', { name: 'EN' }).check()
  await expect(page).toHaveURL(/\/en\/compare$/)
  await page.goto('./')
  await expect(page).toHaveURL(/\/pocketmath\/en$/)
  await page.getByRole('radio', { name: 'ΕΛ' }).check()
  await expect(page).toHaveURL(/\/pocketmath\/$/)
  await page.goto('./compare')
  await expect(page).toHaveURL(/\/pocketmath\/compare$/)
})

test('a wrong address stays put when English is saved', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('radio', { name: 'EN' }).check()
  await page.goto('./missing')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL(/\/pocketmath\/missing$/)
})

test('a chosen theme is kept on the next page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('./en')
  await page.getByRole('button', { name: 'Switch between light and dark' }).click()
  await page.goto('./en/compare')
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(238, 242, 248)')
  await expect(page.locator('meta[name=theme-color]').first()).toHaveAttribute('content', 'rgb(238, 242, 248)')
})
