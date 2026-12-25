import { ArrowRight, Bell, BookOpen, Lightbulb, Menu, MessageSquare, MessageSquareMore, Newspaper, PieChart, Search } from 'lucide-react'
import { href } from '../app/router'
import { allArguments, allProposals, useStore } from '../app/store'
import { consultations, debates, dossiers } from '../data/demo'
import type { PhotoId } from '../data/media'
import { articles } from '../data/articles'
import { VISION } from '../data/projet'
import { statusLabel } from '../domain/proposals'
import { daysLeft, phase, total, withVote } from '../domain/tally'
import { asset, BrandLogo, EditorialImage, Logo6R } from '../ui/brand'
import { ago, CountUp, DemoTag, LinkButton, num, Reveal, Section } from '../ui/kit'
import { recommend, themeLabel } from '../domain/preferences'
import { ThemeToggle } from '../ui/theme-switch'
import { ForYou } from './Consultations'
import { useAlerts } from './Notifications'
import { PillarCards } from './Projet'

// Composition de REF-14 : scène architecturale, titre éditorial, consultation en cours,
// accès rapides, sujets illustrés et fil latéral. Les contenus viennent des données réelles
// du prototype : aucun sujet, compteur ou actualité n'est ajouté pour ressembler à la maquette.

const DAY = 86_400_000

const QUICK = [
  { label: "S'informer", hint: 'Actualité et analyses', icon: Newspaper, to: href('actualite') },
  { label: 'Débattre', hint: 'Arguments pour et contre', icon: MessageSquareMore, to: href('debats') },
  { label: 'Participer', hint: 'Votes et idées', icon: Lightbulb, to: href('consultations') },
  { label: 'Comprendre', hint: 'Le projet et ses règles', icon: BookOpen, to: href('projet') },
]

const more = (to: string, label = 'Voir tout') => (
  <a href={to} className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-accentink">
    {label} <ArrowRight size={15} aria-hidden="true" />
  </a>
)

