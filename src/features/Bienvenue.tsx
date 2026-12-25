import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { href, navigate } from '../app/router'
import { actions, useStore } from '../app/store'
import { AGES, FREQUENCIES, SITUATIONS, THEMES, themeLabel, type AgeId, type FrequencyId, type SituationId, type ThemeId } from '../domain/preferences'
import { defaultAlerts } from '../domain/preferences'
import territoires from '../data/territoires.json'
import { BrandLogo } from '../ui/brand'
import { Button, cx, Field, inputClass, Notice } from '../ui/kit'

// Questionnaire de bienvenue : facultatif, cinq écrans courts, un récapitulatif.
// Rien n'est enregistré avant la validation finale ; « Quitter » ramène toujours à l'application.

const STEPS = ['Thèmes', 'Rythme', 'Territoire', 'Rappels', 'Vous'] as const

function Option({ id, name, type, checked, onChange, label, hint }: { id: string; name: string; type: 'radio' | 'checkbox'; checked: boolean; onChange: () => void; label: string; hint?: string }) {
  return (
    <label htmlFor={id} className={cx('choice flex min-h-13 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5', checked ? 'border-accent bg-soft' : 'border-line bg-surface hover:bg-surface2')}>
      <input id={id} name={name} type={type} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden="true" className={cx('grid size-6 shrink-0 place-items-center border-2', type === 'radio' ? 'rounded-full' : 'rounded-lg', checked ? 'border-accent bg-accent text-white' : 'border-ink3')}>
        {checked && <Check size={15} strokeWidth={3} />}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink">{label}</span>
        {hint && <span className="block text-sm text-ink2">{hint}</span>}
      </span>
    </label>
  )
}

