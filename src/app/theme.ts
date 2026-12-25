import type { Persisted } from '../data/storage'

export type Theme = Persisted['theme']
let owned = false

/** « system » laisse la main à l'appareil (ou à l'hôte de l'aperçu, qui peut poser data-theme lui-même). */
export function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme !== 'system') { root.setAttribute('data-theme', theme); owned = true } else if (owned) { root.removeAttribute('data-theme'); owned = false }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark() ? '#0a1230' : '#ffffff')
}

export function isDark(): boolean {
  const t = document.documentElement.getAttribute('data-theme')
  return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
}
