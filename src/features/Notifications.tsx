import { useEffect } from 'react'
import { BellRing } from 'lucide-react'
import { href } from '../app/router'
import { actions, useStore } from '../app/store'
import { consultations } from '../data/demo'
import { initiatives } from '../data/initiatives'
import { buildAlerts, type Alert } from '../domain/alerts'
import { Empty, LinkButton, Notice, PageHeader } from '../ui/kit'

export function useAlerts(): { all: Alert[]; unread: Alert[] } {
  const s = useStore()
  const all = buildAlerts({ consultations, followed: s.followed, initiatives, territory: s.prefs.territory, alerts: s.prefs.alerts, now: new Date() })
  return { all, unread: all.filter((a) => !s.readAlerts.includes(a.id)) }
}

export function Notifications() {
  const { all } = useAlerts()
  // Lus en quittant la page : la pastille disparaît sans action supplémentaire.
  useEffect(() => () => actions.readAlerts(all.map((a) => a.id)), [all.map((a) => a.id).join()]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <PageHeader eyebrow="Votre espace" title="Rappels" intro="Les consultations que vous suivez et l'activité de votre territoire." />
      {all.length ? (
        <ul className="flex flex-col gap-3">
          {all.map((a) => (
            <li key={a.id}>
              <a href={a.to.name === 'carte' ? href('carte') : href('consultation', a.to.id)} className="lift flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-accentink"><BellRing size={20} aria-hidden="true" /></span>
                <span><strong className="block text-ink">{a.title}</strong><span className="text-ink2">{a.text}</span></span>
              </a>
            </li>
          ))}
        </ul>
      ) : <Empty>Aucun rappel. Suivez une consultation ou choisissez votre département pour en recevoir ici.</Empty>}
      <div className="flex flex-wrap gap-2"><LinkButton href={href('consultations')}>Voir les consultations</LinkButton><LinkButton tone="secondary" href={href('bienvenue')}>Régler mes rappels</LinkButton></div>
      <Notice>Ces rappels s'affichent dans l'application seulement. AGORA n'envoie ni courriel, ni SMS, ni notification sur votre téléphone. Ils ne tiennent jamais compte de vos votes.</Notice>
    </>
  )
}
