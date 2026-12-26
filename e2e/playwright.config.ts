import { defineConfig } from '@playwright/test'

import { BASE_PATH } from '../src/site/url'

const PORT = 4320
const SITE = `http://localhost:${PORT}${BASE_PATH}/`
const ci = process.env['CI'] !== undefined

/** WebKit is Safari's engine. These sizes cover the devices the site is designed for first. */
const apple = (width: number, height: number, touch = true) => ({
  browserName: 'webkit' as const,
  viewport: { width, height },
  hasTouch: touch,
  isMobile: touch,
})

export default defineConfig({
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? 'github' : 'list',
  use: { baseURL: SITE, trace: 'retain-on-failure' },
  // Tests run against the built site, so run `pnpm build` first.
  webServer: { command: 'pnpm preview', cwd: '..', env: { PORT: String(PORT) }, url: SITE, reuseExistingServer: !ci },
  projects: [
    { name: 'iPhone SE', use: apple(375, 667) },
    { name: 'iPhone', use: apple(402, 874) },
    { name: 'iPhone landscape', use: apple(874, 402) },
    { name: 'iPad', use: apple(834, 1194) },
    { name: 'iPad landscape', use: apple(1194, 834) },
    { name: 'MacBook', use: apple(1440, 900, false) },
    { name: 'Chrome', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
  ],
})
