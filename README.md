# AGORA — la place publique, réinventée

Prototype de démonstration d'une plateforme citoyenne pluraliste : dossiers sourcés, consultations
(pour / contre / blanc), débats, propositions, résultats, profil et administration.

**État : prototype local.** Votes et participants fictifs, données enregistrées dans le navigateur,
ni serveur ni compte. Ce n'est pas une plateforme multi-utilisateurs sécurisée.

```bash
npm install
npm run dev             # développement
npm test                # tests unitaires
npm run build           # PWA statique dans dist/
npm run docs:bible      # bible du projet, générée depuis src/data/projet.ts
npm run build:artifact  # page autonome dist-artifact/agora.html (aperçu)
```

Bible : `docs/BIBLE-6EME-REPUBLIQUE.md`. État, limites et points ouverts : `docs/ETAT-V3.md`. Architecture : `docs/ARCHITECTURE.md`.
Règles produit et méthode : voir `CLAUDE.md` et `.claude/skills/agora-*`.
