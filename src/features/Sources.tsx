import { useState } from 'react'
import { ChartColumn, ExternalLink } from 'lucide-react'
import { href } from '../app/router'
import { articles } from '../data/articles'
import { consultations, dossiers } from '../data/demo'
import { datasets } from '../data/datasets'
import { normalize } from '../domain/search'
import type { Dataset } from '../domain/types'
import { Bars, ChartFrame, Columns, DatasetChart, Line, Ring, Timeline } from '../ui/charts'
import { Badge, Banner, Empty, inputClass, LinkButton, Notice, Section, VoteBars } from '../ui/kit'

/** Index de toutes les sources citées, avec les pages qui s'en servent. */
export function Sources() {
  const [q, setQ] = useState('')
  const map = new Map<string, { title: string; publisher: string; url: string; used: { label: string; to: string }[] }>()
  const add = (s: { title: string; publisher: string; url: string }, label: string, to: string) => {
    const e = map.get(s.url) ?? { ...s, used: [] }
    if (!e.used.some((u) => u.to === to)) e.used.push({ label, to })
    map.set(s.url, e)
  }
  for (const d of dossiers) for (const s of [...d.sources, ...d.datasets.map((x) => x.source)]) add(s, d.title, href('dossier', d.id))
  for (const a of articles) for (const s of a.sources) add(s, a.title, href('article', a.id))
  const all = [...map.values()].sort((a, b) => a.publisher.localeCompare(b.publisher, 'fr'))
  const list = all.filter((s) => normalize(`${s.title} ${s.publisher}`).includes(normalize(q)))
  return (
    <>
      <Banner photo="colonnade" position="70% 50%" eyebrow="Sources" title="Vérifiez par vous-même." intro={`${all.length} références citées dans les dossiers et les articles, avec les pages qui les utilisent.`}>
        <LinkButton href={href('graphiques')} tone="secondary" className="mt-1 self-start"><ChartColumn size={17} aria-hidden="true" /> Données et graphiques</LinkButton>
      </Banner>
      <div className="flex flex-col gap-1.5"><label htmlFor="src-q" className="text-sm font-semibold text-ink">Filtrer par titre ou éditeur</label><input id="src-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} className={inputClass} placeholder="Insee, Vie publique, Sénat…" /></div>
      {list.length ? (
        <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {list.map((s) => (
            <li key={s.url} className="flex flex-col gap-2 p-4 sm:p-5">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-start justify-between gap-3"><span><span className="text-sm font-semibold text-accentink">{s.publisher}</span><strong className="block text-ink">{s.title}</strong></span><ExternalLink size={17} className="mt-1 shrink-0 text-ink3" aria-hidden="true" /></a>
              <span className="flex flex-wrap items-center gap-x-3 text-sm text-ink3">Cité dans : {s.used.map((u) => <a key={u.to} href={u.to} className="inline-flex min-h-8 items-center font-semibold text-ink2 underline">{u.label}</a>)}</span>
            </li>
          ))}
        </ul>
      ) : <Empty>Aucune source ne correspond à cette recherche.</Empty>}
      <Notice title="Statut des sources">Ces références ont été trouvées par recherche web avec assistance IA. Une personne doit encore vérifier chaque lien et chaque chiffre avant une publication.</Notice>
    </>
  )
}

const demo = (title: string, unit: string, points: Dataset['points']): Dataset => ({
  id: 'demo-' + title, title, subtitle: 'Modèle de la bibliothèque', unit, period: 'Exemple', limits: 'Valeurs inventées pour montrer la forme du graphique. À ne pas citer.', points,
  source: { id: 'demo', title: '', publisher: '', url: '' },
})

/** Bibliothèque de graphiques (REF-12) : données publiques réelles, puis modèles fictifs. */
export function Graphiques() {
  const themes = demo('Répartition des propositions', 'propositions', [{ label: 'Éducation', value: 28 }, { label: 'Environnement', value: 24 }, { label: 'Économie', value: 18 }, { label: 'Démocratie', value: 18 }, { label: 'Société', value: 12 }])
  const months = demo('Contributions par mois', 'contributions', ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'].map((label, i) => ({ label, value: [12, 20, 26, 38, 34, 47][i] })))
  const ranks = demo('Priorités citées', '% des réponses', [{ label: 'Éducation', value: 64 }, { label: 'Santé', value: 58 }, { label: 'Logement', value: 41 }])
  const cols = demo('Participations par tranche', 'participations', [{ label: '18-25', value: 34 }, { label: '26-40', value: 52 }, { label: '41-60', value: 61 }, { label: '60 +', value: 45 }])
  const closed = consultations.find((c) => c.rule === 'reformulation-si-blanc')!
  return (
    <>
      <Banner photo="panorama" back={{ href: href('sources'), label: 'Sources' }} eyebrow="Datavisualisation" title="Données et graphiques" intro="Chaque graphique porte sa source, son unité, sa période et ses limites. Le bouton en haut à droite affiche le tableau." />
      <Section id="g-reel" title="Données publiques"><div className="grid gap-4 lg:grid-cols-2 lg:[&>*:last-child:nth-child(odd)]:col-span-2">{datasets.map((d) => <DatasetChart key={d.id} data={d} />)}</div></Section>
      <Section id="g-demo" title="Modèles réutilisables" action={<Badge tone="sand">Données fictives</Badge>}>
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartFrame data={themes} demo><Ring points={themes.points} unit={themes.unit} center={{ value: '100', label: 'idées' }} /></ChartFrame>
          <ChartFrame data={months} demo><Line points={months.points} unit={months.unit} /></ChartFrame>
          <ChartFrame data={ranks} demo><Bars points={ranks.points} unit={ranks.unit} ranked max={100} /></ChartFrame>
          <ChartFrame data={cols} demo><Columns points={cols.points} unit={cols.unit} /></ChartFrame>
          <ChartFrame data={{ ...demo('Vote à trois choix', 'participations', [{ label: 'Pour', value: closed.seed.pour }, { label: 'Contre', value: closed.seed.contre }, { label: 'Blanc', value: closed.seed.blanc }]) }} demo><VoteBars tally={closed.seed} /></ChartFrame>
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-card lg:col-span-2"><h3 className="mb-5 font-serif text-xl font-medium text-ink">Chronologie</h3><Timeline steps={[['Lancement', 'Présentation du sujet'], ['Contribution', 'Dépôt et débat des idées'], ['Analyse', 'Synthèse par thématiques'], ['Propositions', 'Sélection des mesures'], ['Résultats', 'Publication et suivi']].map(([title, text]) => ({ title, text }))} /></div>
        </div>
      </Section>
    </>
  )
}
