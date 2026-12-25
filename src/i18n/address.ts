export const LANGUAGES = ['el', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

/** The same page in each language: `/compare` in Greek and `/en/compare` in English. */
export function localizedPath(path: string, language: Language) {
  const greek = path === '/en' ? '/' : path.replace(/^\/en\//, '/')
  if (language === 'el') {
    return greek
  }
  return greek === '/' ? '/en' : `/en${greek}`
}
