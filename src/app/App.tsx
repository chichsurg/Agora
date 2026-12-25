import { useEffect, useRef, type ReactNode } from 'react'
import { Bell, BookOpen, ChartColumn, ChevronRight, CircleUserRound, Home as HomeIcon, Images, Landmark, Lightbulb, Link2, Map as MapIcon, Menu, MessageSquareMore, Newspaper, PenLine, ScrollText, Search, ShieldCheck } from 'lucide-react'
import { href, navigate, useRoute, type Route } from './router'
import { takeForward, watchLinks } from './motion'
import { useStore } from './store'
import { applyTheme } from './theme'
import { ThemeSegment, ThemeToggle } from '../ui/theme-switch'
import { Toaster } from '../ui/toast'
import { cx, NotFound, PageHeader } from '../ui/kit'
import { BrandLogo } from '../ui/brand'
import { Home } from '../features/Home'
import { DossierList, DossierPage } from '../features/Dossiers'
import { ConsultationList, ConsultationPage } from '../features/Consultations'
import { DebateList, DebatePage } from '../features/Debats'
import { ProposalForm, ProposalList, ProposalPage } from '../features/Propositions'
import { Resultats } from '../features/Resultats'
import { Profil } from '../features/Profil'
import { Admin } from '../features/Admin'
import { Regles } from '../features/Regles'
import { Recherche } from '../features/Recherche'
import { Bienvenue } from '../features/Bienvenue'
import { Actualite, ArticlePage } from '../features/Actualite'
import { Projet, PilierPage } from '../features/Projet'
import { Carte } from '../features/Carte'
import { Graphiques, Sources } from '../features/Sources'
import { Notifications, useAlerts } from '../features/Notifications'
import { Kit } from '../features/Kit'

type Tab = 'accueil' | 'actualite' | 'consultations' | 'debats' | 'plus'

// Ordre de REF-14 : Accueil, Actualité, Débats, Participer, Plus.
const TABS = [
  { id: 'accueil', label: 'Accueil', icon: HomeIcon, to: href('accueil') },
  { id: 'actualite', label: 'Actualité', icon: Newspaper, to: href('actualite') },
  { id: 'debats', label: 'Débats', icon: MessageSquareMore, to: href('debats') },
  { id: 'consultations', label: 'Participer', icon: Lightbulb, to: href('consultations') },
] as const

type Item = { label: string; hint: string; icon: typeof Search; to: string; also?: string[] }
const RAIL: Item[] = [
  { label: 'Accueil', hint: '', icon: HomeIcon, to: href('accueil') },
  { label: 'Actualité', hint: 'Articles et décryptages', icon: Newspaper, to: href('actualite'), also: ['article'] },
  { label: 'Dossiers', hint: 'Comprendre, comparer', icon: BookOpen, to: href('dossiers'), also: ['dossier'] },
  { label: 'Débats', hint: '', icon: MessageSquareMore, to: href('debats'), also: ['debat'] },
  { label: 'Participer', hint: '', icon: Lightbulb, to: href('consultations'), also: ['consultation', 'propositions', 'proposition', 'proposer'] },
  { label: 'Résultats', hint: 'Chiffres, méthode et limites', icon: ChartColumn, to: href('resultats') },
  { label: 'Carte', hint: 'Régions, départements, communes', icon: MapIcon, to: href('carte') },
  { label: 'Le projet', hint: 'La 6ème République et ses cinq piliers', icon: Landmark, to: href('projet'), also: ['pilier'] },
  { label: 'Sources', hint: 'Références et données publiques', icon: Link2, to: href('sources'), also: ['graphiques'] },
]
/** Écran « Plus » (mobile) : tout ce qui n'est pas dans la barre d'onglets. */
const MORE: { title: string; items: Item[] }[] = [
  { title: 'Comprendre', items: [RAIL[2], RAIL[7], RAIL[8]] },
  { title: 'Agir et suivre', items: [
    { label: 'Propositions citoyennes', hint: 'Lire, soutenir, proposer', icon: PenLine, to: href('propositions') }, RAIL[5], RAIL[6]] },
  { title: 'Votre espace', items: [
    { label: 'Rappels', hint: 'Consultations suivies et territoire', icon: Bell, to: href('notifications') },
    { label: 'Profil', hint: 'Préférences, enregistrés, vos données', icon: CircleUserRound, to: href('profil') },
    { label: 'Recherche', hint: 'Dossiers, articles, débats, propositions', icon: Search, to: href('recherche') }] },
  { title: 'Transparence', items: [
    { label: "Règles d'AGORA", hint: 'Comptage, modération, données', icon: ScrollText, to: href('regles') },
    { label: 'Kit réseaux sociaux', hint: 'Modèles éditables (démonstration)', icon: Images, to: href('kit') },
    { label: 'Administration', hint: 'Modération et journal (démonstration)', icon: ShieldCheck, to: href('admin') }] },
]

