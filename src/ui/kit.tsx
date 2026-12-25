import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { ArrowLeft, Bookmark, BookmarkCheck, FlaskConical } from 'lucide-react'
import { CHOICES, percentages, total } from '../domain/tally'
import type { Choice, Tally } from '../domain/types'
import { href } from '../app/router'
import { actions, useStore } from '../app/store'
import type { ImageId } from '../domain/types'
import { EditorialImage } from './brand'
import { toast } from './toast'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

const fmtDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const fmtNum = new Intl.NumberFormat('fr-FR')
export const date = (iso: string) => fmtDate.format(new Date(iso))
export const num = (n: number) => fmtNum.format(n)
export function ago(iso: string): string {
  // Écart en jours de calendrier, dans le fuseau de la personne.
  const day = (x: Date) => Math.round(new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime() / 86_400_000)
  const d = day(new Date()) - day(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso + 'T12:00') : new Date(iso))
  if (d <= 0) return "aujourd'hui"
  return d === 1 ? 'hier' : `il y a ${d} jours`
}

const btnBase =
  'press inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-semibold disabled:cursor-not-allowed disabled:opacity-50'
const btnTone = {
  primary: 'bg-accent text-white hover:bg-[#5237d6]',
  secondary: 'border border-line bg-surface text-ink hover:bg-surface2',
  ghost: 'text-accentink hover:bg-soft',
  danger: 'border border-alert text-alert hover:bg-alertsoft',
}
type Tone = keyof typeof btnTone

export function Button({ tone = 'primary', className, ...p }: ComponentProps<'button'> & { tone?: Tone }) {
  return <button type="button" {...p} className={cx(btnBase, btnTone[tone], className)} />
}
export function LinkButton({ tone = 'primary', className, ...p }: ComponentProps<'a'> & { tone?: Tone }) {
  return <a {...p} className={cx(btnBase, btnTone[tone], className)} />
}

export function Card({ className, as: Tag = 'div', ...p }: ComponentProps<'div'> & { as?: 'div' | 'article' | 'section' | 'li' }) {
  return <Tag {...(p as object)} className={cx('rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5', className)} />
}

export function Badge({ children, tone = 'soft' }: { children: ReactNode; tone?: 'soft' | 'outline' | 'night' | 'sand' }) {
  const tones = {
    soft: 'bg-soft text-accentink',
    outline: 'border border-line text-ink2',
    night: 'bg-night text-white',
    sand: 'bg-sand/40 text-ink',
  }
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold', tones[tone])}>{children}</span>
}

/** Étiquette obligatoire sur toute donnée fictive. */
export function DemoTag({ label = 'Données fictives' }: { label?: string }) {
  return (
    <Badge tone="sand">
      <FlaskConical size={12} aria-hidden="true" />
      {label}
    </Badge>
  )
}

export function Notice({ title, children, tone = 'info' }: { title?: string; children: ReactNode; tone?: 'info' | 'alert' }) {
  return (
    <div className={cx('rounded-xl px-4 py-3 text-sm', tone === 'alert' ? 'bg-alertsoft text-alert' : 'bg-surface2 text-ink2')} role="note">
      {title && <p className="font-semibold text-ink">{title}</p>}
      <div className={cx(title && 'mt-0.5')}>{children}</div>
    </div>
  )
}

export function PageHeader({ eyebrow, title, intro, back, children, compact }: { eyebrow?: string; title: string; intro?: ReactNode; back?: { href: string; label: string }; children?: ReactNode; compact?: boolean }) {
  return (
    <header className="flex flex-col gap-2 pt-2">
      {back && (
        <a href={back.href} className="-ml-1 inline-flex min-h-11 items-center gap-1 self-start rounded-lg px-1 text-sm font-semibold text-accentink">
          <ArrowLeft size={16} aria-hidden="true" />
          {back.label}
        </a>
      )}
      {eyebrow && <p className="eyebrow text-accentink">{eyebrow}</p>}
      <h1 id="page-title" tabIndex={-1} className={cx('font-serif font-medium text-ink outline-none', compact ? 'text-[1.3rem] leading-snug sm:text-2xl' : 'text-[1.9rem] leading-[1.12] sm:text-4xl')}>
        {title}
      </h1>
      {intro && <p className="max-w-[62ch] text-ink2">{intro}</p>}
      {children}
    </header>
  )
}

