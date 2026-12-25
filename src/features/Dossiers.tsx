import { useState } from 'react'
import { ExternalLink, PenLine, Plus } from 'lucide-react'
import { href } from '../app/router'
import { consultations, debates, dossiers, upcomingDossiers } from '../data/demo'
import { phase } from '../domain/tally'
import type { Dossier, Point } from '../domain/types'
import { pillars } from '../data/projet'
import type { PillarId } from '../domain/projet'
import { DatasetChart } from '../ui/charts'
import { EditorialImage } from '../ui/brand'
import { Badge, Banner, Card, CHOICE_TONE, cx, date, NotFound, Notice, Reveal, SaveButton, Section } from '../ui/kit'

export function DossierList() {
  const [pillar, setPillar] = useState<PillarId | 'tous'>('tous')
  return (
    <>
      <Banner photo="statue" position="50% 30%" eyebrow="Comprendre et comparer" title="Des dossiers contradictoires." intro="Chaque dossier réunit les faits établis, les enjeux, des points de vue contradictoires et les sources pour vérifier." />
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrer par pilier">
        {[{ id: 'tous' as const, short: 'Tous les piliers' }, ...pillars].map((p) => (
          <button key={p.id} type="button" aria-pressed={pillar === p.id} onClick={() => setPillar(p.id)} className={cx('press min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold', pillar === p.id ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-ink2')}>{p.short}</button>
        ))}
      </div>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dossiers.filter((d) => pillar === 'tous' || d.pillar === pillar).map((d, i) => (
          <Reveal as="li" key={d.id} i={i}>
            <a href={href('dossier', d.id)} className="lift flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              <span className="relative block overflow-hidden">
                <EditorialImage photo={d.photo} className="h-40 w-full" />
                <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white px-2 py-0.5 text-[0.68rem] font-bold tracking-wider text-[#0f1b3d] uppercase">{d.theme}</span>
              </span>
              <span className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                <h2 className="font-serif text-2xl leading-tight font-medium text-ink">{d.title}</h2>
                <span className="text-sm text-ink2">{d.summary}</span>
                <span className="mt-auto pt-1 text-sm text-ink3">{d.facts.length} faits sourcés · {d.sources.length} sources · mis à jour le {date(d.updatedAt)}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
      <Section id="d-avenir" title="Thèmes en préparation">
        <ul className="flex flex-wrap gap-2">
          {upcomingDossiers.map((t) => <li key={t}><Badge tone="outline">{t}</Badge></li>)}
        </ul>
        <p className="text-sm text-ink3">Ces dossiers n'ont pas encore de contenu. Ils seront publiés après rédaction et relecture.</p>
      </Section>
    </>
  )
}

const TABS = [
  { id: 'synthese', label: 'Synthèse' },
  { id: 'arguments', label: 'Arguments' },
  { id: 'effets', label: 'Conséquences' },
  { id: 'sources', label: 'Sources' },
] as const
type TabId = (typeof TABS)[number]['id']

function Points({ items }: { items: Point[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((p) => (
        <li key={p.title}>
          <p className="font-semibold text-ink">{p.title}</p>
          <p className="text-[0.95rem] text-ink2">{p.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function DossierPage({ id }: { id: string }) {
  const d = dossiers.find((x) => x.id === id)
  const [tab, setTab] = useState<TabId>('synthese')
  if (!d) return <NotFound what="Ce dossier" />
  const linkedConsultations = consultations.filter((c) => c.dossierId === d.id)
  const linkedDebates = debates.filter((x) => x.dossierId === d.id)
  const now = new Date()

  return (
    <>
      <Banner photo={d.photo} back={{ href: href('dossiers'), label: 'Dossiers' }} eyebrow={d.theme} title={d.title} intro={d.summary}>
        <p className="text-sm text-ink3">Mis à jour le {date(d.updatedAt)} · <a className="font-semibold text-accentink underline" href={href('pilier', d.pillar)}>{pillars.find((p) => p.id === d.pillar)?.title}</a></p>
        <div className="pt-1"><SaveButton id={`dossier-${d.id}`} label={d.title} /></div>
      </Banner>

      {d.editorial === 'brouillon-ia' && (
        <Notice title="Contenu en attente de relecture">
          <span className="inline-flex items-start gap-2">
            <PenLine size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            Ce dossier a été rédigé avec l'assistance d'une IA. Chaque fait renvoie à une source publique, mais aucun relecteur humain ne l'a encore validé. Vérifiez les sources avant de le citer.
          </span>
        </Notice>
      )}

      <div role="tablist" aria-label="Parties du dossier" className="-mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0">
        {TABS.map((t) => (
          <button key={t.id} role="tab" type="button" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => setTab(t.id)}
            className={cx('min-h-12 shrink-0 border-b-[3px] px-3 text-[0.95rem] font-semibold', tab === t.id ? 'border-accent text-accentink' : 'border-transparent text-ink3')}>
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="flex flex-col gap-7">
        {tab === 'synthese' && <Synthese d={d} />}
        {tab === 'arguments' && (
          <>
            <Section id="s-pdv" title="Points de vue en présence">
              <p className="-mt-2 text-sm text-ink3">Présentés sans ordre de préférence. AGORA n'en défend aucun.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {d.viewpoints.map((v) => (
                  <Card key={v.title} className="shadow-none">
                    <h3 className="font-semibold text-ink">{v.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-ink2">{v.text}</p>
                  </Card>
                ))}
              </div>
            </Section>
            <Section id="s-args" title="Pour et contre">
              <p className="font-serif text-xl leading-snug text-ink"><span className="mb-1 block font-sans text-sm font-semibold text-ink3">Proposition examinée</span>{d.thesis}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {([['pour', 'Arguments pour', d.argsFor], ['contre', 'Arguments contre', d.argsAgainst]] as const).map(([c, label, items]) => (
                  <div key={c} className={cx('rounded-2xl border p-5', CHOICE_TONE[c].soft, CHOICE_TONE[c].border)}>
                    <h3 className={cx('mb-3 text-lg font-bold', CHOICE_TONE[c].ink)}>{label}</h3><Points items={[...items]} />
                  </div>
                ))}
              </div>
            </Section>
            <Section id="s-experts" title="Analyses d'experts">
              {d.expertAnalyses.length ? <Points items={d.expertAnalyses} /> : (
                <div className="rounded-2xl border border-dashed border-line p-5 text-ink2"><p>Aucune analyse publiée. AGORA ne publie que des avis réels et signés. Profils à solliciter, avec des sensibilités différentes :</p><ul className="mt-3 flex flex-wrap gap-2">{d.expertiseNeeded.map((e) => <li key={e}><Badge tone="outline"><Plus size={12} aria-hidden="true" />{e}</Badge></li>)}</ul></div>
              )}
            </Section>
          </>
        )}
        {tab === 'effets' && (
          <>
            <div className="grid gap-8 md:grid-cols-2">
              <Section id="s-cons" title="Conséquences possibles"><Points items={d.consequences} /></Section>
              <Section id="s-couts" title="Coûts"><Points items={d.costs} /></Section>
              <Section id="s-incert" title="Ce qu'on ne sait pas"><ul className="flex list-disc flex-col gap-2 pl-5 text-ink2">{d.uncertainties.map((u) => <li key={u}>{u}</li>)}</ul></Section>
              <Section id="s-indic" title="Indicateurs à suivre"><ul className="flex list-disc flex-col gap-2 pl-5 text-ink2">{d.indicators.map((u) => <li key={u}>{u}</li>)}</ul></Section>
            </div>
          </>
        )}
        {tab === 'sources' && (
          <Section id="s-sources" title="Sources consultables">
            <ol className="flex flex-col gap-2.5">
              {d.sources.map((s, i) => (
                <li key={s.id} id={`source-${s.id}`}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 hover:bg-surface2">
                    <span className="num grid size-7 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-accentink">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink">{s.title}</span>
                      <span className="block text-sm text-ink3">{s.publisher}</span>
                    </span>
                    <ExternalLink size={16} className="mt-1 shrink-0 text-ink3" aria-label="Ouvre un site externe" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="text-sm text-ink3">Les liens mènent aux sites des institutions citées. Leur exactitude reste à confirmer lors de la relecture. Aucune vidéo n'a encore été sélectionnée pour ce dossier.</p>
          </Section>
        )}
      </div>

      <Section id="s-agir" title="Pour aller plus loin">
        <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {linkedConsultations.map((c) => (
            <li key={c.id}>
              <a href={href('consultation', c.id)} className="flex flex-col gap-0.5 p-4 hover:bg-surface2">
                <span className="text-sm text-ink3">Consultation {{ 'a-venir': 'à venir', ouverte: 'ouverte', close: 'close' }[phase(c, now)]}</span>
                <span className="font-semibold text-ink">{c.question}</span>
              </a>
            </li>
          ))}
          {linkedDebates.map((x) => (
            <li key={x.id}>
              <a href={href('debat', x.id)} className="flex flex-col gap-0.5 p-4 hover:bg-surface2">
                <span className="text-sm text-ink3">Débat</span>
                <span className="font-semibold text-ink">{x.title}</span>
              </a>
            </li>
          ))}
          <li><a href={href('proposer')} className="flex flex-col gap-0.5 p-4 hover:bg-surface2"><span className="text-sm text-ink3">Proposition</span><span className="font-semibold text-ink">Proposer une idée sur ce sujet</span></a></li>
        </ul>
      </Section>
    </>
  )
}

function Synthese({ d }: { d: Dossier }) {
  const index = (sid: string) => d.sources.findIndex((s) => s.id === sid) + 1
  return (
    <>
      <Section id="s-faits" title="Les faits établis">
        <ol className="flex flex-col gap-3">
          {d.facts.map((f, i) => (
            <li key={i} className="border-l-2 border-lav pl-3.5 text-[0.97rem] text-ink">
              {f.text}{' '}
              <span className="text-sm whitespace-nowrap text-ink3">
                Source{f.sourceIds.length > 1 ? 's' : ''} {f.sourceIds.map(index).join(', ')}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-ink3">Les numéros renvoient à l'onglet Sources.</p>
      </Section>
      {d.datasets.length > 0 && <Section id="s-chiffres" title="Les chiffres"><div className={cx('grid gap-4', d.datasets.length > 1 && 'lg:grid-cols-2')}>{d.datasets.map((x) => <DatasetChart key={x.id} data={x} />)}</div></Section>}
      <Section id="s-enjeux" title="Les principaux enjeux">
        <Points items={d.issues} />
      </Section>
    </>
  )
}
