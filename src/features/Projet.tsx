import { useState } from 'react'
import { ArrowRight, Check, Gavel, HeartHandshake, Landmark, Leaf, Scale, Zap } from 'lucide-react'
import { href } from '../app/router'
import { dossiers } from '../data/demo'
import { charter, comparison, decisions, lawPath, pillars, roadmap, VISION } from '../data/projet'
import { readLawVote, STATUS_LABEL, type DecisionStatus, type PillarId } from '../domain/projet'
import { percentages } from '../domain/tally'
import type { Choice, Tally } from '../domain/types'
import { EditorialImage, Logo6R, Motif } from '../ui/brand'
import { Timeline } from '../ui/charts'
import { Badge, Banner, CHOICE_LABEL, CHOICE_TONE, cx, Empty, LinkButton, NotFound, Notice, Reveal, Section } from '../ui/kit'

export const PILLAR_ICON: Record<PillarId, typeof Gavel> = { regalien: Gavel, fondations: HeartHandshake, infrastructures: Zap, democratie: Landmark, environnement: Leaf }

const TABS = [
  { id: 'vision', label: 'Vision et piliers' },
  { id: 'institutions', label: 'Institutions' },
  { id: 'decisions', label: 'Registre des décisions' },
  { id: 'calendrier', label: 'Calendrier et charte' },
] as const
type TabId = (typeof TABS)[number]['id']

export function PillarCards() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {pillars.map((p, i) => {
        const Icon = PILLAR_ICON[p.id]
        return (
          <Reveal as="li" key={p.id} i={i}>
            <a href={href('pilier', p.id)} className="lift flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card lg:flex-col lg:p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-t-full rounded-b-lg bg-linear-to-b from-accent to-lav text-white"><Icon size={21} aria-hidden="true" /></span>
              <span><span className="block font-serif text-[1.1rem] leading-tight font-semibold text-ink">{p.title}</span><span className="mt-1 block text-sm text-ink2">{p.summary}</span></span>
            </a>
          </Reveal>
        )
      })}
    </ul>
  )
}

const TONE: Record<DecisionStatus, string> = { validee: 'bg-accent text-white', hypothese: 'bg-soft text-accentink', ouverte: 'border border-ink3 text-ink2' }
const StatusTag = ({ s }: { s: DecisionStatus }) => <span className={cx('inline-flex items-center gap-1 self-start rounded-full px-2.5 py-0.5 text-xs font-bold', TONE[s])}>{s === 'validee' && <Check size={12} strokeWidth={3} aria-hidden="true" />}{STATUS_LABEL[s]}</span>

const OUTCOME = {
  adoptee: 'POUR est en tête',
  rejetee: 'CONTRE est en tête : le texte est rejeté.',
  reformulation: 'BLANC est en tête : le Parlement reformule le texte, puis un nouveau vote a lieu.',
  egalite: 'Égalité en tête : la règle reste à arbitrer (O2).',
  'aucun-suffrage': 'Aucun suffrage.',
} as const

