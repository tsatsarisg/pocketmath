// The site follows the device until someone chooses a theme. The choice is kept in `data-theme` and in storage.

/** Runs before the first paint, so a saved theme never flashes. */
export const THEME_SCRIPT = `try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`

/** Safari tints its bars from these tags, so they follow a chosen theme too. */
export function matchBrowserBars() {
  const root = document.documentElement
  if (root.dataset['theme'] === undefined) {
    return
  }
  const { backgroundColor } = getComputedStyle(root)
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) {
    meta.content = backgroundColor
  }
}

export function switchTheme() {
  const root = document.documentElement
  const current = root.dataset['theme'] ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset['theme'] = next
  matchBrowserBars()
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage is blocked, so the choice lasts for this visit.
  }
}
