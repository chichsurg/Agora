// @vitest-environment node
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { beforeAll, describe, expect, it } from 'vitest'

// Exécute réellement le schéma dans PostgreSQL (PGlite) et vérifie les contrôles d'accès.
let db: PGlite
const ID = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`
const OPEN = ID(900), CLOSED = ID(901), DRAFT = ID(902)

/** Exécute une requête sous le rôle de l'application, au nom d'un compte (ou d'un visiteur). */
async function as<T = Record<string, unknown>>(user: string | null, sql: string, params: unknown[] = []): Promise<T[]> {
  return db.transaction(async (tx) => {
    await tx.query(`select set_config('app.user_id', $1, true)`, [user ?? ''])
    await tx.exec('set local role agora_app')
    return (await tx.query<T>(sql, params)).rows
  }) as Promise<T[]>
}

beforeAll(async () => {
  db = new PGlite()
  await db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
  await db.exec(`
    insert into app.account (id, pseudonym, role) select ('00000000-0000-4000-8000-' || lpad(i::text, 12, '0'))::uuid, 'Compte ' || i, case i when 1 then 'moderateur' else 'citoyen' end::app.role from generate_series(1, 30) i;
    insert into app.consultation (id, question, opens_at, closes_at, published) values
      ('${OPEN}', 'Question ouverte servant aux tests ?', now() - interval '1 day', now() + interval '1 day', true),
      ('${CLOSED}', 'Question close servant aux tests ?', now() - interval '9 day', now() - interval '1 day', true),
      ('${DRAFT}', 'Question non publiée pour les tests ?', now() - interval '1 day', now() + interval '1 day', false);
    insert into app.ballot (consultation_id, choice) select '${CLOSED}', (array['pour','contre','blanc'])[1 + i % 3]::app.choice from generate_series(1, 21) i;`)
}, 60_000)

describe('schéma serveur : vote', () => {
  it('accepte un vote, puis refuse le doublon', async () => {
    await as(ID(2), `select app.cast_vote($1, 'blanc')`, [OPEN])
    await expect(as(ID(2), `select app.cast_vote($1, 'pour')`, [OPEN])).rejects.toThrow(/duplicate key/)
    expect((await db.query(`select 1 from app.ballot where consultation_id = '${OPEN}'`)).rows).toHaveLength(1)
  })
  it('refuse un visiteur, une consultation close ou non publiée', async () => {
    await expect(as(null, `select app.cast_vote($1, 'pour')`, [OPEN])).rejects.toThrow(/authentification/)
    for (const c of [CLOSED, DRAFT]) await expect(as(ID(3), `select app.cast_vote($1, 'pour')`, [c])).rejects.toThrow(/fermée/)
  })
  it("ne laisse lire l'urne à personne, pas même à un modérateur", async () => {
    for (const u of [null, ID(2), ID(1)]) await expect(as(u, 'select * from app.ballot')).rejects.toThrow(/permission denied/)
  })
  it("ne montre à chacun que son propre émargement, sans le choix", async () => {
    expect(await as(ID(2), 'select * from app.participation')).toEqual([{ consultation_id: OPEN, account_id: ID(2) }])
    expect(await as(ID(3), 'select * from app.participation')).toEqual([])
  })
  it('ne publie que des résultats agrégés, après la clôture', async () => {
    expect(await as(null, 'select * from app.results($1)', [OPEN])).toEqual([])
    expect((await as<{ votes: number }>(null, 'select * from app.results($1)', [CLOSED])).reduce((n, r) => n + Number(r.votes), 0)).toBe(21)
  })
})

describe('schéma serveur : rôles et modération', () => {
  it('réserve la rédaction et la modération aux rôles prévus', async () => {
    await expect(as(ID(2), `insert into app.consultation (question, opens_at, closes_at) values ('Une question interdite à un citoyen ?', now(), now() + interval '1 day')`)).rejects.toThrow(/row-level security/)
    await as(ID(2), `insert into app.argument (consultation_id, body) values ($1, 'Un argument assez long pour être accepté.')`, [OPEN])
    const [{ id }] = await as<{ id: string }>(null, 'select id from app.argument')
    await expect(as(ID(2), `select app.moderate($1, 'masquer', 'motif valable')`, [id])).rejects.toThrow(/rôle insuffisant/)
    await as(ID(1), `select app.moderate($1, 'masquer', 'Attaque personnelle')`, [id])
    expect(await as(null, 'select action, reason from app.moderation_log')).toEqual([{ action: 'masquer', reason: 'Attaque personnelle' }])
  })
  it('refuse un lien dangereux et la modification du journal', async () => {
    await expect(as(ID(2), `insert into app.argument (consultation_id, body, source_url) values ($1, 'Un argument assez long pour être accepté.', 'javascript:alert(1)')`, [OPEN])).rejects.toThrow(/check constraint/)
    await expect(as(ID(1), 'delete from app.moderation_log')).rejects.toThrow(/permission denied/)
  })
  it("ne permet pas de changer son propre rôle ni de lire un autre compte", async () => {
    await expect(as(ID(2), `update app.account set role = 'administrateur'`)).rejects.toThrow(/permission denied/)
    expect(await as(ID(2), 'select id from app.account')).toEqual([{ id: ID(2) }])
  })
  it('efface le compte et son émargement, en gardant le bulletin anonyme', async () => {
    await as(ID(2), 'select app.erase_me()')
    expect((await db.query(`select 1 from app.participation where account_id = '${ID(2)}'`)).rows).toHaveLength(0)
    expect((await db.query(`select 1 from app.ballot where consultation_id = '${OPEN}'`)).rows).toHaveLength(1)
  })
})
