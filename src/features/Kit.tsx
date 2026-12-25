import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Copy, Pause, Play } from 'lucide-react'
import { PostSvg, type Post } from '../social/PostSvg'
import { carousel, reel, singles } from '../social/posts'
import { Badge, Banner, Button, cx, Field, inputClass, Notice, Section } from '../ui/kit'

/** Lecteur du Reel : enchaîne les scènes à leur durée réelle, sans lecture automatique. */
function ReelPlayer({ scenes }: { scenes: Post[] }) {
  const [i, setI] = useState(0)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => { if (i < scenes.length - 1) setI(i + 1); else { setOn(false); setI(0) } }, (scenes[i].seconds ?? 5) * 1000)
    return () => clearTimeout(t)
  }, [on, i, scenes])
  return (
    <div className="mx-auto flex w-full max-w-[19rem] flex-col gap-3">
      <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-card">
        <div key={scenes[i].id} className="reel-scene"><PostSvg post={scenes[i]} className="block h-auto w-full" /></div>
        <div className="absolute inset-x-4 top-4 flex gap-1.5" aria-hidden="true">{scenes.map((s, k) => <span key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-lav/40"><span key={`${on}${i}`} className={cx('block h-full bg-accent', k < i ? 'w-full' : k > i ? 'w-0' : on ? 'reel-bar' : 'w-0')} style={{ animationDuration: `${s.seconds}s` }} /></span>)}</div>
      </div>
      <div className="flex items-center justify-between">
        <Button tone="secondary" aria-label="Scène précédente" disabled={i === 0} onClick={() => setI(i - 1)}><ChevronLeft size={18} aria-hidden="true" /></Button>
        <Button onClick={() => setOn(!on)}>{on ? <><Pause size={16} aria-hidden="true" /> Pause</> : <><Play size={16} aria-hidden="true" /> Lire ({scenes.reduce((n, s) => n + (s.seconds ?? 0), 0)} s)</>}</Button>
        <Button tone="secondary" aria-label="Scène suivante" disabled={i === scenes.length - 1} onClick={() => setI(i + 1)}><ChevronRight size={18} aria-hidden="true" /></Button>
      </div>
    </div>
  )
}

export function Kit() {
  const all = [...carousel, ...reel, ...singles]
  const [posts, setPosts] = useState(all)
  const [sel, setSel] = useState('c1')
  const [copied, setCopied] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const post = posts.find((p) => p.id === sel)!
  const edit = (patch: Partial<Post>) => { setCopied(false); setPosts(posts.map((p) => (p.id === sel ? { ...p, ...patch } : p))) }
  const pick = (id: string) => { setSel(id); setCopied(false); document.getElementById('kit-edit')?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
  const group = (list: Post[]) => posts.filter((p) => list.some((l) => l.id === p.id))

  async function copy() {
    const svg = stage.current?.querySelector('svg')
    if (!svg) return
    try {
      // Les images sont incorporées : le SVG copié s'ouvre seul dans un logiciel de dessin.
      const out = svg.cloneNode(true) as SVGSVGElement
      for (const img of out.querySelectorAll('image')) {
        const blob = await (await fetch(img.getAttribute('href')!)).blob()
        img.setAttribute('href', await new Promise<string>((ok) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.readAsDataURL(blob) }))
      }
      await navigator.clipboard.writeText(new XMLSerializer().serializeToString(out)); setCopied(true) } catch { setCopied(false) }
  }

  const strip = (list: Post[], numbered?: boolean) => (
    <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
      {group(list).map((p, i) => (
        <li key={p.id} className="w-44 shrink-0 snap-start sm:w-52"><button type="button" aria-pressed={sel === p.id} onClick={() => pick(p.id)} className={cx('lift block w-full overflow-hidden rounded-2xl border-2', sel === p.id ? 'border-accent' : 'border-line')}><PostSvg post={{ ...p, id: `v-${p.id}` }} page={numbered ? `${i + 1}/${list.length}` : undefined} className="block h-auto w-full" /></button></li>
      ))}
    </ul>
  )

  return (
    <>
      <Banner photo="colonnade" position="30% 50%" eyebrow="Kit éditorial" title="Réseaux sociaux" intro="Des modèles Instagram à modifier ici, puis à reprendre dans un logiciel de dessin."><div><Badge tone="sand">Exemples de démonstration</Badge></div></Banner>

      <section id="kit-edit" aria-label="Éditeur" className="grid scroll-mt-20 gap-6 rounded-3xl border border-line bg-surface p-4 shadow-card sm:p-7 md:grid-cols-[minmax(0,20rem)_1fr]">
        <div ref={stage} className="self-start overflow-hidden rounded-2xl border border-line"><PostSvg post={post} className="block h-auto w-full" /></div>
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-ink3">Format {post.format} · {post.format === '4:5' ? '1080 × 1350' : '1080 × 1920'} px</p>
          <Field id="k-tag" label="Rubrique"><input id="k-tag" className={inputClass} maxLength={24} value={post.tag} onChange={(e) => edit({ tag: e.target.value })} /></Field>
          <Field id="k-title" label="Titre"><textarea id="k-title" rows={2} className={inputClass} maxLength={90} value={post.title} onChange={(e) => edit({ title: e.target.value })} /></Field>
          <Field id="k-body" label="Contenu" hint={post.layout === 'comparaison' ? 'Une ligne par argument, sous la forme : pour | contre' : post.layout === 'chiffres' ? 'Une ligne par donnée, sous la forme : libellé | valeur' : 'Une ligne par idée.'}><textarea id="k-body" rows={5} className={inputClass} value={post.body.join('\n')} onChange={(e) => edit({ body: e.target.value.split('\n') })} /></Field>
          <Field id="k-note" label="Source ou mention"><input id="k-note" className={inputClass} maxLength={60} value={post.note ?? ''} placeholder="Exemple de démonstration" onChange={(e) => edit({ note: e.target.value || undefined })} /></Field>
          <div className="flex flex-wrap gap-2"><Button onClick={copy}><Copy size={16} aria-hidden="true" /> {copied ? 'SVG copié' : 'Copier le SVG'}</Button><Button tone="ghost" onClick={() => edit(all.find((p) => p.id === sel)!)}>Rétablir l'exemple</Button></div>
          <p className="text-sm text-ink3">Les modifications ne sont pas enregistrées. Rien n'est publié depuis cette page.</p>
        </div>
      </section>

      <Section id="k-car" title="Carrousel 4:5, six pages">{strip(carousel, true)}</Section>
      <Section id="k-reel" title="Reel 9:16, cinq scènes">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <ReelPlayer scenes={group(reel)} />
          <ol className="flex flex-col divide-y divide-line">{[['Accroche', 'Une image forte et un titre court.'], ['Explication', 'Une idée principale, sous-titrée.'], ['Illustration', 'Un chiffre sourcé ou un exemple.'], ['Question ouverte', 'Trois réponses à égalité, sans réponse attendue.'], ['Outro', 'Logo, signature et invitation.']].map(([t, d], i) => <li key={t} className="flex gap-4 py-3"><span className="num font-serif text-2xl text-accentink">{i + 1}</span><span><strong className="block text-ink">{t} <span className="num font-medium text-ink3">· {reel[i].seconds} s</span></strong><span className="text-ink2">{d}</span></span></li>)}</ol>
        </div>
        {strip(reel)}
      </Section>
      <Section id="k-one" title="Citation, infographie, sujet et story">{strip(singles)}</Section>
      <Notice title="Ton éditorial">Pédagogique, posé, sourcé, ouvert à la contradiction. Pas de chiffre sans source, pas de visage présenté comme celui d'un participant réel, pas de statistique d'audience inventée.</Notice>
    </>
  )
}
