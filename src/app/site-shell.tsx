import './globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import type { Language } from '@/i18n/address'
import { LanguageProvider } from '@/i18n/language'
import { Footer } from '@/site/footer'
import { Header } from '@/site/header'
import { LiveControls } from '@/site/live-controls'
import { pageText } from '@/site/pages'
import { THEME_SCRIPT } from '@/site/theme'
import { BASE_PATH, SITE_URL } from '@/site/url'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: 'PocketMath' }],
  referrer: 'no-referrer',
  // Next.js does not add the base path to these. Without it, the tab shows the icon of the site at the domain root.
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE_PATH}/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
    ],
    apple: `${BASE_PATH}/apple-touch-icon.png`,
  },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  colorScheme: 'light dark',
  // The page colours from globals.css.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eef2f8' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f17' },
  ],
}

const isDevelopment = process.env.NODE_ENV === 'development'

// `pnpm build` replaces 'unsafe-inline' for scripts with the hashes of the scripts on each page.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''}`,
  // Only `style` attributes, such as the lens position. Next.js adds <style> tags while developing.
  `style-src 'self'${isDevelopment ? " 'unsafe-inline'" : ''}`,
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const describeSite = (language: Language) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PocketMath',
  description: pageText('/', language)?.description,
  url: `${SITE_URL}/`,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  inLanguage: ['el', 'en'],
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: 'Greece' } },
})

const structuredData = (language: Language) =>
  // Escaped as the Next.js guide asks, so no text can ever close the script tag.
  JSON.stringify(describeSite(language)).replaceAll('<', String.raw`\u003c`)

/** The document around every page. Greek and English each have a layout that uses it. */
export function SiteShell({
  language,
  firstScript,
  children,
}: {
  language: Language
  firstScript?: string
  children: ReactNode
}) {
  return (
    // The theme script adds an attribute before React starts.
    <html lang={language} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        {/* Without a nonce, this tells UI SDK to add its few styles without <style> tags, which the policy blocks. */}
        <meta property="csp-nonce" />
        {firstScript !== undefined && <script dangerouslySetInnerHTML={{ __html: firstScript }} />}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(language) }} />
      </head>
      <body>
        <LanguageProvider language={language}>
          <LiveControls>
            <Header />
            <main id="main-content" tabIndex={-1} className="shell flex-1 pt-8 pb-12 outline-none sm:pt-12 sm:pb-16">
              {children}
            </main>
            <Footer />
          </LiveControls>
        </LanguageProvider>
      </body>
    </html>
  )
}
