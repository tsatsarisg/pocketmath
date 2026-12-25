import type { MetadataRoute } from 'next'

import { LANGUAGES } from '@/i18n/address'
import { PAGE_PATHS, pageUrl } from '@/shared/pages'

// A static export needs this.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGUAGES.flatMap((language) => PAGE_PATHS.map((path) => ({ url: pageUrl(path, language) })))
}
