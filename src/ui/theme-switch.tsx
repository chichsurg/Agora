import { useSyncExternalStore, type MouseEvent } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'
import { withThemeTransition } from '../app/motion'
import { actions, useStore } from '../app/store'
import { applyTheme, isDark, type Theme } from '../app/theme'
import { cx } from './kit'

const subscribe = (cb: () => void) => {
  const mq = matchMedia('(prefers-color-scheme: dark)')
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  mq.addEventListener('change', cb)
  return () => { mo.disconnect(); mq.removeEventListener('change', cb) }
}
export const useDark = () => useSyncExternalStore(subscribe, isDark)

function change(theme: Theme, e: MouseEvent<HTMLElement>) {
  const b = e.currentTarget.getBoundingClientRect()
  withThemeTransition({ x: b.left + b.width / 2, y: b.top + b.height / 2 }, () => { actions.setTheme(theme); applyTheme(theme) })
}

/** Bouton d'en-tête : passe du clair au sombre en un geste. */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = useDark()
  return (
    <button type="button" onClick={(e) => change(dark ? 'light' : 'dark', e)} aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      className={cx('press grid size-11 place-items-center rounded-full', className)}>
      <span className="theme-icon grid" data-dark={dark || undefined} aria-hidden="true"><Sun size={22} /><Moon size={22} /></span>
    </button>
  )
}

const OPTIONS = [{ id: 'light', label: 'Clair', icon: Sun }, { id: 'dark', label: 'Sombre', icon: Moon }, { id: 'system', label: 'Auto', icon: Monitor }] as const

/** Réglage complet. « Auto » suit l'appareil. */
export function ThemeSegment({ name, compact }: { name: string; compact?: boolean }) {
  const { theme } = useStore()
  const i = OPTIONS.findIndex((o) => o.id === theme)
  return (
    <div role="radiogroup" aria-label={name} className="relative grid grid-cols-3 rounded-full bg-surface2 p-1">
      <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-pill shadow-card transition-transform duration-300 ease-out" style={{ transform: `translateX(${i * 100}%)` }} />
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={theme === o.id} onClick={(e) => change(o.id, e)}
          className={cx('relative inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full text-sm font-semibold', theme === o.id ? 'text-ink' : 'text-ink2')}>
          {!compact && <o.icon size={15} aria-hidden="true" />} {o.label}
        </button>
      ))}
    </div>
  )
}
