// Modèle du projet 6ÈME RÉPUBLIQUE : piliers, registre des décisions, parcours d'une loi.
// Types et règles seulement. Les contenus sont dans data/projet.ts.
import type { Tally } from './types'

export type PillarId = 'regalien' | 'fondations' | 'infrastructures' | 'democratie' | 'environnement'

export interface Pillar {
  id: PillarId
  num: number
  title: string
  short: string
  summary: string
  fields: string[]
  /** Questions que le pilier doit instruire. Formulées sans présumer la réponse. */
  questions: string[]
  /** Profils à solliciter pour obtenir des avis contradictoires. Aucun nom n'est avancé. */
  expertise: string[]
}

/**
 * - validee : règle retenue par le fondateur pour le modèle 6ÈME RÉPUBLIQUE ;
 * - hypothese : piste de travail, modifiable ;
 * - ouverte : question à arbitrer, aucune option n'est retenue.
 * Dans tous les cas : une règle du PROJET, jamais le droit français en vigueur.
 */
export type DecisionStatus = 'validee' | 'hypothese' | 'ouverte'

export interface DecisionOption { label: string; pro: string; con: string }

export interface Decision {
  id: string
  status: DecisionStatus
  topic: string
  title: string
  text: string
  options?: DecisionOption[]
}

export const STATUS_LABEL: Record<DecisionStatus, string> = {
  validee: 'Règle validée du projet',
  hypothese: 'Hypothèse de travail',
  ouverte: 'À arbitrer',
}

export type LawOutcome = 'adoptee' | 'rejetee' | 'reformulation' | 'egalite' | 'aucun-suffrage'

export interface LawResult {
  outcome: LawOutcome
  /** true si le choix en tête réunit plus de la moitié des suffrages, BLANC compris. */
  absolute: boolean
}

/**
 * Lecture d'un vote citoyen sur une loi selon les règles validées : POUR, CONTRE et BLANC sont
 * trois suffrages de plein droit. BLANC en tête renvoie le texte au Parlement.
 * La majorité exigée pour adopter n'est pas arbitrée (décision O1) : `absolute` permet de
 * montrer l'effet de chaque option sans en choisir une.
 */
export function readLawVote(t: Tally): LawResult {
  const n = t.pour + t.contre + t.blanc
  if (n === 0) return { outcome: 'aucun-suffrage', absolute: false }
  const max = Math.max(t.pour, t.contre, t.blanc)
  const leaders = (['pour', 'contre', 'blanc'] as const).filter((c) => t[c] === max)
  const absolute = max * 2 > n
  if (leaders.length > 1) return { outcome: 'egalite', absolute: false }
  return { outcome: leaders[0] === 'pour' ? 'adoptee' : leaders[0] === 'contre' ? 'rejetee' : 'reformulation', absolute }
}