export function Bienvenue() {
  const { prefs } = useStore()
  const editing = prefs.status === 'termine'
  const [step, setStep] = useState(editing ? 1 : 0)
  const [themes, setThemes] = useState<ThemeId[]>(prefs.themes)
  const [frequency, setFrequency] = useState<FrequencyId | null>(prefs.frequency)
  const [situation, setSituation] = useState<SituationId | null>(prefs.situation)
  const [age, setAge] = useState<AgeId | null>(prefs.age)
  const [territory, setTerritory] = useState<string | null>(prefs.territory)
  const [alerts, setAlerts] = useState(prefs.alerts)
  const depName = territoires.departements.find((d) => d.code === territory)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('page-title')?.focus({ preventScroll: true })
  }, [step])

  const leave = () => {
    actions.skipOnboarding()
    navigate(editing ? href('profil') : href('accueil'))
  }
  const save = () => {
    actions.savePreferences({ themes, frequency, situation, age, territory, alerts })
    navigate(editing ? href('profil') : href('accueil'))
  }
  /** « Passer » : avance sans garder de réponse à la question affichée. */
  const skip = () => {
    if (step === 1) setThemes([])
    if (step === 2) setFrequency(null)
    if (step === 3) setTerritory(null)
    if (step === 4) setAlerts(defaultAlerts())
    if (step === 6) { setSituation(null); setAge(null) }
    setStep(step + 1)
  }
  const under15 = age === 'moins-15'

  const shell = (children: ReactNode) => (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 pt-2 lg:pt-6">
      <div className="flex items-center justify-between gap-3">
        <BrandLogo variant="row" />
        <Button tone="ghost" className="min-h-11 px-3 text-sm" onClick={leave}>{editing ? 'Annuler' : 'Quitter le questionnaire'}</Button>
      </div>
      {children}
    </div>
  )

  if (step === 0) {
    return shell(
      <>
        <header className="flex flex-col gap-3">
          <p className="eyebrow text-accentink">Bienvenue</p>
          <h1 id="page-title" tabIndex={-1} className="font-serif text-[2rem] leading-[1.1] font-medium text-ink outline-none sm:text-4xl">Quels sujets vous intéressent ?</h1>
          <p className="text-ink2">Cinq écrans courts pour mettre en avant les consultations qui vous concernent. Ce questionnaire est facultatif : vous pouvez le passer, y revenir ou effacer vos réponses à tout moment.</p>
        </header>
        <ul className="flex flex-col gap-3 text-[0.97rem] text-ink2">
          {[
            'Vos réponses restent sur cet appareil. Rien n’est envoyé à un serveur.',
            'Vos recommandations dépendent des thèmes que vous cochez, jamais de vos votes.',
            'Toutes les consultations restent accessibles, quelles que soient vos réponses.',
          ].map((t) => (
            <li key={t} className="flex items-start gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-accentink" aria-hidden="true" />{t}</li>
          ))}
        </ul>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button className="press h-13 px-7" onClick={() => setStep(1)}>Commencer <ArrowRight size={18} aria-hidden="true" /></Button>
          <Button tone="secondary" className="press h-13 px-7" onClick={leave}>Passer et découvrir AGORA</Button>
        </div>
      </>,
    )
  }

  if (step === 6) {
    const rows: [string, string, number][] = [
      ['Thèmes', themes.length ? themes.map(themeLabel).join(', ') : 'Aucun thème choisi', 1],
      ['Rythme', FREQUENCIES.find((f) => f.id === frequency)?.label ?? 'Non précisé', 2],
      ['Territoire', depName ? `${depName.nom} (${depName.code})` : 'France entière', 3],
      ['Rappels', [alerts.closing && 'clôtures', alerts.results && 'résultats', alerts.territory && 'territoire'].filter(Boolean).join(', ') || 'Aucun', 4],
      ['Situation', under15 ? 'Non enregistrée' : SITUATIONS.find((x) => x.id === situation)?.label ?? 'Non précisée', 5],
      ['Âge', under15 ? 'Non enregistré' : AGES.find((x) => x.id === age)?.label ?? 'Non précisé', 5],
    ]
    return shell(
      <>
        <header className="flex flex-col gap-2">
          <p className="eyebrow text-accentink">Récapitulatif</p>
          <h1 id="page-title" tabIndex={-1} className="font-serif text-[2rem] leading-[1.1] font-medium text-ink outline-none">Vérifiez vos réponses</h1>
          <p className="text-ink2">Rien n'est enregistré tant que vous n'avez pas validé.</p>
        </header>
        <dl className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
          {rows.map(([label, value, target]) => (
            <div key={label} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <dt className="text-sm text-ink3">{label}</dt>
                <dd className="font-semibold text-ink">{value}</dd>
              </div>
              <Button tone="ghost" className="min-h-11 shrink-0 px-3 text-sm" onClick={() => setStep(target)} aria-label={`Modifier : ${label}`}>Modifier</Button>
            </div>
          ))}
        </dl>
        <Notice>
          Ces préférences sont enregistrées sur cet appareil uniquement, à part de vos votes. AGORA n'envoie aucune notification : le rythme choisi règle seulement le nombre de consultations mises en avant.
        </Notice>
        <div className="action-bar -mx-4 flex gap-2.5 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
          <Button tone="secondary" className="press" onClick={() => setStep(5)}><ArrowLeft size={17} aria-hidden="true" /> Retour</Button>
          <Button className="press flex-1" onClick={save}>Enregistrer mes préférences</Button>
        </div>
      </>,
    )
  }

  const titles = [
    '',
    'Quels thèmes vous intéressent ?',
    'À quel rythme souhaitez-vous découvrir des consultations ?',
    'Quel territoire souhaitez-vous suivre ?',
    'Quels rappels voulez-vous voir ?',
    'Souhaitez-vous préciser votre situation ?',
  ]
  const intros = [
    '',
    'Choisissez-en autant que vous voulez. Ils servent à composer votre espace « Pour vous ».',
    'C’est une préférence d’affichage. AGORA n’envoie aucune notification.',
    'Votre département suffit : aucune adresse n’est demandée. Il sert à signaler les initiatives proches.',
    'Ils s’affichent dans l’application seulement. AGORA n’envoie ni courriel, ni SMS, ni notification.',
    'Entièrement facultatif. Aujourd’hui, ces deux réponses ne servent à aucun calcul : elles restent sur cet appareil. Dans une version connectée, elles serviraient seulement à des statistiques globales, avec votre accord.',
  ]

  return shell(
    <>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-ink2" id="progress-label">Étape {step} sur {STEPS.length} · {STEPS[step - 1]}</p>
        <div role="progressbar" aria-labelledby="progress-label" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step} className="grid grid-cols-5 gap-1.5">
          {STEPS.map((s, i) => <span key={s} className={cx('h-1.5 rounded-full', i < step ? 'bg-accent' : 'bg-line')} />)}
        </div>
      </div>

      <fieldset className="flex flex-col gap-4">
        <legend className="contents">
          <h1 id="page-title" tabIndex={-1} className="font-serif text-[1.75rem] leading-[1.15] font-medium text-ink outline-none sm:text-3xl">{titles[step]}</h1>
        </legend>
        <p className="text-ink2">{intros[step]}</p>

        {step === 1 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {THEMES.map((t) => (
              <Option key={t.id} id={`theme-${t.id}`} name="themes" type="checkbox" label={t.label} checked={themes.includes(t.id)}
                onChange={() => setThemes(themes.includes(t.id) ? themes.filter((x) => x !== t.id) : [...themes, t.id])} />
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col gap-2.5">
            {FREQUENCIES.map((f) => <Option key={f.id} id={`freq-${f.id}`} name="frequency" type="radio" label={f.label} hint={f.hint} checked={frequency === f.id} onChange={() => setFrequency(f.id)} />)}
          </div>
        )}
        {step === 3 && (
          <Field id="bv-dep" label="Département">
            <select id="bv-dep" className={cx(inputClass, 'min-h-13')} value={territory ?? ''} onChange={(e) => setTerritory(e.target.value || null)}>
              <option value="">France entière</option>
              {territoires.departements.map((d) => <option key={d.code} value={d.code}>{d.code} · {d.nom}</option>)}
            </select>
          </Field>
        )}
        {step === 4 && (
          <div className="flex flex-col gap-2.5">
            {([['closing', 'Clôture proche', 'Une consultation que vous suivez se termine dans 14 jours ou moins.'], ['results', 'Résultats disponibles', 'Une consultation que vous suivez est close.'], ['territory', 'Mon territoire', 'Des initiatives existent dans votre département.']] as const).map(([k, label, hint]) => (
              <Option key={k} id={`alert-${k}`} name="alerts" type="checkbox" label={label} hint={hint} checked={alerts[k]} onChange={() => setAlerts({ ...alerts, [k]: !alerts[k] })} />
            ))}
          </div>
        )}
        {step === 5 && (
          <>
            <Field id="bv-situation" label="Secteur ou situation (facultatif)">
              <select id="bv-situation" className={cx(inputClass, 'min-h-13')} value={situation ?? ''} onChange={(e) => setSituation((e.target.value || null) as SituationId | null)}>
                <option value="">Je préfère ne pas répondre</option>{SITUATIONS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
            </Field>
            <Field id="bv-age" label="Tranche d’âge (facultatif)">
              <select id="bv-age" className={cx(inputClass, 'min-h-13')} value={age ?? ''} onChange={(e) => setAge((e.target.value || null) as AgeId | null)}>
                <option value="">Je préfère ne pas répondre</option>{AGES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
            </Field>
            <div aria-live="polite">
              {under15 && (
                <Notice title="Nous n'enregistrerons pas cette réponse">
                  Pour les moins de 15 ans, AGORA ne conserve ni l'âge ni la situation. Vous pouvez lire tous les dossiers librement. Pour participer, parlez-en avec un parent ou un enseignant.
                </Notice>
              )}
              {age === '15-17' && (
                <Notice title="Bon à savoir">
                  Les consultations AGORA sont indicatives et n'ont aucune valeur officielle. Aucune autre information ne vous est demandée.
                </Notice>
              )}
            </div>
          </>
        )}
      </fieldset>

      <div className="action-bar -mx-4 flex items-center gap-2.5 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
        <Button tone="secondary" className="press" onClick={() => setStep(step - 1)} disabled={editing && step === 1}><ArrowLeft size={17} aria-hidden="true" /> Retour</Button>
        <Button tone="ghost" className="press" onClick={skip}>Passer</Button>
        <Button className="press flex-1" onClick={() => setStep(step + 1)}>Continuer <ArrowRight size={17} aria-hidden="true" /></Button>
      </div>
    </>,
  )
}
