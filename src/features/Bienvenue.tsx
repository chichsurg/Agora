import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, Cpu, Euro, GraduationCap, Globe, HeartPulse, Landmark, Leaf, MapPin, Scale, Search, ShieldCheck, Users, X } from 'lucide-react'
import { href, navigate } from '../app/router'
import { actions, useStore } from '../app/store'
import { consultations, dossiers } from '../data/demo'
import { dossierThemes } from '../data/dossiers'
import { initiatives } from '../data/initiatives'
import territoires from '../data/territoires.json'
import { AGES, FREQUENCIES, recommend, SITUATIONS, THEMES, themeLabel, type AgeId, type FrequencyId, type SituationId, type ThemeId } from '../domain/preferences'
import { normalize } from '../domain/search'
import { phase } from '../domain/tally'
import { BrandLogo, EditorialImage } from '../ui/brand'
import { Button, cx, inputClass, Notice } from '../ui/kit'
import { ThemeSegment, ThemeToggle } from '../ui/theme-switch'

// Questionnaire de bienvenue : facultatif, cinq questions, un récapitulatif, un écran d'arrivée.
// Aucune réponse n'est enregistrée avant la validation ; « Quitter » ramène toujours à l'application.
// Seul le mode d'affichage s'applique aussitôt : c'est un réglage visible, conservé même si l'on quitte.

const STEPS = ['Thèmes', 'Territoire', 'Rythme', 'Rappels', 'Vous'] as const
const RECAP = 6, DONE = 7

