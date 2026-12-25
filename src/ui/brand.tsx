import { photos, type PhotoId } from '../data/media'
import { cx } from './kit'

/** Adresse d'un fichier de public/assets/, valable en local, sur GitHub Pages et dans l'aperçu. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`

/**
 * Logo AGORA, extrait du fichier original (REF-01) : aucun tracé redessiné.
 * - symbol : l'arche seule ;
 * - row : arche + mot « AGORA » en ligne (en-têtes) ;
 * - stacked : arche au-dessus du mot (rail, hero mobile), comme sur REF-14.
 * `tone` force la version du mot ; par défaut elle suit le thème clair/sombre.
 */
export function BrandLogo({ variant = 'row', tone = 'auto', className }: { variant?: 'symbol' | 'row' | 'stacked'; tone?: 'auto' | 'navy' | 'white'; className?: string }) {
  const symbol = <img src={asset('brand/agora-symbole.png')} alt="" width={413} height={394} className={variant === 'stacked' ? 'h-11 w-auto' : variant === 'row' ? 'h-7 w-auto' : cx('w-auto', className)} />
  if (variant === 'symbol') return symbol
  const word = (file: string, show: string) => (
    <img src={asset(`brand/${file}`)} alt="" width={795} height={124} className={cx(variant === 'stacked' ? 'h-[1.15rem]' : 'h-[0.95rem]', 'w-auto', show)} />
  )
  return (
    <span className={cx('inline-flex items-center', variant === 'stacked' ? 'flex-col gap-1.5' : 'gap-2.5', className)}>
      {symbol}
      {tone !== 'white' && word('agora-mot-bleu.png', tone === 'auto' ? 'theme-light' : '')}
      {tone !== 'navy' && word('agora-mot-blanc.png', tone === 'auto' ? 'theme-dark' : '')}
      <span className="sr-only">AGORA</span>
    </span>
  )
}

export type ReferenceIconName = 'agora' | 'charte' | 'debats' | 'le-projet' | 'sources'

/**
 * Icône originale de la charte (REF-04 à REF-08), affichée telle quelle.
 * Son tracé bleu nuit exige un fond clair : en thème sombre, elle repose sur une pastille claire.
 */
export function ReferenceIcon({ name, size = 'md', className }: { name: ReferenceIconName; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const box = { sm: 'size-10 rounded-xl p-1', md: 'size-12 rounded-2xl p-1', lg: 'size-14 rounded-2xl p-1' }[size]
  return (
    <span className={cx('icon-tile grid shrink-0 place-items-center', box, className)}>
      <img src={asset(`icons/${name}.png`)} alt="" width={256} height={256} className="size-full object-contain" />
    </span>
  )
}

/**
 * Photographie éditoriale. Toujours décorative : l'information est portée par le texte voisin,
 * d'où alt="". Jamais utilisée sur un bulletin de vote.
 */
export function EditorialImage({ photo, className, position = 'center', eager, media }: { photo: PhotoId; className?: string; position?: string; eager?: boolean; media?: boolean }) {
  return (
    <img
      src={asset(`photos/${photos[photo].file}`)}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      data-media={media ? '' : undefined}
      className={cx('bg-surface2 object-cover', className)}
      style={{ objectPosition: position }}
    />
  )
}

/**
 * Monogramme 6R, vectorisé d'après la planche d'identité et contrôlé par superposition.
 * Le tracé suit la couleur du texte ; le point central reste indigo.
 */
export function Logo6R({ className, full }: { className?: string; full?: boolean }) {
  const mark = (
    <svg viewBox="0 0 390 348" aria-hidden="true" className={cx('w-auto shrink-0', full ? 'h-14' : className)}>
      <path fill="currentColor" fillRule="evenodd" d="M132.5 0H193.5L125.4 99A124 124 0 1 1 23.9 150.3ZM124.5 150a73 73 0 1 0 0 146a73 73 0 1 0 0-146Z" />
      <path fill="currentColor" d="M221.5 0H265.5A105 105 0 0 1 315.5 197.3L388 346H332L271.5 237V161A56 56 0 0 0 261 49H221.5Z" />
      <circle cx="124.5" cy="223" r="35" fill="var(--accent)" />
    </svg>
  )
  if (!full) return mark
  return (
    <span className={cx('inline-flex flex-col gap-2.5 text-ink', className)}>
      <span className="flex items-center gap-3.5">
        {mark}
        <span className="flex flex-col">
          <span className="text-[1.15rem] leading-[1.08] font-extrabold tracking-tight">6ÈME<br />RÉPUBLIQUE</span>
          <Tricolore className="mt-1.5" />
        </span>
      </span>
      <span className="text-[0.66rem] font-semibold tracking-[0.19em] uppercase">Le laboratoire démocratique</span>
    </span>
  )
}

/** Filet tricolore : un rappel discret, jamais un aplat. */
export function Tricolore({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cx('flex h-[3px] w-20 overflow-hidden rounded-full', className)}>
      <span className="flex-1 bg-[#2f3fd0]" /><span className="flex-1 bg-white ring-1 ring-inset ring-line" /><span className="flex-1 bg-[#e1252d]" />
    </span>
  )
}

/** Motif de cercles entrelacés, points et arche : langage graphique des planches. */
export function Motif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" aria-hidden="true" className={className} fill="none">
      <circle cx="86" cy="80" r="52" fill="var(--lav)" opacity="0.32" /><circle cx="136" cy="80" r="52" fill="var(--lav)" opacity="0.32" />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={196 + (i % 4) * 12} cy={20 + Math.floor(i / 4) * 12} r="1.6" fill="var(--accent)" />)}
    </svg>
  )
}
