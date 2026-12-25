# Architecture d'AGORA

## Aujourd'hui : application locale
`features → ui, app, domain, data` · `app → domain, data` · `data → domain` · `domain → rien`.
React 19, TypeScript strict, Vite, Tailwind 4. Routage par ancre. Site statique installable, consultable hors ligne (`public/sw.js`).
`StorageAdapter` (`src/data/storage.ts`) est le point de remplacement par une API.

| Fonction | État réel |
| --- | --- |
| Lecture (articles, dossiers, projet, sources, carte) | Réelle, contenus en brouillon |
| Vote, débat, propositions, rappels, enregistrés | Réels mais limités au navigateur |
| Autres participants, initiatives, résultats de départ | Fictifs et étiquetés |
| Comptes, rôles, modération partagée | Non connectés. Schéma serveur écrit et testé |
| Notifications push, courriels | Absents |

## Demain : version connectée
`server/schema.sql` (PostgreSQL) est exécuté par `server/schema.test.ts` dans une base locale. Il prévoit :
- rôles citoyen, rédacteur, modérateur, administrateur, vérifiés par la base ;
- un vote par compte (clé primaire de l'émargement) et une urne sans lien avec le compte ;
- résultats agrégés seulement, après clôture et à partir de 20 participations ;
- journal de modération non modifiable par l'application, effacement du compte.

### Limites connues du schéma
- **Un compte n'est pas une personne.** L'unicité réelle suppose une vérification d'identité, à arbitrer.
- **Vote modifiable ou vote secret** : le prototype permet de changer d'avis. Une urne sans lien avec le compte ne le permet plus. Choix à faire.
- **Secret relatif** : un administrateur de la base pourrait rapprocher l'ordre d'insertion ou les journaux techniques. Un vote à enjeu exige un protocole cryptographique et un audit. Ce schéma ne convient pas à un scrutin légal.
- Restent à prévoir : limitation de débit, protection contre les robots, sauvegardes chiffrées, supervision, hébergement dans l'Union européenne.

### Avant toute ouverture au public
Analyse d'impact (AIPD), base légale et consentement explicite pour des opinions politiques, durées de conservation, avis juridique sur les mineurs et sur la période électorale, audit de sécurité externe.
