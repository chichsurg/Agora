import type { ImageId } from '../domain/types'
import { photos } from '../data/media'
import { asset } from '../ui/brand'

// Modèles réseaux sociaux (REF-11 et REF-13) : SVG à texte réel, donc éditables dans un logiciel
// de dessin. Aucune publication automatique, aucune statistique d'audience.

export type Layout = 'couverture' | 'sombre' | 'liste' | 'comparaison' | 'chiffres' | 'question' | 'citation' | 'outro'
export type Format = '4:5' | '9:16'
export interface Post {
  id: string
  format: Format
  layout: Layout
  tag: string
  title: string
  /** Une ligne par élément. Comparaison : « gauche | droite ». Chiffres : « libellé | valeur ». */
  body: string[]
  note?: string
  photo?: ImageId
  /** Durée dans un Reel, en secondes. */
  seconds?: number
}

const NIGHT = '#0F183D', INDIGO = '#6246EA', LAV = '#A78BFA', IVORY = '#F6F4EF', GREY = '#4A5270'
const SERIF = "'Fraunces Variable', Fraunces, Georgia, serif"
const SANS = "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', Arial, sans-serif"

/** Retour à la ligne estimé : suffisant pour des titres courts, à ajuster à la main si besoin. */
export function wrap(text: string, size: number, width: number, factor = 0.5): string[] {
  text = text.replace(/ ([?!:;»%])/g, '\u00a0$1') // jamais de ponctuation seule en début de ligne
  const max = Math.max(4, Math.floor(width / (size * factor)))
  const out: string[] = []
  for (const word of text.split(/ +/)) {
    const last = out[out.length - 1]
    if (last !== undefined && (last + ' ' + word).length <= max) out[out.length - 1] = last + ' ' + word
    else out.push(word)
  }
  return out
}

function Text({ x, y, size, width, children, fill = NIGHT, serif, weight = 400, lh = 1.2, anchor }: { x: number; y: number; size: number; width: number; children: string; fill?: string; serif?: boolean; weight?: number; lh?: number; anchor?: 'middle' }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontFamily={serif ? SERIF : SANS} fontWeight={weight} textAnchor={anchor} letterSpacing={serif ? -size * 0.004 : 0}>
      {wrap(children, size, width, serif ? 0.49 : 0.53).map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  )
}
const lines = (t: string, size: number, width: number, serif = false) => wrap(t, size, width, serif ? 0.49 : 0.53).length