export function Home() {
  const s = useStore()
  const unread = useAlerts().unread.length
  const now = new Date()
  const open = consultations.filter((c) => phase(c, now) === 'ouverte')
  // Mise en avant : d'abord une consultation liée aux thèmes cochés, sinon la première ouverte.
  const pick = recommend(consultations, s.prefs, now).forYou[0]
  const featured = pick?.consultation ?? open[0]
  const args = allArguments(s)
  const proposals = allProposals(s)
  const participations = consultations.reduce((n, c) => n + total(withVote(c.seed, s.votes[c.id]?.choice)), 0)

  const subjects: { key: string; kind: string; title: string; meta: string; count?: number; photo: PhotoId; to: string }[] = [
    ...['participation-citoyenne', 'mix-electrique', 'acces-aux-soins'].map((id) => {
      const d = dossiers.find((x) => x.id === id)!
      return { key: d.id, kind: d.theme, title: d.title, meta: `${d.facts.length} faits sourcés`, photo: d.photo, to: href('dossier', d.id) }
    }),
    ...debates.slice(0, 1).map((d) => {
      const n = args.filter((a) => a.debateId === d.id).length
      return { key: d.id, kind: 'Débat', title: d.title, meta: `${n} arguments`, count: n, photo: 'parvis' as PhotoId, to: href('debat', d.id) }
    }),
  ]

  const feed = articles.slice(0, 4)

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-x-7">
      <div className="contents lg:flex lg:min-w-0 lg:flex-col">
        {/* Scène d'ouverture */}
        <section aria-labelledby="page-title" className="hero relative isolate order-1 flex min-h-[43rem] flex-col overflow-hidden text-white lg:-mr-[24.25rem] lg:min-h-[35rem] lg:rounded-t-[1.75rem]">
          <img src={asset('photos/hero-dome.jpg')} fetchPriority="high"  alt="" className="hero-photo absolute -z-20 max-w-none object-cover" />
          <div className="hero-veil absolute inset-0 -z-10" />
          {/* Arches tracées à l'ouverture : langage graphique des planches */}
          <svg viewBox="0 0 400 400" aria-hidden="true" className="hero-arches" fill="none" stroke="currentColor" strokeWidth="1.2">
            {[190, 150, 110].map((r, i) => <path key={r} pathLength={1} style={{ '--i': i } as React.CSSProperties} d={`M${200 - r} 400V200a${r} ${r} 0 0 1 ${2 * r} 0v200`} />)}
          </svg>

          {/* Barre haute mobile : menu, logo, recherche */}
          <div className="gutter grid grid-cols-[1fr_auto_1fr] items-start pt-3 lg:hidden" style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 0.75rem)' }}>
            <a href={href('plus')} aria-label="Tous les espaces" className="grid size-11 place-items-center rounded-full text-night"><Menu size={26} aria-hidden="true" /></a>
            <a href={href('accueil')} aria-label="AGORA, accueil" className="justify-self-center"><BrandLogo variant="stacked" tone="navy" /></a>
            <div className="flex justify-self-end"><ThemeToggle className="text-night" /><a href={href('notifications')} aria-label={unread ? `Rappels, ${unread} non lus` : 'Rappels'} className="relative grid size-11 place-items-center rounded-full text-night"><Bell size={24} aria-hidden="true" />{unread > 0 && <span aria-hidden="true" className="absolute top-2 right-2 size-2.5 rounded-full bg-accent" />}</a></div>
          </div>

          {/* Recherche (grand écran) */}
          <a href={href('recherche')} className="search-pill mt-6 ml-[26%] hidden h-12 w-[26rem] max-w-[46%] items-center justify-between rounded-full px-5 text-sm lg:flex">
            Rechercher un sujet, une idée, une source… <Search size={18} aria-hidden="true" />
          </a>

          <div className="gutter mt-auto flex flex-col gap-4 pb-14 lg:mt-5 lg:gap-3.5 lg:px-12 lg:pr-[25.5rem] lg:pb-34">
            <div className="flex items-start justify-between gap-8">
              <div className="flex flex-col gap-3">
                <p className="eyebrow text-white/85">La place publique, réinventée.</p>
                <h1 id="page-title" tabIndex={-1} className="font-serif text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.015em] outline-none lg:text-[3.5rem]">
                  {['Des citoyens.', 'Des idées.', 'Une République', 'à construire.'].map((l, i) => <span key={l} className="line"><span style={{ '--i': i } as React.CSSProperties}>{l}{' '}</span></span>)}
                </h1>
                <p className="hero-in text-lg text-white/90">Informez-vous. Débattez. Participez.</p>
              </div>
              <p className="mt-6 hidden max-w-[13rem] shrink-0 text-lg leading-snug font-medium text-night 2xl:block">
                « Une démocratie plus ouverte est une société plus forte. »
              </p>
            </div>
            <div className="hero-in flex flex-col gap-3 sm:flex-row">
              <LinkButton href={href('debats')} className="h-13 rounded-full! px-8">Explorer les débats</LinkButton>
              <LinkButton href={href('projet')} className="h-13 rounded-full! border border-white/70 bg-transparent px-8 text-white hover:bg-white/10">Découvrir le projet</LinkButton>
            </div>
            <a href={href('regles')} className="self-start rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">Prototype · données fictives</a>
          </div>
          <span aria-hidden="true" className="hero-curve absolute inset-x-0 -bottom-px h-9 lg:hidden" />
        </section>

        <div className="gutter relative z-10 order-2 flex flex-col gap-8 pt-3 lg:-mt-24 lg:px-7 lg:pt-0">
          <nav aria-label="Accès rapide">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {QUICK.map((q) => (
                <li key={q.label}>
                  <a href={q.to} className="lift flex h-full flex-col gap-2 rounded-2xl border border-line bg-surface p-4 shadow-card lg:flex-row lg:items-center lg:gap-2.5 lg:px-3 lg:py-5">
                    <q.icon size={31} strokeWidth={1.5} className="shrink-0 text-ink" aria-hidden="true" />
                    <span className="min-w-0"><span className="block font-bold text-ink">{q.label}</span><span className="block text-[0.84rem] leading-snug text-ink3">{q.hint}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Section id="h-sujets" title="Sujets à la une" action={more(href('dossiers'))}>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
              {subjects.map((x, i) => (
                <Reveal as="li" i={i} key={x.key}>
                  <a href={x.to} className="lift flex h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-card sm:flex-col">
                    <span className="block w-28 shrink-0 overflow-hidden sm:h-32 sm:w-full"><EditorialImage photo={x.photo} className="size-full" /></span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
                      <span className="eyebrow text-accentink">{x.kind}</span>
                      <span className="font-bold leading-snug text-ink">{x.title}</span>
                      <span className="num mt-auto flex items-center gap-1.5 pt-1 text-sm text-ink3">
                        {x.count !== undefined && <MessageSquare size={14} aria-hidden="true" />}
                        {x.meta}
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </Section>
        </div>

        <div className="gutter order-4 flex flex-col gap-10 pt-9 lg:px-7">
          <ForYou columns="sm:grid-cols-2" />
        </div>
      </div>

      {/* Colonne latérale : consultation en cours et fil d'activité */}
      <aside className="gutter relative z-10 order-3 flex flex-col gap-7 pt-8 lg:px-0 lg:pt-14 lg:pr-7">
        {featured && (
          <section aria-labelledby="h-consult" className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 shadow-card">
            <h2 id="h-consult" className="text-lg font-bold text-ink">Consultation en cours</h2>
            <div className="relative overflow-hidden rounded-2xl">
              <EditorialImage photo="urne" className="h-36 w-full" />
              <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white px-2 py-0.5 text-[0.68rem] font-bold tracking-wider text-[#0f1b3d] uppercase">{themeLabel(featured.themes[0])}</span>
            </div>
            <p className="text-[1.15rem] leading-snug font-bold text-ink">{featured.question}</p>
            {pick && <p className="-mt-2 text-sm font-medium text-accentink">Parce que vous suivez : {pick.reasons.map(themeLabel).join(', ')}</p>}
            <div className="flex flex-col gap-1.5">
              <p className="num flex justify-between text-sm text-ink2">
                <span>Fin dans {daysLeft(featured.closesAt, now)} jours</span>
                <span>Jour {elapsed(featured.opensAt, now)} sur {duration(featured.opensAt, featured.closesAt)}</span>
              </p>
              <div className="h-1.5 overflow-hidden rounded-full bg-surface2" aria-hidden="true">
                <div className="h-full rounded-full bg-accent" style={{ width: `${Math.round((elapsed(featured.opensAt, now) / duration(featured.opensAt, featured.closesAt)) * 100)}%` }} />
              </div>
            </div>
            <p className="num flex flex-wrap items-center gap-2 text-sm text-ink3">
              {num(total(withVote(featured.seed, s.votes[featured.id]?.choice)))} participations <DemoTag label="Votes fictifs" />
            </p>
            <LinkButton href={href('consultation', featured.id)} className="rounded-full!">
              {s.votes[featured.id] ? 'Voir ma participation' : 'Participer à la consultation'}
            </LinkButton>
          </section>
        )}

        <Section id="h-fil" title="Fil d'actualités" action={more(href('actualite'))}>
          <ul className="flex flex-col divide-y divide-line">
            {feed.map((f) => (
              <li key={f.id}>
                <a href={href('article', f.id)} className="flex items-center gap-3.5 rounded-xl py-3 hover:bg-surface2">
                  <EditorialImage photo={f.photo} className="size-[4.25rem] shrink-0 rounded-xl" />
                  <span className="min-w-0">
                    <span className="block leading-snug text-ink"><span className="text-ink3">{f.kind} — </span><span className="font-semibold">{f.title}</span></span>
                    <span className="num block text-sm text-ink3">{ago(f.publishedAt)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="h-props" title="Propositions citoyennes" action={more(href('propositions'))}>
          <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
            {proposals.slice(0, 3).map((p) => (
              <li key={p.id}>
                <a href={href('proposition', p.id)} className="flex flex-col gap-1 p-4 hover:bg-surface2">
                  <span className="font-semibold text-ink">{p.title}</span>
                  <span className="text-sm text-ink3">{statusLabel(p.status)} · {num(p.supports)} soutiens</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="h-chiffres" title="En chiffres" action={<DemoTag />}>
          <dl className="grid grid-cols-2 gap-3">
            {([
              [participations, 'participations aux consultations'],
              [open.length, 'consultations ouvertes'],
              [args.length, 'arguments publiés'],
              [proposals.length, 'propositions déposées'],
            ] as [number, string][]).map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-surface2 p-4">
                <dd className="num font-serif text-3xl font-medium text-ink"><CountUp value={v} /></dd>
                <dt className="mt-1 text-sm text-ink2">{l}</dt>
              </div>
            ))}
          </dl>
          <a href={href('resultats')} className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accentink">
            <PieChart size={16} aria-hidden="true" /> Voir les résultats et leur méthode
          </a>
        </Section>
      </aside>

      <section aria-labelledby="h-piliers" className="gutter order-5 mt-12 flex flex-col gap-6 border-y border-line bg-surface py-10 lg:col-span-2 lg:rounded-[1.75rem] lg:border lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-accentink">Le projet en cinq piliers</p>
            <h2 id="h-piliers" className="mt-2 font-serif text-[1.7rem] leading-snug font-medium text-ink lg:text-[2rem]">{VISION.principle}</h2>
          </div>
          <Logo6R full />
        </div>
        <PillarCards />
        <a href={href('projet')} className="inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-accentink">Ce qui est décidé, ce qui reste à arbitrer <ArrowRight size={16} aria-hidden="true" /></a>
      </section>
    </div>
  )
}

const duration = (opensAt: string, closesAt: string) => Math.max(1, Math.round((Date.parse(closesAt) - Date.parse(opensAt)) / DAY))
const elapsed = (opensAt: string, now: Date) => Math.max(1, Math.ceil((now.getTime() - Date.parse(opensAt)) / DAY))
