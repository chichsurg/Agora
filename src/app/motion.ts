import { flushSync } from 'react-dom'

// Transitions d'écran. L'API View Transitions anime le passage d'un état à l'autre ;
// sans elle, ou si la personne réduit les animations, le changement est immédiat.

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const canAnimate = () => typeof document.startViewTransition === 'function' && !calm() && document.visibilityState === 'visible'

/** Image de la carte touchée : elle s'agrandit jusqu'au bandeau de la page ouverte. */
let media: HTMLElement | null = null
/** true après un clic sur un lien ou navigate() ; false après « Retour » : la lecture reprend où elle en était. */
let forward = false

export const markForward = () => { forward = true }
export function takeForward(): boolean { const f = forward; forward = false; return f }

export function watchLinks(): () => void {
  const on = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
    if (!a) return
    forward = true
    const img = a.querySelector<HTMLElement>('main img')
    media = img && img.getBoundingClientRect().width > 0 ? img : null
  }
  document.addEventListener('click', on, true)
  return () => document.removeEventListener('click', on, true)
}

export function withPageTransition(update: () => void) {
  const from = media
  media = null
  if (!canAnimate()) return update()
  if (from) from.style.viewTransitionName = 'media'
  let to: HTMLElement | null = null
  const t = document.startViewTransition(() => {
    flushSync(update)
    if (from) from.style.viewTransitionName = ''
    to = from ? document.querySelector<HTMLElement>('main [data-media], main .banner-img') : null
    if (to) to.style.viewTransitionName = 'media'
  })
  t.finished.finally(() => { if (to) to.style.viewTransitionName = '' })
  t.ready.catch(() => { /* transition interrompue par une autre navigation */ })
}

/** Changement de thème : le nouveau fond s'ouvre en cercle depuis le bouton touché. */
export function withThemeTransition(origin: { x: number; y: number }, update: () => void) {
  if (!canAnimate()) return update()
  const root = document.documentElement
  root.classList.add('vt-theme')
  const t = document.startViewTransition(() => flushSync(update))
  t.ready.then(() => {
    const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y))
    root.animate({ clipPath: [`circle(0 at ${origin.x}px ${origin.y}px)`, `circle(${r}px at ${origin.x}px ${origin.y}px)`] }, { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' })
  }).catch(() => { /* idem */ })
  t.finished.finally(() => root.classList.remove('vt-theme'))
}