export function PostSvg({ post, page, className }: { post: Post; page?: string; className?: string }) {
  const W = 1080, H = post.format === '4:5' ? 1350 : 1920
  const P = 90
  // Zones réservées par Instagram en 9:16 : rien d'important tout en haut ni tout en bas.
  const top = post.format === '4:5' ? 130 : 270
  const bottom = post.format === '4:5' ? H - 90 : H - 340
  const dark = post.layout === 'sombre' || post.layout === 'question' || (post.layout === 'couverture' && !!post.photo)
  const ink = dark ? '#FFFFFF' : NIGHT
  const uid = post.id
  const TS = post.layout === 'couverture' || post.layout === 'sombre' ? 104 : 78
  const titleH = lines(post.title, TS, W - 2 * P, true) * TS * 1.1

  const ctaY = H * 0.28 + 510 + lines(post.title, 52, 760, true) * 65

  const bg = (
    <>
      <rect width={W} height={H} fill={dark ? NIGHT : IVORY} />
      {post.photo && <image href={asset(`photos/${photos[post.photo].file}`)} x="0" y={dark ? 0 : H * 0.52} width={W} height={dark ? H : H * 0.48} preserveAspectRatio="xMidYMid slice" />}
      {post.photo && <rect width={W} height={H} fill={`url(#${uid}-v)`} />}
      {!dark && <><circle cx={W - 60} cy="40" r="330" fill={LAV} opacity="0.2" /><circle cx={W - 250} cy="-40" r="260" fill={LAV} opacity="0.2" /></>}
      {dark && <path d={`M0 ${H} V${H * 0.8} C ${W * 0.35} ${H * 0.86}, ${W * 0.6} ${H * 0.98}, ${W} ${H * 0.72} V${H} Z`} fill={`url(#${uid}-r)`} opacity="0.75" />}
    </>
  )
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={`${post.tag}. ${post.title}. ${post.body.join('. ')}`} data-post={post.id}>
      <defs>
        <linearGradient id={`${uid}-a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4B32E6" /><stop offset="0.55" stopColor="#8471F5" /><stop offset="1" stopColor={dark ? '#CFC5FF' : '#E9E6FF'} /></linearGradient>
        <linearGradient id={`${uid}-r`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={INDIGO} stopOpacity="0.15" /><stop offset="1" stopColor={INDIGO} /></linearGradient>
        <linearGradient id={`${uid}-v`} x1="0" y1="0" x2="0" y2="1">
          {dark ? <><stop offset="0" stopColor={NIGHT} stopOpacity="0.62" /><stop offset="0.3" stopColor={NIGHT} stopOpacity="0.34" /><stop offset="1" stopColor={NIGHT} stopOpacity="0.88" /></>
            : <><stop offset="0.5" stopColor={IVORY} /><stop offset="0.72" stopColor={IVORY} stopOpacity="0" /></>}
        </linearGradient>
      </defs>
      {bg}
      {post.layout !== 'outro' && (
        <>
          <text x={P} y={top} fontFamily={SANS} fontSize="30" fontWeight="600" letterSpacing="6" fill={ink}>{post.tag.toUpperCase()}</text>
          <g transform={`translate(${W - P - 64} ${top - 52})`}><Arch id={`${uid}-a`} w={64} /></g>
        </>
      )}

      {(post.layout === 'couverture' || post.layout === 'sombre') && (() => {
        const bodyH = post.body.reduce((n, b) => n + lines(b, 42, W - 2 * P) * 56 + 14, 0)
        const y = bottom - 120 - bodyH - titleH + TS
        return (
          <>
            <Text x={P} y={y} size={TS} width={W - 2 * P} serif weight={600} lh={1.1} fill={ink}>{post.title}</Text>
            <rect x={P} y={y + titleH - TS + 38} width="110" height="7" rx="3.5" fill={LAV} />
            {post.body.map((b, i) => <Text key={i} x={P} y={y + titleH + 28 + post.body.slice(0, i).reduce((n, q) => n + lines(q, 42, W - 2 * P) * 56 + 14, 0)} size={42} width={W - 2 * P} fill={dark ? '#EDEBFB' : GREY} lh={1.33}>{b}</Text>)}
          </>
        )
      })()}

      {(post.layout === 'liste' || post.layout === 'comparaison' || post.layout === 'chiffres') && (
        <>
          <Text x={P} y={top + 130} size={TS} width={W - 2 * P} serif weight={600} lh={1.1}>{post.title}</Text>
          <Body post={post} y={top + 130 + titleH + 20} W={W} P={P} bottom={bottom - 90} />
        </>
      )}

      {post.layout === 'question' && (
        <>
          <rect x={P} y={H * 0.3} width={W - 2 * P} height={titleH + 170 + post.body.length * 122} rx="48" fill="#FFFFFF" />
          <Text x={W / 2} y={H * 0.3 + 140} size={TS} width={W - 2 * P - 130} serif weight={600} lh={1.1} anchor="middle">{post.title}</Text>
          {post.body.map((b, i) => <g key={i} transform={`translate(${P + 60} ${H * 0.3 + titleH + 110 + i * 122})`}><rect width={W - 2 * P - 120} height="100" rx="50" fill="#F1EFFD" /><text x={(W - 2 * P - 120) / 2} y="64" textAnchor="middle" fontFamily={SANS} fontSize="40" fontWeight="600" fill={NIGHT}>{b}</text></g>)}
        </>
      )}

      {post.layout === 'citation' && (
        <>
          <text x={P - 8} y={H * 0.36} fontFamily={SERIF} fontSize="260" fontWeight="700" fill={INDIGO}>“</text>
          <Text x={P} y={H * 0.42} size={84} width={W - 2 * P} serif weight={500} lh={1.18}>{post.title}</Text>
          {post.body[0] && <Text x={P} y={H * 0.42 + lines(post.title, 84, W - 2 * P, true) * 99 + 20} size={36} width={W - 2 * P} fill={GREY}>{post.body[0]}</Text>}
        </>
      )}

      {post.layout === 'outro' && (
        <>
          <g transform={`translate(${W / 2 - 130} ${H * 0.28})`}><Arch id={`${uid}-a`} w={260} /></g>
          <text x={W / 2 + 14} y={H * 0.28 + 370} textAnchor="middle" fontFamily={SANS} fontSize="86" fontWeight="600" letterSpacing="28" fill={NIGHT}>AGORA</text>
          <Text x={W / 2} y={H * 0.28 + 480} size={52} width={760} anchor="middle" serif weight={500} fill={NIGHT} lh={1.25}>{post.title}</Text>
          {post.body[0] && <><rect x={W / 2 - 250} y={ctaY} width="500" height="112" rx="56" fill={INDIGO} /><text x={W / 2} y={ctaY + 71} textAnchor="middle" fontFamily={SANS} fontSize="40" fontWeight="700" fill="#FFFFFF">{post.body[0]}</text></>}
        </>
      )}

      <text x={P} y={bottom} fontFamily={SANS} fontSize="26" fontWeight="500" fill={dark ? '#DAD5F7' : post.photo ? '#FFFFFF' : GREY}>{post.note ?? 'Exemple de démonstration'}</text>
      {page && <text x={W - P} y={bottom} textAnchor="end" fontFamily={SANS} fontSize="26" fontWeight="700" fill={dark ? '#FFFFFF' : INDIGO}>{page}</text>}
    </svg>
  )
}

function Body({ post, y, W, P, bottom }: { post: Post; y: number; W: number; P: number; bottom: number }) {
  if (post.layout === 'comparaison') {
    const col = (W - 2 * P - 36) / 2
    return (
      <>
        {[0, 1].map((k) => {
          const [head, ...rows] = post.body.map((b) => b.split('|')[k]?.trim() ?? '')
          const color = k ? '#9A3E28' : '#5237D6'
          let yy = y + 160
          return (
            <g key={k} transform={`translate(${P + k * (col + 36)} 0)`}>
              <rect y={y} width={col} height={bottom - y} rx="36" fill={k ? '#F8ECE8' : '#EEEBFD'} />
              <text x="40" y={y + 78} fontFamily={SANS} fontSize="40" fontWeight="800" fill={color}>{head}</text>
              {rows.map((r, i) => { const at = yy; yy += lines(r, 36, col - 76) * 47 + 34; return <Text key={i} x={40} y={at} size={36} width={col - 76} lh={1.3}>{r}</Text> })}
            </g>
          )
        })}
      </>
    )
  }
  if (post.layout === 'chiffres') {
    const rows = post.body.map((b) => { const [l, v] = b.split('|'); return { l: l.trim(), v: v?.trim() ?? '', n: parseFloat((v ?? '0').replace(',', '.').replace(/[^\d.]/g, '')) || 0 } })
    const max = Math.max(...rows.map((r) => r.n), 1)
    const step = Math.min(170, (bottom - y) / rows.length)
    return <>{rows.map((r, i) => (
      <g key={i} transform={`translate(${P} ${y + 40 + i * step})`}>
        <text fontFamily={SANS} fontSize="38" fontWeight="600" fill={NIGHT}>{r.l}</text><text x={W - 2 * P} textAnchor="end" fontFamily={SANS} fontSize="38" fontWeight="800" fill={NIGHT}>{r.v}</text>
        <rect y="26" width={W - 2 * P} height="30" rx="15" fill="#E9E6FF" /><rect y="26" width={(W - 2 * P) * (r.n / max)} height="30" rx="15" fill={INDIGO} />
      </g>
    ))}</>
  }
  let yy = y + 40
  return <>{post.body.map((b, i) => {
    const at = yy
    yy += lines(b, 44, W - 2 * P - 110) * 58 + 56
    return <g key={i}><circle cx={P + 34} cy={at - 14} r="34" fill={INDIGO} /><text x={P + 34} y={at + 1} textAnchor="middle" fontFamily={SANS} fontSize="34" fontWeight="800" fill="#FFFFFF">{i + 1}</text><Text x={P + 106} y={at} size={44} width={W - 2 * P - 110} lh={1.32}>{b}</Text></g>
  })}</>
}

/** Arche AGORA selon la construction de REF-09 : rayon extérieur 8, intérieur 5, trait 3 (unités x). */
function Arch({ id, w }: { id: string; w: number }) {
  return <path transform={`scale(${w / 160})`} d="M0 156V80a80 80 0 0 1 160 0v76h-40V80a40 40 0 0 0-80 0v76Z" fill={`url(#${id})`} />
}
