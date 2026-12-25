import { describe, expect, it } from 'vitest'
import { articles } from '../data/articles'
import { datasets } from '../data/datasets'
import { dossiers, consultations } from '../data/demo'
import { initiatives } from '../data/initiatives'
import { decisions, lawPath, pillars } from '../data/projet'
import territoires from '../data/territoires.json'
import { photos } from '../data/media'
import { migrate } from '../data/storage'
import { carousel, reel, singles } from '../social/posts'
import { existsSync } from 'node:fs'
import { buildAlerts } from './alerts'
import { sanitizePreferences, defaultAlerts } from './preferences'
import { readLawVote } from './projet'

describe('règles de vote du projet', () => {
  it('compte le BLANC et renvoie le texte s’il est en tête', () => {
    expect(readLawVote({ pour: 30, contre: 25, blanc: 45 })).toEqual({ outcome: 'reformulation', absolute: false })
    expect(readLawVote({ pour: 20, contre: 60, blanc: 20 })).toEqual({ outcome: 'rejetee', absolute: true })
  })
  it('distingue majorité relative et absolue, blancs compris', () => {
    expect(readLawVote({ pour: 44, contre: 36, blanc: 20 })).toEqual({ outcome: 'adoptee', absolute: false })
    expect(readLawVote({ pour: 51, contre: 29, blanc: 20 })).toEqual({ outcome: 'adoptee', absolute: true })
    expect(readLawVote({ pour: 50, contre: 30, blanc: 20 }).absolute).toBe(false)
  })
  it('signale égalité et absence de suffrage', () => {
    expect(readLawVote({ pour: 40, contre: 40, blanc: 20 }).outcome).toBe('egalite')
    expect(readLawVote({ pour: 0, contre: 0, blanc: 0 }).outcome).toBe('aucun-suffrage')
  })
})

describe('registre et piliers', () => {
  it('identifiants uniques, références existantes, options contradictoires', () => {
    const ids = decisions.map((d) => d.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const l of lawPath) for (const r of l.refs) expect(ids, r).toContain(r)
    for (const d of decisions) for (const o of d.options ?? []) { expect(o.pro).not.toBe(''); expect(o.con).not.toBe('') }
  })
  it('chaque pilier a au moins un dossier et plusieurs profils d’experts à solliciter', () => {
    expect(pillars).toHaveLength(5)
    for (const p of pillars) { expect(dossiers.some((d) => d.pillar === p.id), p.id).toBe(true); expect(p.expertise.length).toBeGreaterThan(1) }
  })
})

describe('intégrité des contenus', () => {
  it('articles : sources existantes, lien https, limites écrites, statut brouillon', () => {
    for (const a of articles) {
      const ids = new Set(a.sources.map((s) => s.id))
      for (const s of a.sections) for (const p of s.paragraphs) for (const id of p.sourceIds) expect(ids.has(id), `${a.id}: ${id}`).toBe(true)
      for (const s of a.sources) expect(s.url).toMatch(/^https:\/\//)
      expect(a.limits.length).toBeGreaterThan(20)
      expect(a.editorial).toBe('brouillon-ia')
      if (a.dossierId) expect(dossiers.some((d) => d.id === a.dossierId)).toBe(true)
    }
  })
  it('toute donnée publiée a une source, une unité, une période et des limites', () => {
    for (const d of datasets) { expect(d.source.url).toMatch(/^https:/); for (const k of [d.unit, d.period, d.limits]) expect(k.length).toBeGreaterThan(1) }
  })
  it('dossiers : thèse, coûts, conséquences, incertitudes et indicateurs renseignés', () => {
    for (const d of dossiers) for (const k of [d.thesis, d.costs, d.consequences, d.uncertainties, d.indicators, d.expertiseNeeded]) expect(k.length, d.id).toBeGreaterThan(0)
  })
  it('chaque image déclarée existe', () => {
    for (const m of Object.values(photos)) expect(existsSync(`public/assets/photos/${m.file}`), m.file).toBe(true)
  })
  it('les initiatives sont fictives et rattachées à un département réel', () => {
    for (const i of initiatives) { expect(i.demo).toBe(true); expect(territoires.departements.some((d) => d.code === i.departement)).toBe(true) }
  })
  it('modèles sociaux : trois réponses à égalité, chiffres sourcés', () => {
    for (const p of [...carousel, ...reel, ...singles]) {
      if (p.layout === 'question') expect(p.body).toEqual(['Pour', 'Contre', 'Blanc'])
      if (p.layout === 'chiffres') expect(p.note).toMatch(/^Source/)
    }
  })
})

describe('rappels et préférences', () => {
  const now = new Date()
  const base = { consultations, followed: ['ric', 'vote-blanc-6r'], initiatives, territory: '31', alerts: defaultAlerts(), now }
  it('signale clôture, résultat et territoire', () => {
    expect(buildAlerts(base).map((a) => a.title)).toEqual(['Clôture dans 12 jours', 'Résultat disponible', 'Votre territoire'])
  })
  it('respecte les réglages et ne signale rien sans suivi', () => {
    expect(buildAlerts({ ...base, alerts: { closing: false, results: false, territory: false } })).toEqual([])
    expect(buildAlerts({ ...base, followed: [], territory: null })).toEqual([])
  })
  it('refuse un territoire malformé et garde les anciennes préférences', () => {
    expect(sanitizePreferences({ territory: '<script>' }).territory).toBeNull()
    expect(sanitizePreferences({ territory: '2A', status: 'termine', themes: ['sante'] })).toMatchObject({ territory: '2A', themes: ['sante'], alerts: defaultAlerts() })
  })
  it('relit les données V2 sans perte et ajoute les nouveaux champs', () => {
    const m = migrate({ v: 2, votes: { ric: { choice: 'blanc', at: 'x' } }, followed: ['ric'] })!
    expect(m.votes.ric.choice).toBe('blanc')
    expect([m.saved, m.checkedSources, m.reviewed]).toEqual([[], [], []])
  })
})
