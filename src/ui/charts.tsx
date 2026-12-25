import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import { ExternalLink, Table2 } from 'lucide-react'
import type { Dataset } from '../domain/types'
import { Button, cx, useReveal } from './kit'

// Bibliothèque de graphiques, d'après REF-12. Règles :
// - un graphique ne s'affiche que dans <ChartFrame>, qui porte source, unité, période et limites ;
// - une seule teinte par série, la valeur la plus haute en bleu République comme sur la planche ;
// - valeurs écrites en clair et tableau équivalent : rien ne repose sur la couleur seule.

const fmt = (v: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(v)
const suffix = (unit: string) => (unit.startsWith('%') ? ' %' : unit === '°C' ? ' °C' : unit === 'TWh' ? ' TWh' : unit.startsWith('milliards') ? ' Md€' : '')
const delay = (i: number) => ({ '--i': i }) as CSSProperties
type Pt = Dataset['points'][number]

export function ChartFrame({ data, children, demo }: { data: Dataset; children: ReactNode; demo?: boolean }) {
  const ref = useReveal<HTMLElement>()
  const [table, setTable] = useState(false)
  const id = useId()
  return (
    <figure ref={ref} data-chart="" className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-6">
      <figcaption className="flex items-start justify-between gap-3">
        <span>
          <span className="block font-serif text-xl leading-snug font-medium text-ink">{data.title}</span>
          <span className="mt-1 block text-sm text-ink2">{data.subtitle}</span>
          <span className="mt-0.5 block text-sm text-ink3">Unité : {data.unit} · {data.period}</span>
        </span>
        <Button tone="ghost" className="shrink-0 px-3" aria-expanded={table} aria-controls={id} aria-label={table ? 'Afficher le graphique' : 'Afficher le tableau de données'} onClick={() => setTable(!table)}><Table2 size={18} aria-hidden="true" /></Button>
      </figcaption>
      <div id={id}>
        {table ? (
          <table className="num w-full text-sm">
            <thead><tr className="text-left text-ink3"><th className="py-2 font-medium">Libellé</th><th className="py-2 text-right font-medium">{data.unit}</th></tr></thead>
            <tbody>{data.points.map((p) => <tr key={p.label} className="border-t border-line"><td className="py-2 pr-3 text-ink">{p.label}{p.note && <span className="block text-ink3">{p.note}</span>}</td><td className="py-2 text-right font-semibold text-ink">{new Intl.NumberFormat('fr-FR').format(p.value)}</td></tr>)}</tbody>
          </table>
        ) : children}
      </div>
      <div className="mt-auto flex flex-col gap-1.5 border-t border-line pt-3 text-sm">
        {demo ? <p className="font-semibold text-ink">Données fictives, pour montrer le modèle.</p> : (
          <a href={data.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accentink underline">
            <span>Source : {data.source.publisher}, « {data.source.title} »</span> <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
          </a>
        )}
        <details><summary className="flex min-h-11 cursor-pointer items-center font-semibold text-ink2">Limites de ces données</summary><p className="pb-1 text-ink2">{data.limits}</p></details>
      </div>
    </figure>
  )
}

/** Histogramme vertical. */
export function Columns({ points, unit }: { points: Pt[]; unit: string }) {
  const max = Math.max(...points.map((p) => p.value))
  return (
    <ol className="flex h-60 items-stretch gap-1.5 sm:gap-3" aria-label={`Valeurs en ${unit}`}>
      {points.map((p, i) => (
        <li key={p.label} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5" title={p.note}>
          <span className="num text-[0.8rem] font-bold text-ink sm:text-sm">{fmt(Math.round(p.value))}<span className="hidden sm:inline">{suffix(unit)}</span></span>
          <span className={cx('grow-y block w-full rounded-t-md', p.value === max ? 'bg-chartmax' : 'bg-chart')} style={{ height: `${(p.value / max) * 78}%`, ...delay(i) }} />
          <span className="h-9 text-center text-xs leading-tight text-ink2">{p.label}</span>
        </li>
      ))}
    </ol>
  )
}

/** Barres horizontales comparées, avec rang facultatif. */
export function Bars({ points, unit, ranked, max }: { points: Pt[]; unit: string; ranked?: boolean; max?: number }) {
  const top = max ?? Math.max(...points.map((p) => p.value))
  return (
    <ol className="flex flex-col gap-3.5">
      {points.map((p, i) => (
        <li key={p.label} className="flex items-center gap-3">
          {ranked && <span className="num grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-white">{i + 1}</span>}
          <span className="min-w-0 flex-1">
            <span className="flex justify-between gap-3 text-[0.95rem]"><span className="text-ink">{p.label}</span><span className="num shrink-0 font-bold text-ink">{fmt(p.value)}{suffix(unit)}</span></span>
            <span className="mt-1.5 block h-3 overflow-hidden rounded-full bg-surface2" aria-hidden="true"><span className="grow-x block h-full rounded-full bg-linear-to-r from-accent to-lav" style={{ width: `${(p.value / top) * 100}%`, ...delay(i) }} /></span>
          </span>
        </li>
      ))}
    </ol>
  )
}

const RAMP = ['var(--chart-max)', 'var(--accent)', 'var(--lav)', 'var(--chart-3)', 'var(--sand)', 'var(--blanc-edge)']

/** Anneau de répartition. À réserver aux parts d'un tout. */
export function Ring({ points, center, unit }: { points: Pt[]; center?: { value: string; label: string }; unit: string }) {
  const n = points.reduce((a, p) => a + p.value, 0)
  const R = 54, C = 2 * Math.PI * R
  let off = 0
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
      <svg viewBox="0 0 140 140" className="size-40 shrink-0 -rotate-90" role="img" aria-label={points.map((p) => `${p.label} : ${fmt(p.value)} ${unit}`).join(' ; ')}>
        {points.map((p, i) => {
          const len = (p.value / n) * C
          const el = <circle key={p.label} className="seg" cx="70" cy="70" r={R} fill="none" stroke={RAMP[i % RAMP.length]} strokeWidth="18" strokeDasharray={`${Math.max(0, len - 1.5)} ${C}`} strokeDashoffset={-off} />
          off += len
          return el
        })}
        {center && <g transform="rotate(90 70 70)" textAnchor="middle" fill="var(--ink)"><text x="70" y="71" fontSize="22" fontFamily="var(--font-serif)" fontWeight="600">{center.value}</text><text x="70" y="87" fontSize="10" fill="var(--ink2)">{center.label}</text></g>}
      </svg>
      <ul className="flex min-w-[13rem] flex-1 flex-col gap-2.5 text-[0.95rem]">
        {points.map((p, i) => (
          <li key={p.label} className="flex items-start gap-2.5">
            <span aria-hidden="true" className="mt-1.5 size-3 shrink-0 rounded-full" style={{ background: RAMP[i % RAMP.length] }} />
            <span className="text-ink">{p.label}</span>
            <span className="num ml-auto shrink-0 text-ink2"><strong className="text-ink">{fmt((p.value / n) * 100)} %</strong></span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Courbe à points. `x` place les points sur une vraie échelle (années, par exemple). */
export function Line({ points, unit, x }: { points: Pt[]; unit: string; x?: number[] }) {
  const W = 420, H = 210, L = 34, R = 34, T = 28, B = 28
  const xs = x ?? points.map((_, i) => i)
  const max = Math.max(...points.map((p) => p.value)) * 1.05
  const px = (i: number) => L + ((xs[i] - xs[0]) / (xs[xs.length - 1] - xs[0])) * (W - L - R)
  const py = (v: number) => T + (H - T - B) * (1 - v / max)
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${py(p.value).toFixed(1)}`).join(' ')
  const gid = useId()
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={points.map((p) => `${p.label} : ${fmt(p.value)}${suffix(unit)}`).join(' ; ')}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0.02" /></linearGradient></defs>
      {[0, 0.5, 1].map((f) => <line key={f} x1={L} x2={W - R} y1={py(max * f)} y2={py(max * f)} stroke="var(--line)" />)}
      <path d={`${d} L${px(points.length - 1)} ${py(0)} L${L} ${py(0)} Z`} fill={`url(#${gid})`} />
      <path d={d} pathLength={1} className="draw" fill="none" stroke="var(--accent-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={p.label} textAnchor="middle">
          <circle cx={px(i)} cy={py(p.value)} r="4.5" fill="var(--surface)" stroke="var(--accent-ink)" strokeWidth="2.5" />
          <text x={px(i)} y={py(p.value) - 11} fontSize="13" fontWeight="700" fill="var(--ink)">{fmt(p.value)}{suffix(unit)}</text>
          <text x={px(i)} y={H - 8} fontSize="12" fill="var(--ink2)">{p.label}</text>
        </g>
      ))}
    </svg>
  )
}

/** Choisit la forme adaptée à une série connue. */
export function DatasetChart({ data }: { data: Dataset }) {
  const p = data.points
  return (
    <ChartFrame data={data}>
      {data.id === 'trajectoire-climat' ? <Line points={p} unit={data.unit} x={p.map((q) => Number(q.label))} />
        : data.id === 'abstention-referendums' ? <Columns points={p} unit={data.unit} />
        : data.id === 'depenses-publiques' ? <Ring points={p} unit={data.unit} center={{ value: '1 672', label: 'Md€' }} />
        : <Bars points={p} unit={data.unit} max={data.unit.startsWith('%') ? 100 : undefined} />}
    </ChartFrame>
  )
}

/** Chronologie horizontale (verticale sur mobile). */
export function Timeline({ steps }: { steps: { title: string; text: string; tag?: ReactNode; done?: boolean }[] }) {
  return (
    <ol className="grid gap-5 lg:auto-cols-fr lg:grid-flow-col lg:gap-3">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center">
          {i > 0 && <span aria-hidden="true" className="absolute -top-5 left-[1.1rem] h-5 w-0.5 bg-lav/50 lg:top-[1.1rem] lg:right-1/2 lg:left-auto lg:h-0.5 lg:w-full" />}
          <span className={cx('num relative grid size-9 shrink-0 place-items-center rounded-full font-bold', s.done === false ? 'border-2 border-lav bg-surface text-accentink' : 'bg-accent text-white')}>{i + 1}</span>
          <span className="flex min-w-0 flex-col gap-1 lg:items-center"><strong className="font-serif text-[1.05rem] font-semibold text-ink">{s.title}</strong><span className="text-sm text-ink2">{s.text}</span>{s.tag}</span>
        </li>
      ))}
    </ol>
  )
}
