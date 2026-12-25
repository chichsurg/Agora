# AGORA V3 : audit, livraison et points ouverts

État au 25 décembre 2026. Branche `feat/agora-v3-6eme-republique`, construite sur `feat/agora-v2-ux-personnalisation` (PR n° 2), qui contient déjà la PR n° 1.

## Audit de départ
- `main` : premier prototype. PR n° 1 : identité visuelle. PR n° 2 : vote en six étapes et questionnaire. 52 tests réussis, compilation correcte.
- Conservé : règles de comptage, parcours de vote, stockage et migration, modération, contrastes vérifiés, logo AGORA.
- Refondu : accueil, navigation, pages intérieures, dossiers, questionnaire, résultats.
- Absent et ajouté : projet 6ÈME RÉPUBLIQUE, actualité, carte, sources, graphiques, rappels, enregistrés, relecture éditoriale, kit social, hors ligne, schéma serveur.

## Planches et application
| Planche | Repris dans |
| --- | --- |
| Identité générale | Monogramme 6R, illustrations, arches, cinq piliers |
| REF-09 logo | `BrandLogo`, icônes, arche du kit social |
| REF-10 et REF-15 design system | Jetons, boutons, cartes, étiquettes, formulaires, étapes |
| REF-11 et REF-13 réseaux | `src/social/`, `docs/social/`, page `#kit` |
| REF-12 graphiques | `src/ui/charts.tsx`, page `#graphiques`, carte |
| REF-14 interface | Accueil, rail latéral, barre basse, bandeaux des pages |

Écarts assumés : vrais sujets à la place des chiffres d'exemple ; comparaison Ve/6ème République réécrite, car celle de REF-12 n'attribuait que des défauts au système actuel ; trois réponses POUR, CONTRE, BLANC à la place de « Favorables, Défavorables, Indécis ».

## Vérifications
`npm test`, `npm run build`, `python3 scripts/e2e.py`. L'outil axe ne détecte qu'une partie des problèmes d'accessibilité : un essai avec un lecteur d'écran et avec des utilisateurs reste à faire. Aucun audit de sécurité externe n'a eu lieu.

## Mise à jour du 25 décembre 2026 (soir)
- Fond blanc en mode clair ; bascule clair, sombre, auto dans l'en-tête, le rail, « Plus », le profil et le questionnaire.
- Transitions entre écrans, image de carte qui rejoint le bandeau, ouverture animée de l'accueil, chiffres et anneaux animés, bulletin qui entre dans l'arche.
- Questionnaire : cartes de thèmes, recherche de territoire, avance au toucher, correction depuis le récapitulatif, écran d'arrivée.
- « Retour » reprend la lecture au même endroit, confirmations brèves, dossiers liés aux thèmes, raccourci « / » pour la recherche.
- Corrigé : « Passer » à la dernière question gardait les réponses déjà données.

## Points ouverts
### À trancher par le fondateur
1. Les 13 questions du registre, en commençant par O1 (majorité), O5 (budget) et O6 (moment du contrôle constitutionnel).
2. Position d'AGORA vis-à-vis du projet : une plateforme pluraliste qui héberge un projet institutionnel peut paraître partiale. Une séparation plus nette, avec deux sites, est à étudier.
3. Ouverture au public pendant la période précédant la présidentielle des 11 et 25 avril 2027 : avis juridique recommandé.
4. Mode d'identification des participants et caractère modifiable du vote.

### À faire
- Relecture humaine de tous les articles et dossiers. Plusieurs chiffres viennent de synthèses, pas du document d'origine.
- Avis contradictoires d'experts : aucun publié. Vidéos : aucune sélectionnée.
- Images en haute définition, fichiers sources des logos.
- Création de dossiers et de consultations depuis l'administration.
- Connexion au serveur, après accord.