function tabOf(r: Route): Tab {
  switch (r.name) {
    case 'accueil': return 'accueil'
    case 'actualite': case 'article': case 'dossiers': case 'dossier': return 'actualite'
    case 'consultations': case 'consultation': case 'propositions': case 'proposition': case 'proposer': return 'consultations'
    case 'debats': case 'debat': return 'debats'
    default: return 'plus'
  }
}

function Plus() {
  return (
    <>
      <PageHeader title="Plus" intro="Tous les autres espaces d'AGORA." />
      <section aria-label="Affichage" className="flex flex-col gap-2.5"><h2 className="eyebrow text-ink3">Affichage</h2><ThemeSegment name="Mode d'affichage" /></section>
      {MORE.map((g) => (
        <section key={g.title} aria-label={g.title} className="flex flex-col gap-2.5">
          <h2 className="eyebrow text-ink3">{g.title}</h2>
          <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            {g.items.map((m) => (
              <li key={m.to}>
                <a href={m.to} className="flex min-h-16 items-center gap-3.5 px-4 py-3 hover:bg-surface2">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-accentink"><m.icon size={20} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-semibold text-ink">{m.label}</span><span className="block text-sm text-ink3">{m.hint}</span></span>
                  <ChevronRight size={18} className="text-ink3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function screen(r: Route): ReactNode {
  switch (r.name) {
    case 'accueil': return <Home />
    case 'dossiers': return <DossierList />
    case 'dossier': return <DossierPage id={r.id} />
    case 'consultations': return <ConsultationList />
    case 'consultation': return <ConsultationPage id={r.id} />
    case 'debats': return <DebateList />
    case 'debat': return <DebatePage id={r.id} />
    case 'propositions': return <ProposalList />
    case 'proposition': return <ProposalPage id={r.id} />
    case 'proposer': return <ProposalForm />
    case 'resultats': return <Resultats />
    case 'profil': return <Profil />
    case 'admin': return <Admin />
    case 'regles': return <Regles />
    case 'plus': return <Plus />
    case 'recherche': return <Recherche />
    case 'bienvenue': return <Bienvenue />
    case 'actualite': return <Actualite />
    case 'article': return <ArticlePage id={r.id} />
    case 'projet': return <Projet />
    case 'pilier': return <PilierPage id={r.id} />
    case 'carte': return <Carte />
    case 'sources': return <Sources />
    case 'graphiques': return <Graphiques />
    case 'notifications': return <Notifications />
    case 'kit': return <Kit />
    default: return <NotFound />
  }
}

/** Largeur utile selon l'écran : tableau de bord large à l'accueil, colonne de lecture ailleurs. */
function widthOf(r: Route): string {
  if (r.name === 'accueil') return 'max-w-[92rem]'
  if (['consultation', 'proposer', 'bienvenue', 'regles', 'recherche', 'plus', 'notifications', 'admin', 'profil', 'proposition', 'debat', 'article'].includes(r.name)) return 'max-w-3xl'
  return 'max-w-6xl'
}

const Count = ({ n }: { n: number }) => <span className="num ml-auto grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-xs font-bold text-white">{n}<span className="sr-only"> non lus</span></span>

export function App() {
  const route = useRoute()
  const { theme, prefs } = useStore()
  const unread = useAlerts().unread.length
  const key = 'id' in route ? `${route.name}-${route.id}` : route.name
  const tab = tabOf(route)
  const home = route.name === 'accueil'
  const focus = route.name === 'bienvenue' // questionnaire : navigation masquée, « Quitter » reste visible
  const bare = home || route.name === 'bienvenue' // écrans qui portent eux-mêmes le logo
  const first = useRef(true)

  useEffect(() => applyTheme(theme), [theme])

  // Première visite : le questionnaire de bienvenue est proposé une fois, depuis l'accueil seulement.
  // Il se quitte en un geste et n'interrompt jamais un lien direct vers une autre page.
  useEffect(() => {
    if (prefs.status === 'jamais-vu' && route.name === 'accueil') navigate(href('bienvenue'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Nouvel écran : haut de page. « Retour » : la lecture reprend où elle en était.
  // Dans les deux cas, le focus va au titre (lecteurs d'écran, clavier).
  const scrolls = useRef(new Map<string, number>())
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const stop = watchLinks()
    const slash = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || (e.target as Element).closest('input, textarea, select')) return
      e.preventDefault()
      navigate(href('recherche'))
    }
    document.addEventListener('keydown', slash)
    return () => { stop(); document.removeEventListener('keydown', slash) }
  }, [])
  useEffect(() => {
    const forward = takeForward()
    if (first.current) first.current = false
    else {
      window.scrollTo(0, forward ? 0 : scrolls.current.get(key) ?? 0)
      document.getElementById(key === 'recherche' ? 'q' : 'page-title')?.focus({ preventScroll: true })
    }
    const save = () => scrolls.current.set(key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])

  const isActive = (m: Item) => '#' + route.name === m.to || !!m.also?.includes(route.name)
  const railLink = (active: boolean) =>
    cx('press relative flex min-h-11 items-center gap-3.5 rounded-xl px-3.5 text-[0.95rem]', active ? 'bg-pill/50 font-bold text-accentink shadow-card' : 'font-medium text-ink2 hover:bg-surface/70')

  return (
    <div className={cx('min-h-full', !focus && 'lg:pl-60')}>
      <a href="#contenu" onClick={(e) => { e.preventDefault(); document.getElementById('page-title')?.focus() }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">
        Aller au contenu
      </a>

      {/* Rail latéral (grand écran), composition de REF-14 */}
      {!focus && <nav aria-label="Navigation principale" className="fixed inset-y-0 left-0 rail hidden w-60 flex-col gap-1 overflow-y-auto border-r border-line px-4 pt-7 pb-5 lg:flex">
        <a href={href('accueil')} className="mb-7 self-center rounded-xl p-1" aria-label="AGORA, accueil">
          <BrandLogo variant="stacked" />
        </a>
        {RAIL.map((t) => {
          const active = isActive(t)
          return (
            <a key={t.to} href={t.to} aria-current={active ? 'page' : undefined} className={railLink(active)}>
              {active && <span aria-hidden="true" className="rail-mark" />}
              <t.icon size={20} strokeWidth={1.9} fill={active && t.label === 'Accueil' ? 'currentColor' : 'none'} aria-hidden="true" />
              {t.label}
            </a>
          )
        })}
        <div className="mt-auto flex flex-col gap-1 pt-5">
          <a href={href('notifications')} aria-current={route.name === 'notifications' ? 'page' : undefined} className={railLink(route.name === 'notifications')}>
            <Bell size={20} strokeWidth={1.9} aria-hidden="true" /> Rappels {unread > 0 && <Count n={unread} />}
          </a>
          <a href={href('profil')} aria-current={route.name === 'profil' ? 'page' : undefined} className={railLink(route.name === 'profil')}><CircleUserRound size={20} strokeWidth={1.9} aria-hidden="true" /> Profil</a>
          <div className="mt-2"><ThemeSegment name="Affichage" compact /></div>
          <p className="mt-2 px-3 text-xs leading-relaxed text-ink3">Prototype : votes et participants fictifs. <a className="font-semibold text-accentink underline" href={href('plus')}>Tous les espaces</a></p>
        </div>
      </nav>}

      {/* En-tête (mobile). À l'accueil, le hero porte lui-même le logo, comme sur REF-14. */}
      {!bare && (
        <header className="topbar gutter sticky z-30 flex h-14 items-center justify-between border-b border-line bg-bg/90 backdrop-blur lg:hidden" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
          <a href={href('accueil')} className="flex min-h-11 items-center" aria-label="AGORA, accueil">
            <BrandLogo variant="row" />
          </a>
          <div className="flex items-center">
            <a href={href('regles')} aria-label="Prototype de démonstration : lire les règles" className="grid min-h-11 place-items-center px-1"><span className="rounded-full bg-sand/40 px-2 py-0.5 text-xs font-semibold text-ink">Démo</span></a>
            <a href={href('recherche')} aria-label="Rechercher" className="grid size-11 place-items-center rounded-full text-ink2 hover:bg-surface2">
              <Search size={22} aria-hidden="true" />
            </a>
            <ThemeToggle className="text-ink2 hover:bg-surface2" />
            <a href={href('notifications')} aria-label={unread ? `Rappels, ${unread} non lus` : 'Rappels'} className="relative grid size-11 place-items-center rounded-full text-ink2 hover:bg-surface2">
              <Bell size={22} aria-hidden="true" />
              {unread > 0 && <span aria-hidden="true" className="absolute top-2 right-2 size-2.5 rounded-full border-2 border-bg bg-accent" />}
            </a>
          </div>
        </header>
      )}

      <main id="contenu" className={cx('mx-auto lg:pb-16', focus ? 'pb-0' : 'pb-28', home ? 'lg:px-6' : 'gutter', widthOf(route))}>
        <div key={key} className={cx('page flex flex-col gap-7', home ? 'lg:py-6' : 'py-4 lg:py-8')}>{screen(route)}</div>
      </main>

      {/* Barre d'onglets (mobile) */}
      {!focus && <nav aria-label="Navigation principale" className="tabbar gutter fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur lg:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {[...TABS, { id: 'plus', label: 'Plus', icon: Menu, to: href('plus') } as const].map((t) => {
            const active = tab === t.id
            return (
              <li key={t.id}>
                <a href={t.to} aria-current={active ? 'page' : undefined}
                  className={cx('press relative flex min-h-[3.75rem] flex-col items-center justify-center gap-1 text-[0.72rem]', active ? 'font-bold text-accentink' : 'font-medium text-ink3')}>
                  {active && <span aria-hidden="true" className="tab-mark" />}
                  <t.icon size={23} strokeWidth={1.9} fill={active && t.id === 'accueil' ? 'currentColor' : 'none'} aria-hidden="true" />
                  {t.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>}
      <Toaster />
    </div>
  )
}
