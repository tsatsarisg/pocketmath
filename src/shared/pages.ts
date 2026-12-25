import type { Metadata } from 'next'

import { type Language, LANGUAGES, localizedPath } from '@/i18n/address'

import { SITE_URL } from './site'

export const PAGE_PATHS = ['/', '/compare', '/privacy'] as const
type PagePath = (typeof PAGE_PATHS)[number]

const PAGES: Record<PagePath, Record<Language, { title: string; description: string }>> = {
  '/': {
    el: {
      title: 'PocketMath – Υπολογιστής Καθαρού Μισθού 2026',
      description:
        'Δωρεάν υπολογιστής καθαρού εισοδήματος για Ελλάδα 2026. Σύγκριση μισθωτού, ατομικής, μπλοκακίου, μονοπρόσωπης ΙΚΕ και Ε.Ε.',
    },
    en: {
      title: 'PocketMath – Net Salary Calculator Greece 2026',
      description:
        'Free take-home income calculator for Greece in 2026, for employees, the self-employed, block invoice workers, single-member IKE owners and E.E. partners.',
    },
  },
  '/compare': {
    el: {
      title: 'Σύγκριση Εισοδήματος 2026 | Ατομική, ΙΚΕ, Ε.Ε., Μισθωτός, Μπλοκάκι',
      description:
        'Σύγκρινε καθαρό εισόδημα για ατομική, μονοπρόσωπη ΙΚΕ, Ε.Ε., μισθωτό και μπλοκάκι με το ίδιο μεικτό μηνιαίο ποσό για το 2026.',
    },
    en: {
      title: 'Compare Take-Home Pay in Greece 2026 | PocketMath',
      description:
        'See what one offer leaves you in Greece in 2026 as an employee, self-employed, on block invoices, or through a single-member IKE or an E.E.',
    },
  },
  '/privacy': {
    el: {
      title: 'Πολιτική Απορρήτου – PocketMath',
      description:
        'Πολιτική απορρήτου του PocketMath. Πώς χειριζόμαστε τα δεδομένα σας στον υπολογιστή καθαρού μισθού.',
    },
    en: {
      title: 'Privacy Policy – PocketMath',
      description: 'How PocketMath, the Greek net salary calculator, handles your data.',
    },
  },
}

const IMAGE_TEXT = {
  el: 'PocketMath – Υπολογιστής καθαρού εισοδήματος για την Ελλάδα, 2026',
  en: 'PocketMath – Take-home income calculator for Greece, 2026',
}
const OPEN_GRAPH_LOCALES = { el: 'el_GR', en: 'en_GB' }

const isPage = (path: string): path is PagePath => path in PAGES

/** The title and description of an address in either language, unless there is no such page. */
export function pageText(path: string, language: Language) {
  const greek = localizedPath(path, 'el')
  return isPage(greek) ? PAGES[greek][language] : undefined
}

export const pageUrl = (path: PagePath, language: Language) => SITE_URL + localizedPath(path, language)

/** The tags search engines and link previews read. Next.js does not merge nested tags, so each page gets them all. */
export function pageMetadata(path: PagePath, language: Language): Metadata {
  const { title, description } = PAGES[path][language]
  const urls = { el: pageUrl(path, 'el'), en: pageUrl(path, 'en') }
  return {
    title,
    description,
    // Each version names the other, so search engines show people the one in their language.
    alternates: { canonical: urls[language], languages: { ...urls, 'x-default': urls.el } },
    openGraph: {
      type: 'website',
      siteName: 'PocketMath',
      locale: OPEN_GRAPH_LOCALES[language],
      alternateLocale: LANGUAGES.filter((other) => other !== language).map((other) => OPEN_GRAPH_LOCALES[other]),
      url: urls[language],
      title,
      description,
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: IMAGE_TEXT[language] }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
