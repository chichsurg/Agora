import { useState } from 'react'
import { ArrowRight, Clock, ExternalLink } from 'lucide-react'
import { href } from '../app/router'
import { articles } from '../data/articles'
import { dossiers } from '../data/demo'
import { pillars } from '../data/projet'
import type { Article } from '../domain/types'
import { EditorialImage } from '../ui/brand'
import { DatasetChart } from '../ui/charts'
import { Badge, Banner, cx, date, DraftBadge, NotFound, Notice, PageHeader, Reveal, SaveButton, Section } from '../ui/kit'

const pillarOf = (id: string) => pillars.find((p) => p.id === id)!

function ArticleCard({ a, big }: { a: Article; big?: boolean }) {
  return (
    <a href={href('article', a.id)} className={cx('lift flex h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-card', big ? 'flex-col md:flex-row' : 'flex-col')}>
      <span className={cx('block overflow-hidden', big ? 'h-52 md:h-auto md:w-[46%] md:shrink-0' : 'h-40')}><EditorialImage photo={a.photo} className="size-full" /></span>
      <span className={cx('flex flex-1 flex-col gap-2.5 p-5', big && 'md:justify-center md:p-8')}>
        <span className="flex flex-wrap gap-2"><Badge>{a.kind}</Badge><Badge tone="outline">{pillarOf(a.pillar).short}</Badge></span>
        <span className={cx('font-serif leading-tight font-medium text-ink', big ? 'text-[1.7rem] lg:text-[2.1rem]' : 'text-xl')}>{a.title}</span>
        <span className="text-ink2">{a.lead}</span>
        <span className="mt-auto flex items-center gap-1.5 pt-1 text-sm text-ink3"><Clock size={14} aria-hidden="true" /> {a.minutes} min · {date(a.publishedAt)}</span>
      </span>
    </a>
  )
}

export function Actualite() {
  const [kind, setKind] = useState<'Tout' | Article['kind']>('Tout')
  const list = articles.filter((a) => kind === 'Tout' || a.kind === kind)
  return (
    <>
      <Banner photo="drapeau" position="60% 40%" eyebrow="Actualité" title="Une information claire et sourcée." intro="Chaque article cite ses sources, présente les désaccords et dit ce qu'il ne permet pas de conclure." />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer les articles">
        {(['Tout', 'Actualité', 'Décryptage'] as const).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={cx('press min-h-11 rounded-full border px-4 text-sm font-semibold', kind === k ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-ink2')}>{k === 'Tout' ? 'Tous les articles' : k}</button>
        ))}
        <span className="ml-auto"><DraftBadge /></span>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {list.map((a, i) => <Reveal as="li" key={a.id} i={i} className={i === 0 ? 'md:col-span-2' : ''}><ArticleCard a={a} big={i === 0} /></Reveal>)}
      </ul>
      <Section id="act-dossiers" title="Aller plus loin avec les dossiers" action={<a href={href('dossiers')} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accentink">Tous les dossiers <ArrowRight size={15} aria-hidden="true" /></a>}>
        <ul className="grid gap-3 sm:grid-cols-3">
          {dossiers.slice(0, 3).map((d) => (
            <li key={d.id}><a href={href('dossier', d.id)} className="lift flex h-full items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card"><EditorialImage photo={d.photo} className="size-16 shrink-0 rounded-xl" /><span className="font-semibold text-ink">{d.title}</span></a></li>
          ))}
        </ul>
      </Section>
    </>
  )
}

export function ArticlePage({ id }: { id: string }) {
  const a = articles.find((x) => x.id === id)
  if (!a) return <NotFound what="Cet article" />
  const num = (sid: string) => a.sources.findIndex((s) => s.id === sid) + 1
  const d = dossiers.find((x) => x.id === a.dossierId)
  return (
    <article className="flex flex-col gap-7">
      <span aria-hidden="true" className="reading" />
      <PageHeader back={{ href: href('actualite'), label: 'Actualité' }} eyebrow={`${a.kind} · ${pillarOf(a.pillar).short}`} title={a.title}>
        <p className="font-serif text-xl leading-snug text-ink2">{a.lead}</p>
        <div className="flex flex-wrap items-center gap-3"><span className="text-sm text-ink3">{date(a.publishedAt)} · {a.minutes} min</span><DraftBadge /><SaveButton id={`article-${a.id}`} label={a.title} /></div>
      </PageHeader>
      <figure className="flex flex-col gap-1.5"><EditorialImage photo={a.photo} eager media className="h-56 w-full rounded-3xl sm:h-80" /><figcaption className="text-xs text-ink3">Illustration de synthèse, sans valeur documentaire.</figcaption></figure>
      {a.sections.map((s) => (
        <section key={s.title} className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl font-medium text-ink">{s.title}</h2>
          {s.paragraphs.map((p) => (
            <p key={p.text} className="max-w-[66ch] text-[1.05rem] leading-relaxed text-ink">{p.text}{p.sourceIds.map((sid) => <a key={sid} href={a.sources[num(sid) - 1].url} target="_blank" rel="noopener noreferrer" aria-label={`Source ${num(sid)} : ${a.sources[num(sid) - 1].publisher}`} className="num ml-1 inline-grid min-w-5 place-items-center rounded-md bg-soft px-1.5 text-xs font-bold text-accentink no-underline">{num(sid)}</a>)}</p>
          ))}
        </section>
      ))}
      {a.dataset && <DatasetChart data={a.dataset} />}
      <Notice title="Ce que cet article ne dit pas">{a.limits}</Notice>
      <Section id="ar-sources" title="Sources">
        <ol className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {a.sources.map((s, i) => <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-3 p-4 hover:bg-surface2"><span className="num font-bold text-accentink">{i + 1}</span><span className="flex-1"><span className="block font-semibold text-ink">{s.title}</span><span className="text-sm text-ink3">{s.publisher}</span></span><ExternalLink size={16} className="shrink-0 text-ink3" aria-hidden="true" /></a></li>)}
        </ol>
      </Section>
      {d && <a href={href('dossier', d.id)} className="lift flex items-center gap-4 rounded-2xl border border-line bg-soft p-4"><EditorialImage photo={d.photo} className="size-16 rounded-xl" /><span><span className="text-sm text-ink2">Dossier lié</span><strong className="block text-ink">{d.title}</strong></span><ArrowRight className="ml-auto text-accentink" aria-hidden="true" /></a>}
    </article>
  )
}