export function Section({ title, action, children, id }: { title: string; action?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3">
        <h2 id={id} className="text-lg font-bold text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export const CHOICE_LABEL: Record<Choice, string> = { pour: 'Pour', contre: 'Contre', blanc: 'Blanc' }
/**
 * Habillage des trois choix. Même construction pour chacun : aucune forme, taille ou graisse
 * ne distingue une position d'une autre. Le gris BLANC, trop clair seul, porte un liseré.
 */
export const CHOICE_TONE: Record<Choice, { soft: string; ink: string; solid: string; border: string; fill: string }> = {
  pour: { soft: 'bg-poursoft', ink: 'text-pourink', solid: 'bg-pour text-onpour', border: 'border-pour', fill: 'bg-pour' },
  contre: { soft: 'bg-contresoft', ink: 'text-contreink', solid: 'bg-contre text-oncontre', border: 'border-contre', fill: 'bg-contre' },
  blanc: { soft: 'bg-blancsoft', ink: 'text-blancink', solid: 'bg-blanc text-onblanc ring-1 ring-inset ring-blancedge', border: 'border-blancedge', fill: 'bg-blanc ring-1 ring-inset ring-blancedge' },
}

/** Répartition POUR / CONTRE / BLANC, lisible sans la couleur (libellé, pourcentage et nombre). */
export function VoteBars({ tally, compact }: { tally: Tally; compact?: boolean }) {
  const pct = percentages(tally)
  const n = total(tally)
  if (n === 0) return <p className="text-sm text-ink3">Aucune participation enregistrée.</p>
  return (
    <dl className={cx('flex flex-col', compact ? 'gap-1.5' : 'gap-3')}>
      {CHOICES.map((c) => (
        <div key={c} className="grid grid-cols-[4.2rem_1fr_auto] items-center gap-2 text-sm">
          <dt className="font-semibold text-ink">{CHOICE_LABEL[c]}</dt>
          <div className="h-2.5 overflow-hidden rounded-full bg-surface2" aria-hidden="true">
            <div className={cx('grow-x h-full rounded-full', CHOICE_TONE[c].fill)} style={{ width: `${pct[c]}%` }} />
          </div>
          <dd className="num text-right text-ink2">
            <span className="font-semibold text-ink">{pct[c]} %</span>
            {!compact && <span className="ml-2 text-ink3">{num(tally[c])}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-sm text-ink3">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="text-sm font-medium text-alert">{error}</p>}
    </div>
  )
}

export const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink3 focus:border-lav focus:outline-none focus:ring-2 focus:ring-lav/50'

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink3">{children}</p>
}

export function NotFound({ what = 'Cette page' }: { what?: string }) {
  return (
    <>
      <PageHeader title="Page introuvable" intro={`${what} n'existe pas ou n'existe plus.`} />
      <LinkButton href={href('accueil')} className="self-start">Revenir à l'accueil</LinkButton>
    </>
  )
}

/** Pose data-in quand l'élément entre à l'écran : apparition des cartes, départ des graphiques. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const show = () => el.setAttribute('data-in', '')
    if (!('IntersectionObserver' in window)) return show()
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { show(); io.disconnect() } }, { rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

export function Reveal({ i = 0, as: Tag = 'div', className, children }: { i?: number; as?: 'div' | 'li' | 'section'; className?: string; children: ReactNode }) {
  const ref = useReveal<HTMLDivElement>()
  const T = Tag as 'div'
  return <T ref={ref} className={cx('reveal', className)} style={{ '--i': i } as React.CSSProperties}>{children}</T>
}

/** Ouverture illustrée des pages intérieures. L'image est décorative. */
export function Banner({ photo, position, ...p }: { photo: ImageId; position?: string } & Parameters<typeof PageHeader>[0]) {
  return (
    <div className="banner px-5 pb-7 sm:px-8 sm:pb-9">
      <EditorialImage photo={photo} eager position={position} className="banner-img" />
      <div className="md:max-w-[56%]"><PageHeader {...p} /></div>
    </div>
  )
}

export function SaveButton({ id, label }: { id: string; label: string }) {
  const { saved } = useStore()
  const on = saved.includes(id)
  const Icon = on ? BookmarkCheck : Bookmark
  return (
    <Button tone="secondary" aria-pressed={on} onClick={() => { actions.toggleSaved(id); toast(on ? 'Retiré de vos enregistrés' : 'Enregistré', on ? undefined : { label: 'Voir', to: href('profil') }) }} aria-label={on ? `Retirer des enregistrés : ${label}` : `Enregistrer : ${label}`}>
      <Icon key={String(on)} size={17} className={on ? 'pop' : ''} aria-hidden="true" /> {on ? 'Enregistré' : 'Enregistrer'}
    </Button>
  )
}

export function DraftBadge() {
  return <Badge tone="sand">Brouillon IA, à relire</Badge>
}

/** Nombre qui se compte à son apparition. Les lecteurs d'écran reçoivent directement la valeur finale. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const el = ref.current
    if (!el || value < 5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(value)
    let raf = 0
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 800)
        setShown(Math.round(value * (1 - (1 - k) ** 3)))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <span ref={ref}><span aria-hidden="true">{num(shown)}</span><span className="sr-only">{num(value)}</span></span>
}

/** Un bulletin entre dans l'arche. Même animation, même couleur, quel que soit le vote. */
export function VoteSeal() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className="seal size-24 shrink-0">
      <path className="seal-arch" pathLength={1} d="M16 88V48a32 32 0 0 1 64 0v40" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <g className="seal-ballot"><rect x="34" y="36" width="28" height="36" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="3" /><path d="M41 47h14M41 54h14M41 61h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></g>
    </svg>
  )
}