/** Simulateur : montre l'effet des règles validées et de la question ouverte O1. Aucune donnée réelle. */
function Simulator() {
  const [t, setT] = useState<Tally>({ pour: 44, contre: 36, blanc: 20 })
  const r = readLawVote(t)
  const pct = percentages(t)
  return (
    <div className="grid gap-6 rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-7 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <p className="text-ink2">Faites varier les suffrages pour voir comment les règles du projet liraient le résultat. Exemple théorique.</p>
        {(['pour', 'contre', 'blanc'] as Choice[]).map((c) => (
          <label key={c} className="flex flex-col gap-1" htmlFor={`sim-${c}`}>
            <span className="flex justify-between font-bold"><span className={CHOICE_TONE[c].ink}>{CHOICE_LABEL[c]}</span><span className="num text-ink">{pct[c]} %</span></span>
            <input id={`sim-${c}`} type="range" min={0} max={100} value={t[c]} onChange={(e) => setT({ ...t, [c]: Number(e.target.value) })} className="h-11 w-full" style={{ accentColor: `var(--${c === 'blanc' ? 'blanc-edge' : c})` }} />
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-2xl bg-surface2 p-5" aria-live="polite">
        <p className="font-serif text-2xl leading-snug font-medium text-ink">{OUTCOME[r.outcome]}{r.outcome === 'adoptee' && (r.absolute ? ', avec plus de la moitié des suffrages : le texte est adopté.' : ', sans atteindre la moitié des suffrages.')}</p>
        {r.outcome === 'adoptee' && !r.absolute && <p className="text-ink2"><strong className="text-ink">Tout dépend de la question O1.</strong> À la majorité relative, le texte est adopté. À la majorité absolue, il ne l'est pas. Le projet n'a pas encore tranché.</p>}
        <p className="text-sm text-ink3">Base : POUR + CONTRE + BLANC. L'abstention et les votes nuls ne comptent pas (V7).</p>
      </div>
    </div>
  )
}

function Decisions() {
  const [f, setF] = useState<DecisionStatus | 'toutes'>('toutes')
  const list = decisions.filter((d) => f === 'toutes' || d.status === f)
  const count = (s: DecisionStatus) => decisions.filter((d) => d.status === s).length
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par statut">
        {([['toutes', `Toutes (${decisions.length})`], ['validee', `Validées (${count('validee')})`], ['hypothese', `Hypothèses (${count('hypothese')})`], ['ouverte', `À arbitrer (${count('ouverte')})`]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)} className={cx('press min-h-11 rounded-full border px-4 text-sm font-semibold', f === id ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-ink2')}>{label}</button>
        ))}
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((d) => (
          <li key={d.id} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5">
            <span className="flex items-center justify-between gap-2"><StatusTag s={d.status} /><span className="num text-sm font-bold text-ink3">{d.id} · {d.topic}</span></span>
            <h3 className="font-serif text-xl leading-snug font-medium text-ink">{d.title}</h3>
            <p className="text-ink2">{d.text}</p>
            {d.options && (
              <details className="border-t border-line pt-1">
                <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accentink">Comparer {d.options.length} options</summary>
                <ul className="flex flex-col gap-3 pt-1 text-[0.95rem]">{d.options.map((o) => <li key={o.label}><strong className="text-ink">{o.label}</strong><span className="block text-ink2">En faveur : {o.pro}</span><span className="block text-ink2">En défaveur : {o.con}</span></li>)}</ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

export function Projet() {
  const [tab, setTab] = useState<TabId>('vision')
  return (
    <>
      <Banner photo="buste" position="50% 20%" eyebrow="Le projet" title="Comprendre la 6ème République." intro="Un modèle institutionnel à l'étude, ses règles validées et tout ce qui reste à décider.">
        <Logo6R full className="mt-2" />
      </Banner>
      <Notice title="Un projet, pas le droit en vigueur">Les règles décrites ici sont celles d'un modèle étudié par le laboratoire. La Constitution du 4 octobre 1958 s'applique aujourd'hui en France.</Notice>

      <div role="tablist" aria-label="Le projet" className="-mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-controls="pr-panel" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cx('min-h-12 shrink-0 border-b-[3px] px-3.5 text-[0.95rem] font-semibold', tab === t.id ? 'border-accent text-accentink' : 'border-transparent text-ink2')}>{t.label}</button>
        ))}
      </div>

      <div id="pr-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="rise flex flex-col gap-9">
        {tab === 'vision' && (
          <>
            <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="flex flex-col gap-4">
                <p className="font-serif text-[1.7rem] leading-snug font-medium text-ink sm:text-[2.1rem]">« {VISION.principle} »</p>
                <p className="text-ink2">{VISION.intro}</p>
                <p className="text-ink2">{VISION.agora}</p>
              </div>
              <div className="relative overflow-hidden rounded-t-full rounded-b-3xl"><EditorialImage photo="arche-citoyens" className="h-80 w-full" position="70% 50%" /></div>
            </div>
            <Section id="pr-piliers" title="Cinq piliers"><PillarCards /></Section>
          </>
        )}
        {tab === 'institutions' && (
          <>
            <Section id="pr-loi" title="Le parcours d'une loi dans le modèle">
              <div className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-7"><Timeline steps={lawPath.map((l) => ({ title: l.title, text: l.text, tag: <span className="text-xs font-semibold text-accentink">{l.refs.join(' · ')}</span> }))} /></div>
            </Section>
            <Section id="pr-sim" title="Lire un vote à trois choix"><Simulator /></Section>
            <Section id="pr-comp" title="Droit actuel et projet, point par point">
              <ul className="flex flex-col gap-3">
                {comparison.map((c) => (
                  <li key={c.topic} className="rounded-2xl border border-line bg-surface p-5">
                    <h3 className="mb-3 flex items-center gap-2 font-bold text-ink"><Scale size={17} className="text-accentink" aria-hidden="true" /> {c.topic}</h3>
                    <dl className="grid gap-4 md:grid-cols-3">
                      {[['Ve République, droit en vigueur', c.current], ['Projet 6ème République', c.project], ['Difficulté à résoudre', c.tension]].map(([k, v]) => <div key={k}><dt className="text-sm font-semibold text-ink3">{k}</dt><dd className="mt-0.5 text-[0.95rem] text-ink">{v}</dd></div>)}
                    </dl>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-ink3">Description simplifiée du droit en vigueur, à relire par un constitutionnaliste.</p>
            </Section>
          </>
        )}
        {tab === 'decisions' && <Decisions />}
        {tab === 'calendrier' && (
          <>
            <Section id="pr-cal" title="Les étapes du projet">
              <div className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-7"><Timeline steps={roadmap.map((r) => ({ title: r.title, text: r.text, done: r.state !== 'a-venir', tag: <Badge tone={r.state === 'fait' ? 'night' : r.state === 'en-cours' ? 'soft' : 'outline'}>{{ fait: 'Fait', 'en-cours': 'En cours', 'a-venir': 'À venir' }[r.state]}</Badge> }))} /></div>
              <p className="text-sm text-ink3">Aucune date n'est annoncée tant qu'elle n'est pas arrêtée.</p>
            </Section>
            <Section id="pr-charte" title="La charte">
              <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2">{charter.map((c) => <li key={c.title} className="border-t-2 border-lav pt-3"><h3 className="font-serif text-lg font-semibold text-ink">{c.title}</h3><p className="text-ink2">{c.text}</p></li>)}</ul>
              <LinkButton href={href('regles')} tone="secondary" className="self-start">Règles détaillées d'AGORA</LinkButton>
            </Section>
          </>
        )}
      </div>
    </>
  )
}

const PHOTO = { regalien: 'fronton', fondations: 'horizon', infrastructures: 'ville', democratie: 'arche-citoyens', environnement: 'jardins' } as const

export function PilierPage({ id }: { id: string }) {
  const p = pillars.find((x) => x.id === id)
  if (!p) return <NotFound what="Ce pilier" />
  const linked = dossiers.filter((d) => d.pillar === p.id)
  return (
    <>
      <Banner photo={PHOTO[p.id]} back={{ href: href('projet'), label: 'Le projet' }} eyebrow={`Pilier ${p.num} sur 5`} title={p.title} intro={p.summary}>
        <div className="flex flex-wrap gap-2 pt-1">{p.fields.map((f) => <Badge key={f}>{f}</Badge>)}</div>
      </Banner>
      <Section id="pi-dossiers" title="Dossiers ouverts">
        {linked.length ? (
          <ul className="grid gap-4 md:grid-cols-2">{linked.map((d, i) => (
            <Reveal as="li" i={i} key={d.id}><a href={href('dossier', d.id)} className="lift flex h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-card"><EditorialImage photo={d.photo} className="w-32 shrink-0" /><span className="flex flex-1 flex-col gap-1.5 p-4"><strong className="font-serif text-xl font-medium text-ink">{d.title}</strong><span className="text-sm text-ink2">{d.summary}</span><span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-semibold text-accentink">Lire le dossier <ArrowRight size={14} aria-hidden="true" /></span></span></a></Reveal>
          ))}</ul>
        ) : <Empty>Aucun dossier publié sur ce pilier.</Empty>}
      </Section>
      <div className="grid gap-8 md:grid-cols-2">
        <Section id="pi-questions" title="Questions à instruire"><ul className="flex flex-col divide-y divide-line">{p.questions.map((q) => <li key={q} className="py-3 font-serif text-lg leading-snug text-ink">{q}</li>)}</ul></Section>
        <Section id="pi-experts" title="Avis à solliciter">
          <p className="text-ink2">Aucun avis d'expert n'est encore publié. Pour chaque proposition, le projet prévoit d'entendre plusieurs profils :</p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-ink">{p.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
          <Motif className="h-28 self-end" />
        </Section>
      </div>
    </>
  )
}
