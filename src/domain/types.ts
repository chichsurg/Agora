// Modèle métier d'AGORA. Aucune dépendance à l'interface ni au stockage.
import type { ThemeId } from './preferences'
import type { PillarId } from './projet'

export type Choice = 'pour' | 'contre' | 'blanc'
export type Tally = Record<Choice, number>

export interface Source {
  id: string
  title: string
  publisher: string
  url: string
}

export interface Fact {
  text: string
  sourceIds: string[]
}

export interface Point {
  title: string
  text: string
}

/** 'brouillon-ia' : rédigé avec assistance IA, pas encore relu par un humain. */
export type EditorialStatus = 'brouillon-ia' | 'valide'

/** Identifiant d'une image de data/media.ts. Illustration seulement, jamais une preuve. */
export type ImageId =
  | 'invalides' | 'assemblee' | 'luxembourg' | 'soufflot'
  | 'accueil' | 'parvis' | 'arche-citoyens' | 'ville' | 'statue' | 'colonnade' | 'panorama' | 'drapeau'
  | 'dome' | 'buste' | 'horizon' | 'urne' | 'arche-ciel' | 'fronton' | 'cercle' | 'jardins'

/** Série de données réelle : jamais publiée sans source, unité, date et limites. */
export interface Dataset {
  id: string
  title: string
  subtitle: string
  unit: string
  /** Période ou date à laquelle les valeurs se rapportent. */
  period: string
  source: Source
  limits: string
  points: { label: string; value: number; note?: string }[]
}

export interface Dossier {
  id: string
  pillar: PillarId
  photo: ImageId
  title: string
  theme: string
  summary: string
  editorial: EditorialStatus
  updatedAt: string
  facts: Fact[]
  issues: Point[]
  viewpoints: Point[]
  /** Proposition précise à laquelle répondent les arguments favorables et défavorables. */
  thesis: string
  argsFor: Point[]
  argsAgainst: Point[]
  /** Vide tant qu'aucune analyse réelle et attribuée n'a été publiée. */
  expertAnalyses: Point[]
  /** Profils à solliciter pour des avis contradictoires. */
  expertiseNeeded: string[]
  datasets: Dataset[]
  consequences: Point[]
  costs: Point[]
  uncertainties: string[]
  /** Ce qu'il faudrait mesurer pour juger une réforme dans le temps. */
  indicators: string[]
  sources: Source[]
}

export interface Article {
  id: string
  kind: 'Actualité' | 'Décryptage'
  title: string
  lead: string
  photo: ImageId
  pillar: PillarId
  publishedAt: string
  editorial: EditorialStatus
  minutes: number
  sections: { title: string; paragraphs: { text: string; sourceIds: string[] }[] }[]
  dataset?: Dataset
  /** Ce que l'article ne permet pas de conclure. */
  limits: string
  sources: Source[]
  dossierId?: string
}

/** Initiative locale. Toutes celles du prototype sont fictives. */
export interface Initiative {
  id: string
  title: string
  kind: 'Consultation' | 'Proposition' | 'Débat'
  departement: string
  commune: string
  text: string
  demo: boolean
}

/** 'reformulation-si-blanc' : règle à l'étude, réservée aux consultations portant sur le modèle 6ÈME RÉPUBLIQUE. */
export type CountingRule = 'standard' | 'reformulation-si-blanc'

export interface Consultation {
  id: string
  /** Thèmes civiques de la consultation : seule base des recommandations. */
  themes: ThemeId[]
  title: string
  question: string
  context: string
  dossierId?: string
  photo?: ImageId
  opensAt: string
  closesAt: string
  rule: CountingRule
  argsFor: Point[]
  argsAgainst: Point[]
  /** Votes fictifs de démonstration. */
  seed: Tally
  /** Participations fictives par jour depuis l'ouverture. */
  seedDaily: number[]
}

export type ConsultationPhase = 'a-venir' | 'ouverte' | 'close'

export type Stance = 'pour' | 'contre' | 'nuance'

export interface Argument {
  id: string
  debateId: string
  parentId?: string
  author: string
  stance: Stance
  text: string
  sourceUrl?: string
  createdAt: string
  supports: number
  /** true : contenu fictif fourni avec le prototype. */
  demo: boolean
}

export interface Debate {
  id: string
  photo: ImageId
  title: string
  prompt: string
  dossierId?: string
}

export type ProposalStatus = 'proposee' | 'discussion' | 'analyse' | 'consultation' | 'conclusion'

export interface Proposal {
  id: string
  title: string
  problem: string
  solution: string
  benefits: string
  risks: string
  sources: string
  status: ProposalStatus
  author: string
  createdAt: string
  supports: number
  demo: boolean
}

export interface Report {
  id: string
  argumentId: string
  reason: string
  createdAt: string
  resolved: boolean
}

export interface Moderation {
  hidden: boolean
  reason: string
  /** Contestation déposée par l'auteur ou un lecteur. */
  appeal?: string
}

export interface LogEntry {
  at: string
  action: string
  detail: string
}
