import type { Alerts } from './preferences'
import { daysLeft, phase } from './tally'
import type { Consultation, Initiative } from './types'

export interface Alert { id: string; title: string; text: string; to: { name: 'consultation'; id: string } | { name: 'carte' } }

/**
 * Rappels calculés dans l'application, à partir des consultations suivies et du territoire choisi.
 * Ne reçoit ni les votes ni les arguments : un rappel ne dépend jamais d'une opinion.
 */
export function buildAlerts(input: { consultations: Consultation[]; followed: string[]; initiatives: Initiative[]; territory: string | null; alerts: Alerts; now: Date }): Alert[] {
  const { consultations, followed, initiatives, territory, alerts, now } = input
  const out: Alert[] = []
  for (const c of consultations.filter((x) => followed.includes(x.id))) {
    const ph = phase(c, now)
    const left = daysLeft(c.closesAt, now)
    if (ph === 'ouverte' && alerts.closing && left <= 14)
      out.push({ id: `cloture-${c.id}`, title: `Clôture dans ${left} jour${left > 1 ? 's' : ''}`, text: c.question, to: { name: 'consultation', id: c.id } })
    if (ph === 'close' && alerts.results)
      out.push({ id: `resultat-${c.id}`, title: 'Résultat disponible', text: c.question, to: { name: 'consultation', id: c.id } })
  }
  if (territory && alerts.territory) {
    const n = initiatives.filter((i) => i.departement === territory).length
    if (n > 0) out.push({ id: `territoire-${territory}-${n}`, title: 'Votre territoire', text: `${n} initiative${n > 1 ? 's' : ''} dans le département ${territory}.`, to: { name: 'carte' } })
  }
  return out
}