const ICON: Record<ThemeId, typeof Leaf> = { democratie: Users, institutions: Landmark, territoires: MapPin, education: GraduationCap, environnement: Leaf, economie: Euro, sante: HeartPulse, justice: Scale, numerique: Cpu, europe: Globe }
const deps = territoires.departements as { code: string; nom: string; communes: string[][] }[]
const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? 's' : ''}`

const Tick = ({ on, square }: { on: boolean; square?: boolean }) => (
  <span aria-hidden="true" className={cx('grid size-6 shrink-0 place-items-center border-2 transition-colors', square ? 'rounded-lg' : 'rounded-full', on ? 'border-accent bg-accent text-white' : 'border-ink3')}>
    {on && <Check size={15} strokeWidth={3} className="pop" />}
  </span>
)

function Row({ id, name, type, checked, onChange, label, hint }: { id: string; name: string; type: 'radio' | 'checkbox'; checked: boolean; onChange: () => void; label: string; hint?: string }) {
  return (
    <label htmlFor={id} className={cx('choice flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border-2 px-4 py-3', checked ? 'border-accent bg-soft' : 'border-line bg-surface hover:border-lav')}>
      <input id={id} name={name} type={type} checked={checked} onChange={onChange} className="sr-only" />
      <span className="min-w-0 flex-1"><span className="block font-semibold text-ink">{label}</span>{hint && <span className="block text-sm text-ink2">{hint}</span>}</span>
      <Tick on={checked} square={type === 'checkbox'} />
    </label>
  )
}

/** Réponses courtes et facultatives. Toucher à nouveau une réponse l'enlève. */
function Chips<T extends string>({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly { id: T; label: string }[]; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <div role="group" aria-label={legend} className="flex flex-col gap-2.5">
      <p className="font-semibold text-ink">{legend} <span className="font-normal text-ink3">(facultatif)</span></p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" id={`${name}-${o.id}`} aria-pressed={value === o.id} onClick={() => onChange(value === o.id ? null : o.id)}
            className={cx('press min-h-11 rounded-full border-2 px-4 text-[0.95rem] font-medium', value === o.id ? 'border-accent bg-soft font-semibold text-accentink' : 'border-line bg-surface text-ink2 hover:border-lav')}>{o.label}</button>
        ))}
      </div>
    </div>
  )
}

function Territory({ value, onChange }: { value: string | null; onChange: (code: string | null) => void }) {
  const [q, setQ] = useState('')
  const dep = deps.find((d) => d.code === value)
  const n = normalize(q)
  const hits = useMemo(() => {
    if (!n) return []
    const m = (x: string) => normalize(x).split(' ').some((_, i, w) => w.slice(i).join(' ').startsWith(n))
    const a = deps.filter((d) => m(d.nom) || d.code.toLowerCase().startsWith(n)).map((d) => ({ d, via: '' }))
    const b = deps.flatMap((d) => d.communes.filter((c) => m(c[1])).map((c) => ({ d, via: c[1] })))
    const seen = new Set<string>()
    return [...a, ...b].filter((x) => !seen.has(x.d.code) && !!seen.add(x.d.code)).slice(0, 6)
  }, [n])
  const local = initiatives.filter((i) => i.departement === value).length

  if (dep) return (
    <div className="pop flex items-center gap-4 rounded-2xl border-2 border-accent bg-soft p-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-t-full rounded-b-lg bg-accent text-white"><MapPin size={21} aria-hidden="true" /></span>
      <span className="min-w-0 flex-1"><strong className="block text-lg text-ink">{dep.nom} ({dep.code})</strong><span className="text-sm text-ink2">{local ? `${plural(local, 'initiative')} de démonstration` : 'Aucune initiative pour le moment'}</span></span>
      <button type="button" onClick={() => onChange(null)} aria-label={`Retirer ${dep.nom}`} className="press grid size-11 place-items-center rounded-full text-ink2 hover:bg-surface"><X size={20} aria-hidden="true" /></button>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <label htmlFor="bv-dep" className="mb-1.5 block text-sm font-semibold text-ink">Département, numéro ou commune</label>
        <Search size={18} className="pointer-events-none absolute bottom-4 left-4 text-ink3" aria-hidden="true" />
        <input id="bv-dep" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} className={cx(inputClass, 'min-h-13 rounded-full! pl-11!')} placeholder="31, Haute-Garonne, Toulouse…" />
      </div>
      <div aria-live="polite">
        {n && (hits.length ? (
          <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {hits.map(({ d, via }) => <li key={d.code}><button type="button" onClick={() => { onChange(d.code); setQ('') }} className="flex min-h-13 w-full items-center gap-3 px-4 text-left hover:bg-surface2"><span className="num w-9 font-bold text-accentink">{d.code}</span><span className="font-semibold text-ink">{d.nom}</span>{via && <span className="ml-auto text-sm text-ink3">{via}</span>}</button></li>)}
          </ul>
        ) : <p className="px-1 text-sm text-ink2">Aucun résultat. Essayez le nom ou le numéro du département : seules les principales communes sont reconnues.</p>)}
      </div>
    </div>
  )
}

export function Bienvenue() {
  const { prefs } = useStore()
  const [editing] = useState(prefs.status === 'termine')
  const [step, setStep] = useState(editing ? RECAP : 0)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  /** true : on corrige une réponse depuis le récapitulatif, on y revient ensuite. */
  const [fixing, setFixing] = useState(false)
  const [themes, setThemes] = useState<ThemeId[]>(prefs.themes)
  const [frequency, setFrequency] = useState<FrequencyId | null>(prefs.frequency)
  const [situation, setSituation] = useState<SituationId | null>(prefs.situation)
  const [age, setAge] = useState<AgeId | null>(prefs.age)
  const [territory, setTerritory] = useState<string | null>(prefs.territory)
  const [alerts, setAlerts] = useState(prefs.alerts)
  const pointer = useRef(false)
  const timer = useRef(0)
  const dep = deps.find((d) => d.code === territory)
  const under15 = age === 'moins-15'
  const now = new Date()
  const open = consultations.filter((c) => phase(c, now) === 'ouverte' && c.themes.some((t) => themes.includes(t)))
  const docs = dossiers.filter((d) => dossierThemes[d.id]?.some((t) => themes.includes(t)))

  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('page-title')?.focus({ preventScroll: true })
    return () => clearTimeout(timer.current)
  }, [step])

  const go = (to: number) => { setDir(to < step ? 'prev' : 'next'); setStep(to) }
  const next = () => { if (fixing) { setFixing(false); go(RECAP) } else go(step + 1) }
  const leave = () => {
    actions.skipOnboarding()
    navigate(editing ? href('profil') : href('accueil'))
  }
  const save = () => { actions.savePreferences({ themes, frequency, situation, age, territory, alerts }); go(DONE) }
  /** « Passer » : avance sans garder de réponse à la question affichée. */
  const skip = () => {
    if (step === 1) setThemes([])
    if (step === 2) setTerritory(null)
    if (step === 3) setFrequency(null)
    if (step === 4) setAlerts({ closing: false, results: false, territory: false })
    if (step === 5) { setSituation(null); setAge(null) }
    next()
  }

  const shell = (children: ReactNode, actionsBar?: ReactNode) => (
    <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-2xl flex-col gap-6 pt-1 lg:pt-4">
      <div className="flex items-center justify-between gap-2">
        <BrandLogo variant="row" />
        <span className="flex items-center"><ThemeToggle className="text-ink2 hover:bg-surface2" />
          {step !== DONE && <Button tone="ghost" className="px-3 text-sm" onClick={leave}>{editing ? 'Annuler' : 'Quitter'}</Button>}</span>
      </div>
      {step >= 1 && step <= 5 && (
        <div className="flex flex-col gap-2">
          <p className="flex justify-between text-sm font-semibold text-ink2"><span id="progress-label">Question {step} sur {STEPS.length}</span><span className="font-medium text-ink3">{STEPS[step - 1]}</span></p>
          <div role="progressbar" aria-labelledby="progress-label" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step} className="grid grid-cols-5 gap-1.5">
            {STEPS.map((x, i) => <span key={x} className="h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full origin-left rounded-full bg-accent transition-transform duration-500 ease-out" style={{ transform: `scaleX(${i < step ? 1 : 0})` }} /></span>)}
          </div>
        </div>
      )}
      <div key={step} data-dir={dir} className="step flex flex-1 flex-col gap-6">{children}</div>
      {actionsBar && <div className="action-bar focus-bar -mx-4 mt-auto flex items-center gap-2.5 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">{actionsBar}</div>}
    </div>
  )
  const title = (text: string, intro: string) => (
    <header className="flex flex-col gap-2">
      <h1 id="page-title" tabIndex={-1} className="font-serif text-[1.9rem] leading-[1.1] font-medium text-ink outline-none sm:text-[2.4rem]">{text}</h1>
      <p className="max-w-[58ch] text-ink2">{intro}</p>
    </header>
  )

  if (step === 0) return shell(
    <div className="grid flex-1 items-center gap-7 sm:grid-cols-[1fr_15rem]">
      <div className="relative order-first h-52 overflow-hidden rounded-t-full rounded-b-3xl sm:order-last sm:h-96"><EditorialImage photo="arche-citoyens" eager className="size-full" position="75% 50%" /></div>
      <div className="flex flex-col gap-5">
        {title('Un AGORA qui vous ressemble.', 'Cinq questions pour mettre en avant les sujets qui vous intéressent. Tout est facultatif et modifiable.')}
        <ul className="flex flex-col gap-2.5 text-[0.97rem] text-ink2">
          {['Vos réponses restent sur cet appareil.', 'Vos votes ne servent jamais aux recommandations.', 'Tous les contenus restent accessibles, quoi que vous répondiez.'].map((t) => (
            <li key={t} className="flex items-start gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-accentink" aria-hidden="true" />{t}</li>
          ))}
        </ul>
        <div className="flex flex-col gap-2.5">
          <Button className="h-13" onClick={() => go(1)}>Commencer <ArrowRight size={18} aria-hidden="true" /></Button>
          <Button tone="ghost" className="h-13" onClick={leave}>Passer et découvrir AGORA</Button>
        </div>
      </div>
    </div>,
  )

  if (step === RECAP) {
    const rows: [string, string, number][] = [
      ['Thèmes', themes.length ? themes.map(themeLabel).join(', ') : 'Aucun thème choisi', 1],
      ['Territoire', dep ? `${dep.nom} (${dep.code})` : 'France entière', 2],
      ['Rythme', FREQUENCIES.find((f) => f.id === frequency)?.label ?? 'Non précisé', 3],
      ['Rappels', [alerts.closing && 'clôtures', alerts.results && 'résultats', alerts.territory && 'territoire'].filter(Boolean).join(', ') || 'Aucun', 4],
      ['Vous', under15 ? 'Non enregistré' : [SITUATIONS.find((x) => x.id === situation)?.label, AGES.find((x) => x.id === age)?.label].filter(Boolean).join(', ') || 'Non précisé', 5],
    ]
    return shell(
      <>
        {title(editing ? 'Vos préférences' : 'Vérifiez vos réponses', editing ? 'Touchez une ligne pour la modifier, puis enregistrez.' : 'Rien n’est enregistré tant que vous n’avez pas validé.')}
        <ul className="flex flex-col divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
          {rows.map(([label, value, target]) => (
            <li key={label}><button type="button" aria-label={`Modifier : ${label}, ${value}`} onClick={() => { setFixing(true); go(target) }} className="flex min-h-18 w-full items-center gap-3 px-5 py-3 text-left hover:bg-surface2">
              <span className="min-w-0 flex-1"><span className="block text-sm text-ink3">{label}</span><span className="block font-semibold text-ink">{value}</span></span>
              <span className="text-sm font-semibold text-accentink">Modifier</span>
            </button></li>
          ))}
        </ul>
        <Notice>Ces préférences restent sur cet appareil, à part de vos votes. AGORA n'envoie aucune notification.</Notice>
      </>,
      <>{!editing && <Button tone="secondary" aria-label="Retour" className="px-4" onClick={() => go(5)}><ArrowLeft size={18} aria-hidden="true" /></Button>}<Button className="flex-1 lg:flex-none lg:px-10" onClick={save}>Enregistrer mes préférences</Button></>,
    )
  }

  if (step === DONE) {
    const c = recommend(consultations, { status: 'termine', themes, frequency }, now).forYou[0]?.consultation
    const cards = [
      c && { kind: 'Consultation ouverte', title: c.question, photo: c.photo ?? ('fronton' as const), to: href('consultation', c.id) },
      docs[0] && frequency !== 'aucune' && { kind: 'Dossier', title: docs[0].title, photo: docs[0].photo, to: href('dossier', docs[0].id) },
      dep && initiatives.some((i) => i.departement === territory) && { kind: 'Votre territoire', title: `Les initiatives en ${dep.nom}`, photo: 'ville' as const, to: href('carte') },
    ].filter((x) => !!x)
    return shell(
      <div className="flex flex-1 flex-col justify-center gap-6">
        <svg viewBox="0 0 96 80" aria-hidden="true" className="h-24 self-start text-accent"><path pathLength={1} className="seal-arch" d="M16 74V40a32 32 0 0 1 64 0v34" fill="none" stroke="currentColor" strokeWidth="13" /></svg>
        {title('Votre AGORA est prêt.', cards.length ? 'Par où souhaitez-vous commencer ?' : 'Vous verrez tous les sujets de la même façon. Vous pourrez changer d’avis depuis votre profil.')}
        <ul className="flex flex-col gap-3">
          {cards.map((x) => <li key={x.to}><a href={x.to} className="lift flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 shadow-card"><EditorialImage photo={x.photo} className="size-18 shrink-0 rounded-xl" /><span className="min-w-0 flex-1"><span className="block text-sm text-ink3">{x.kind}</span><span className="font-semibold text-ink">{x.title}</span></span><ArrowRight size={18} className="shrink-0 text-accentink" aria-hidden="true" /></a></li>)}
        </ul>
        <Button className="h-13 self-stretch sm:self-start sm:px-10" onClick={() => navigate(editing ? href('profil') : href('accueil'))}>{editing ? 'Revenir à mon profil' : 'Entrer dans AGORA'}</Button>
      </div>,
    )
  }

  /** Au doigt ou à la souris, choisir suffit pour avancer. Au clavier, rien ne bouge sans « Continuer ». */
  const pickFrequency = (f: FrequencyId) => {
    setFrequency(f)
    if (pointer.current) { clearTimeout(timer.current); timer.current = window.setTimeout(next, 380) }
    pointer.current = false
  }

  return shell(
    <>
      {step === 1 && (
        <>
          {title('Quels sujets vous intéressent ?', 'Choisissez-en autant que vous voulez.')}
          <div role="group" aria-label="Thèmes" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {THEMES.map((t) => {
              const on = themes.includes(t.id), Icon = ICON[t.id]
              return (
                <label key={t.id} htmlFor={`theme-${t.id}`} className={cx('choice relative flex min-h-28 cursor-pointer flex-col justify-between gap-3 rounded-2xl border-2 p-3.5', on ? 'border-accent bg-soft' : 'border-line bg-surface hover:border-lav')}>
                  <input id={`theme-${t.id}`} type="checkbox" checked={on} onChange={() => setThemes(on ? themes.filter((x) => x !== t.id) : [...themes, t.id])} className="sr-only" />
                  <span className="flex items-start justify-between"><span aria-hidden="true" className={cx('grid size-10 place-items-center rounded-t-full rounded-b-md transition-colors', on ? 'bg-accent text-white' : 'bg-surface2 text-accentink')}><Icon size={19} /></span><Tick on={on} square /></span>
                  <span className="text-[0.95rem] leading-tight font-semibold text-ink">{t.label}</span>
                </label>
              )
            })}
          </div>
          <p aria-live="polite" className="text-sm text-ink2">{themes.length === 0 ? 'Aucun thème choisi : tous les sujets vous seront présentés.' : open.length + docs.length === 0 ? 'Aucun contenu sur ces thèmes pour le moment. Ils seront suivis dès qu’un sujet paraîtra.' : `Disponible dès maintenant : ${[open.length && plural(open.length, 'consultation'), docs.length && plural(docs.length, 'dossier')].filter(Boolean).join(' et ')}.`}</p>
        </>
      )}
      {step === 2 && (
        <>{title('Quel territoire voulez-vous suivre ?', 'Le département suffit. Il sert à signaler les initiatives proches ; aucune adresse n’est demandée.')}<Territory value={territory} onChange={setTerritory} />{!territory && <p className="text-sm text-ink2">Sans réponse, vous suivez la France entière.</p>}</>
      )}
      {step === 3 && (
        <>
          {title('À quel rythme découvrir des consultations ?', 'Ce choix règle le nombre de consultations mises en avant sur votre accueil.')}
          <div role="radiogroup" aria-label="Rythme" className="flex flex-col gap-2.5" onPointerDown={() => { pointer.current = true }} onKeyDown={() => { pointer.current = false }}>
            {FREQUENCIES.map((f) => <Row key={f.id} id={`freq-${f.id}`} name="frequency" type="radio" label={f.label} hint={f.hint} checked={frequency === f.id} onChange={() => pickFrequency(f.id)} />)}
          </div>
        </>
      )}
      {step === 4 && (
        <>
          {title('Quels rappels et quel affichage ?', 'Les rappels apparaissent dans l’application seulement : ni courriel, ni SMS, ni notification.')}
          <div role="group" aria-label="Rappels" className="flex flex-col gap-2.5">
            {([['closing', 'Clôture proche', 'Une consultation suivie se termine dans 14 jours ou moins.'], ['results', 'Résultats disponibles', 'Une consultation suivie est close.'], ['territory', 'Mon territoire', dep ? `Des initiatives existent en ${dep.nom}.` : 'Utile si vous choisissez un département.']] as const).map(([k, label, hint]) => (
              <Row key={k} id={`alert-${k}`} name="alerts" type="checkbox" label={label} hint={hint} checked={alerts[k]} onChange={() => setAlerts({ ...alerts, [k]: !alerts[k] })} />
            ))}
          </div>
          <div className="flex flex-col gap-2.5"><h2 className="font-semibold text-ink">Mode d'affichage</h2><ThemeSegment name="Mode d'affichage" /></div>
        </>
      )}
      {step === 5 && (
        <>
          {title('Un mot sur vous ?', 'Ces réponses ne servent à aucun calcul aujourd’hui. Dans une version connectée, elles serviraient à des statistiques globales, avec votre accord.')}
          <Chips legend="Votre situation" name="situation" options={SITUATIONS} value={situation} onChange={setSituation} />
          <Chips legend="Votre tranche d’âge" name="age" options={AGES} value={age} onChange={setAge} />
          <div aria-live="polite">
            {under15 && <Notice title="Nous n'enregistrerons pas ces réponses">Pour les moins de 15 ans, AGORA ne conserve ni l'âge ni la situation. Vous pouvez lire tous les dossiers librement. Pour participer, parlez-en avec un parent ou un enseignant.</Notice>}
          </div>
        </>
      )}
    </>,
    <>
      {!fixing && <Button tone="secondary" aria-label="Retour" className="px-4" onClick={() => go(step - 1)}><ArrowLeft size={18} aria-hidden="true" /></Button>}
      <Button tone="ghost" onClick={skip}>{fixing ? 'Effacer' : 'Passer'}</Button>
      <Button className="flex-1" onClick={next}>{fixing ? 'Valider' : 'Continuer'} {!fixing && <ArrowRight size={17} aria-hidden="true" />}</Button>
    </>,
  )
}
