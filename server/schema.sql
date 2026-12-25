-- AGORA, schéma cible de la version connectée (PostgreSQL 15+).
-- NON DÉPLOYÉ. Testé localement par server/schema.test.ts (PGlite). Toute mise en service exige
-- l'accord du fondateur, une analyse d'impact (AIPD) et un audit externe.
--
-- Principes :
--  1. l'interface ne lit et n'écrit que sous le rôle `agora_app`, soumis aux politiques par ligne ;
--  2. l'identité de l'appelant vient du serveur (paramètre app.user_id posé après authentification) ;
--  3. « qui a participé » et « ce qui a été voté » sont dans deux tables sans clé commune ;
--  4. seuls des résultats agrégés sont lisibles, au-delà d'un effectif minimal.

create schema if not exists app;
do $$ begin create role agora_app nologin; exception when duplicate_object then null; end $$;

create type app.role as enum ('citoyen', 'redacteur', 'moderateur', 'administrateur');
create type app.choice as enum ('pour', 'contre', 'blanc');

create table app.account (
  id uuid primary key default gen_random_uuid(),
  pseudonym text not null check (char_length(pseudonym) between 2 and 30),
  role app.role not null default 'citoyen',
  created_at timestamptz not null default now()
);

create function app.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('app.user_id', true), '')::uuid $$;
create function app.has_role(variadic wanted app.role[]) returns boolean language sql stable security definer set search_path = app, pg_temp as
  $$ select exists (select 1 from app.account where id = app.uid() and role = any(wanted)) $$;

create table app.consultation (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(question) between 20 and 300),
  opens_at timestamptz not null,
  closes_at timestamptz not null,
  rule text not null default 'standard' check (rule in ('standard', 'reformulation-si-blanc')),
  published boolean not null default false,
  check (closes_at > opens_at)
);

-- Liste d'émargement : empêche le double vote, ne contient jamais le choix.
create table app.participation (
  consultation_id uuid not null references app.consultation on delete cascade,
  account_id uuid not null references app.account on delete cascade,
  primary key (consultation_id, account_id)
);
-- Urne : ni compte, ni date, ni numéro d'ordre. Identifiant aléatoire.
create table app.ballot (
  id uuid primary key default gen_random_uuid(),
  consultation_id uuid not null references app.consultation on delete cascade,
  choice app.choice not null
);

create table app.argument (
  id uuid primary key default gen_random_uuid(),
  consultation_id uuid not null references app.consultation on delete cascade,
  author_id uuid references app.account on delete set null default app.uid(),
  body text not null check (char_length(body) between 20 and 1200),
  source_url text check (source_url ~ '^https?://'),
  hidden_reason text,
  created_at timestamptz not null default now()
);

create table app.moderation_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  moderator_id uuid not null,
  argument_id uuid not null,
  action text not null check (action in ('masquer', 'retablir')),
  reason text not null check (char_length(reason) >= 5)
);

-- Voter : une seule fonction, contrôlée côté serveur.
create function app.cast_vote(c uuid, v app.choice) returns void language plpgsql security definer set search_path = app, pg_temp as $$
begin
  if app.uid() is null then raise exception 'authentification requise' using errcode = '28000'; end if;
  if not exists (select 1 from consultation where id = c and published and now() >= opens_at and now() < closes_at) then
    raise exception 'consultation fermée ou inconnue' using errcode = '22023';
  end if;
  insert into participation values (c, app.uid());   -- doublon : violation de clé primaire
  insert into ballot (consultation_id, choice) values (c, v);
end $$;

-- Résultats : agrégés seulement, publiés à la clôture et à partir de 20 participations.
create function app.results(c uuid) returns table (choice app.choice, votes bigint) language sql stable security definer set search_path = app, pg_temp as $$
  select b.choice, count(*) from ballot b join consultation k on k.id = b.consultation_id
  where b.consultation_id = c and k.published and now() >= k.closes_at
    and (select count(*) from ballot x where x.consultation_id = c) >= 20
  group by b.choice
$$;

create function app.moderate(a uuid, act text, why text) returns void language plpgsql security definer set search_path = app, pg_temp as $$
begin
  if not app.has_role('moderateur', 'administrateur') then raise exception 'rôle insuffisant' using errcode = '42501'; end if;
  insert into moderation_log (moderator_id, argument_id, action, reason) values (app.uid(), a, act, why);
  update argument set hidden_reason = case when act = 'masquer' then why end where id = a;
end $$;

-- Droit à l'effacement. Le bulletin, anonyme, ne peut pas être retrouvé ni retiré.
create function app.erase_me() returns void language sql security definer set search_path = app, pg_temp as
  $$ delete from account where id = app.uid() $$;

alter table app.account enable row level security;
alter table app.consultation enable row level security;
alter table app.participation enable row level security;
alter table app.ballot enable row level security;
alter table app.argument enable row level security;
alter table app.moderation_log enable row level security;

create policy account_self on app.account for select using (id = app.uid());
create policy consultation_public on app.consultation for select using (published or app.has_role('redacteur', 'administrateur'));
create policy consultation_edit on app.consultation for all using (app.has_role('redacteur', 'administrateur')) with check (app.has_role('redacteur', 'administrateur'));
create policy participation_self on app.participation for select using (account_id = app.uid());
-- app.ballot : aucune politique, donc aucune lecture directe possible.
create policy argument_public on app.argument for select using (true);
create policy argument_insert on app.argument for insert with check (author_id = app.uid() and hidden_reason is null);
create policy log_public on app.moderation_log for select using (true);

grant usage on schema app to agora_app;
grant select on app.account, app.consultation, app.participation, app.argument, app.moderation_log to agora_app;
grant insert, update, delete on app.consultation to agora_app;
grant insert (consultation_id, body, source_url) on app.argument to agora_app;
revoke execute on all functions in schema app from public;
grant execute on function app.uid(), app.has_role(app.role[]), app.cast_vote(uuid, app.choice), app.results(uuid), app.moderate(uuid, text, text), app.erase_me() to agora_app;
