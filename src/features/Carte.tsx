import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, MapPin, Search } from 'lucide-react'
import { href } from '../app/router'
import { useStore } from '../app/store'
import { initiatives } from '../data/initiatives'
import territoires from '../data/territoires.json'
import { normalize } from '../domain/search'
import { Badge, Banner, Button, cx, DemoTag, Empty, inputClass, LinkButton, Notice } from '../ui/kit'

type Dep = { code: string; nom: string; region: string; path: string | null; communes: string[][] }
const regions = territoires.regions
const deps = territoires.departements as Dep[]
const [, , W, H] = territoires.viewBox.split(' ').map(Number)
const countDep = (code: string) => initiatives.filter((i) => i.departement === code).length
const regionDeps = (code: string) => deps.filter((d) => d.region === code)
const countReg = (code: string) => regionDeps(code).reduce((n, d) => n + countDep(d.code), 0)
const FILL = ['var(--map-0)', 'var(--map-1)', 'var(--map-2)', 'var(--map-3)']
const fill = (n: number) => FILL[Math.min(n, 3)]

export function Carte() {
  const { prefs } = useStore()
  const [reg, setReg] = useState<string | null>(null)
  const [dep, setDep] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [t, setT] = useState('none')
  const svg = useRef<SVGSVGElement>(null)
  const region = regions.find((r) => r.code === reg)
  const departement = deps.find((d) => d.code === dep)

  // Zoom sur la région choisie.
  useLayoutEffect(() => {
    const g = reg && (svg.current?.querySelector(`[data-reg="${reg}"]`) as SVGGElement | null)
    if (!g) return setT('none')
    const b = g.getBBox()
    const k = Math.min(W / b.width, H / b.height) * 0.86
    setT(`translate(${W / 2 - k * (b.x + b.width / 2)}px, ${H / 2 - k * (b.y + b.height / 2)}px) scale(${k})`)
  }, [reg])

  const pickReg = (code: string) => { setReg(code); setDep(null); setQ('') }
  const pickDep = (code: string) => { setReg(deps.find((d) => d.code === code)!.region); setDep(code); setQ('') }

  const hits = useMemo(() => {
    const n = normalize(q)
    if (n.length < 2) return []
    const m = (x: string) => normalize(x).startsWith(n) || normalize(x).includes(' ' + n)
    return [
      ...regions.filter((r) => m(r.nom)).map((r) => ({ key: 'r' + r.code, label: r.nom, hint: 'Région', go: () => pickReg(r.code) })),
      ...deps.filter((d) => m(d.nom) || d.code.toLowerCase() === n).map((d) => ({ key: 'd' + d.code, label: `${d.nom} (${d.code})`, hint: 'Département', go: () => pickDep(d.code) })),
      ...deps.flatMap((d) => d.communes.filter((c) => m(c[1])).map((c) => ({ key: 'c' + c[0], label: c[1], hint: `Commune, ${d.nom}`, go: () => pickDep(d.code) }))),
    ].slice(0, 8)
  }, [q])

  const shown = initiatives.filter((i) => (dep ? i.departement === dep : reg ? regionDeps(reg).some((d) => d.code === i.departement) : true))
  const place = departement ? `${departement.nom} (${departement.code})` : region ? region.nom : 'France'
  const zoom = /scale\(([\d.]+)/.exec(t)?.[1] ?? 1

  return (
    <>
      <Banner photo="ville" position="50% 60%" eyebrow="Carte" title="Explorez les initiatives sur le territoire." intro="Régions, départements et communes." ><div><DemoTag label="Initiatives fictives" /></div></Banner>

      <div className="relative">
        <label htmlFor="carte-q" className="sr-only">Rechercher une région, un département ou une commune</label>
        <Search size={18} className="pointer-events-none absolute top-3.5 left-4 text-ink3" aria-hidden="true" />
        <input id="carte-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} className={cx(inputClass, 'rounded-full! pl-11!')} placeholder="Rechercher une région, un département, une commune…" autoComplete="off" />
        {q.trim().length > 1 && (
          <ul className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            {hits.map((h) => <li key={h.key}><button type="button" onClick={h.go} className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left hover:bg-surface2"><span className="font-semibold text-ink">{h.label}</span><span className="text-sm text-ink3">{h.hint}</span></button></li>)}
            {!hits.length && <li className="p-4 text-sm text-ink3">Aucun territoire trouvé. La recherche couvre les principales communes de chaque département.</li>}
          </ul>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative self-start overflow-hidden rounded-3xl border border-line bg-surface p-3 shadow-card">
          {reg && <Button tone="secondary" className="absolute top-3 left-3 z-10" onClick={() => (dep ? setDep(null) : setReg(null))}><ArrowLeft size={16} aria-hidden="true" /> {dep ? region?.nom : 'France'}</Button>}
          <svg ref={svg} viewBox={territoires.viewBox} className="h-auto max-h-[34rem] w-full" role="group" aria-label="Carte des régions. La liste des régions ci-contre donne les mêmes informations.">
            <g style={{ transform: t, transition: 'transform 0.5s cubic-bezier(0.3, 0.7, 0.2, 1)' }}>
              {regions.filter((r) => !r.outremer).map((r) => (
                <g key={r.code} data-reg={r.code} opacity={reg && reg !== r.code ? 0.25 : 1} style={{ transition: 'opacity 0.3s' }}>
                  {regionDeps(r.code).map((d) => {
                    const inReg = reg === r.code
                    return d.path && (
                      <path key={d.code} d={d.path} onClick={() => (inReg ? pickDep(d.code) : pickReg(r.code))} className="map-area"
                        fill={dep === d.code ? 'var(--accent)' : fill(inReg ? countDep(d.code) : countReg(r.code))}
                        stroke={inReg ? 'var(--surface)' : fill(countReg(r.code))} strokeWidth={inReg ? 1.4 / Number(zoom) : 0.6}>
                        <title>{inReg ? `${d.nom} : ${countDep(d.code)} initiative(s)` : `${r.nom} : ${countReg(r.code)} initiative(s)`}</title>
                      </path>
                    )
                  })}
                </g>
              ))}
            </g>
          </svg>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2 pt-1 text-sm text-ink2">Initiatives : {['0', '1', '2', '3 et +'].map((l, i) => <span key={l} className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="size-3.5 rounded ring-1 ring-ink3/40 ring-inset" style={{ background: FILL[i] }} />{l}</span>)}</p>
        </div>

        <section aria-labelledby="carte-lieu" className="flex flex-col gap-4" aria-live="polite">
          <h2 id="carte-lieu" className="flex items-center gap-2 font-serif text-2xl font-medium text-ink"><MapPin size={21} className="text-accentink" aria-hidden="true" /> {place}</h2>
          {!reg && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Régions">
              {regions.map((r) => <li key={r.code}><button type="button" onClick={() => pickReg(r.code)} className="press min-h-11 rounded-full border border-line bg-surface px-3 text-sm font-semibold text-ink2 hover:border-lav">{r.nom} <span className="num text-ink3">{countReg(r.code)}</span></button></li>)}
            </ul>
          )}
          {reg && !dep && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Départements">
              {regionDeps(reg).map((d) => <li key={d.code}><button type="button" onClick={() => pickDep(d.code)} className="press min-h-11 rounded-full border border-line bg-surface px-3 text-sm font-semibold text-ink2 hover:border-lav">{d.nom} <span className="num text-ink3">{countDep(d.code)}</span></button></li>)}
            </ul>
          )}
          {departement && <p className="text-sm text-ink2"><strong className="text-ink">Principales communes :</strong> {departement.communes.map((c) => c[1]).join(', ')}.</p>}
          {shown.length ? (
            <ul className="flex flex-col gap-2.5">
              {shown.slice(0, reg ? 20 : 4).map((i) => (
                <li key={i.id} className="rounded-2xl border border-line bg-surface p-4"><span className="flex flex-wrap items-center gap-2"><Badge>{i.kind}</Badge><span className="text-sm text-ink3">{i.commune}</span></span><strong className="mt-1.5 block text-ink">{i.title}</strong><span className="text-[0.95rem] text-ink2">{i.text}</span></li>
              ))}
            </ul>
          ) : <Empty>Aucune initiative ici pour le moment.</Empty>}
          <div className="flex flex-wrap gap-2"><LinkButton href={href('proposer')}>Proposer une idée</LinkButton>{!prefs.territory && <LinkButton tone="secondary" href={href('bienvenue')}>Suivre mon département</LinkButton>}</div>
        </section>
      </div>
      <Notice title="À propos de cette carte">Les initiatives sont inventées pour la démonstration. Contours des départements : MapSVG, licence CC BY 4.0. Codes et noms : découpage administratif d'Etalab.</Notice>
    </>
  )
}
