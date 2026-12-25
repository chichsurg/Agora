import type { Article } from '../domain/types'
import { depensesPubliques } from './datasets'

// Articles rédigés avec assistance IA à partir de sources publiques consultées le 25 décembre 2026.
// Tous restent en `brouillon-ia` tant qu'une personne ne les a pas relus.

export const articles: Article[] = [
  {
    id: 'budget-2027',
    kind: 'Actualité',
    title: 'Budget 2027 : adopté sans vote, examiné par le Conseil constitutionnel',
    lead: 'Rejeté en première lecture par les députés, le projet de loi de finances a été adopté le 18 décembre par l’article 49, alinéa 3. Il n’est pas encore promulgué.',
    photo: 'panorama', pillar: 'democratie', publishedAt: '2026-12-25', editorial: 'brouillon-ia', minutes: 3,
    sections: [
      {
        title: 'Ce qui s’est passé',
        paragraphs: [
          { text: 'Déposé le 1er octobre 2026, le texte a été rejeté par l’Assemblée nationale le 4 novembre. Le Sénat en a adopté une version modifiée le 9 décembre, par 188 voix contre 123.', sourceIds: ['vp-plf', 'senat-plf'] },
          { text: 'Faute d’accord entre les deux chambres, le gouvernement a engagé sa responsabilité à deux reprises, les 11 et 18 décembre. Les motions de censure ayant été rejetées, le budget est considéré comme adopté sans vote.', sourceIds: ['vp-plf'] },
        ],
      },
      {
        title: 'Où en est-on ?',
        paragraphs: [
          { text: 'Le Conseil constitutionnel a été saisi le 21 décembre, notamment par des députés, des sénateurs et le Premier ministre. La loi ne peut être promulguée qu’après sa décision.', sourceIds: ['vp-plf'] },
          { text: 'Le texte vise un déficit public de 5 % du produit intérieur brut en 2027, après 5,4 % prévus pour 2026.', sourceIds: ['vp-plf'] },
        ],
      },
      {
        title: 'Pourquoi c’est une question démocratique',
        paragraphs: [
          { text: 'Pour ses partisans, le 49.3 évite qu’un pays reste sans budget quand aucune majorité n’existe. Pour ses opposants, il prive les élus d’un vote sur le texte le plus important de l’année. La censure reste possible, mais elle fait tomber le gouvernement.', sourceIds: [] },
          { text: 'Le laboratoire 6ÈME RÉPUBLIQUE n’a pas tranché cette question : que faire si les citoyens rejettent un budget ? Elle figure au registre sous le numéro O5.', sourceIds: [] },
        ],
      },
    ],
    limits: 'Situation connue au 25 décembre 2026. La décision du Conseil constitutionnel peut modifier le texte.',
    sources: [
      { id: 'vp-plf', title: 'Projet de loi de finances pour 2027', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/loi/305240-budget-2027-projet-de-loi-de-finances-plf' },
      { id: 'senat-plf', title: 'La loi en clair : projet de loi de finances pour 2027', publisher: 'Sénat', url: 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-finances-pour-2027.html' },
    ],
    dossierId: 'participation-citoyenne',
  },
  {
    id: 'presidentielle-2027-dates',
    kind: 'Actualité',
    title: 'Présidentielle 2027 : les dates avancées aux 11 et 25 avril',
    lead: 'L’Élysée a annoncé le 23 décembre un calendrier avancé d’une semaine. AGORA ne publiera aucun contenu sur les candidats.',
    photo: 'urne', pillar: 'democratie', publishedAt: '2026-12-25', editorial: 'brouillon-ia', minutes: 2,
    sections: [
      {
        title: 'Le nouveau calendrier',
        paragraphs: [
          { text: 'Le premier tour est fixé au dimanche 11 avril 2027 et le second au dimanche 25 avril en France métropolitaine. Le gouvernement avait d’abord retenu les 18 avril et 2 mai.', sourceIds: ['info-gouv', 'service-public'] },
          { text: 'Le recueil des parrainages commencera au lendemain de la publication du décret convoquant les électeurs, attendue fin janvier 2027.', sourceIds: ['info-gouv'] },
        ],
      },
      {
        title: 'Ce que cela change pour AGORA',
        paragraphs: [
          { text: 'AGORA n’est pas un site de campagne. Il ne compare pas les candidats, ne publie pas d’intentions de vote et ne présente pas ses consultations comme des sondages. Une relecture juridique est recommandée avant toute ouverture au public pendant cette période.', sourceIds: [] },
        ],
      },
    ],
    limits: 'Pour vos démarches (inscription, procuration, bureau de vote), seul le site officiel service-public.gouv.fr fait foi.',
    sources: [
      { id: 'info-gouv', title: 'Présidentielle 2027 : les dates officielles', publisher: 'Gouvernement (info.gouv.fr)', url: 'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles' },
      { id: 'service-public', title: 'Dates annoncées le 1er juillet 2026, depuis modifiées', publisher: 'Service Public (DILA)', url: 'https://www.service-public.gouv.fr/particuliers/actualites/A15053?lang=fr' },
    ],
  },
  {
    id: 'argent-public',
    kind: 'Décryptage',
    title: 'À quoi sert l’argent public ?',
    lead: 'Retraites, hôpitaux, écoles : une vue d’ensemble des dépenses de toutes les administrations en 2024, et ce qu’elle ne dit pas.',
    photo: 'colonnade', pillar: 'democratie', publishedAt: '2026-12-25', editorial: 'brouillon-ia', minutes: 3,
    sections: [
      {
        title: 'Une dépense sur deux va à la protection sociale et à la santé',
        paragraphs: [
          { text: 'En 2024, la protection sociale représente 41 % des dépenses publiques, soit 693 milliards d’euros. La santé suit avec 16 %, soit 261 milliards.', sourceIds: ['insee-2093'] },
          { text: 'L’ensemble des dépenses publiques équivaut à environ 57 % du produit intérieur brut. Ce rapport ne signifie pas que l’État « absorbe » 57 % de la richesse : une grande part est reversée aux ménages.', sourceIds: ['insee-2093'] },
        ],
      },
      {
        title: 'Deux lectures',
        paragraphs: [
          { text: 'Certains y voient un niveau de dépense à réduire pour contenir le déficit. D’autres y voient le prix d’un système de solidarité plus étendu qu’ailleurs. Le montant seul ne départage pas ces positions : il faut aussi regarder les résultats obtenus et qui en bénéficie.', sourceIds: [] },
        ],
      },
    ],
    dataset: depensesPubliques,
    limits: 'Ces montants décrivent l’usage de l’argent, pas son efficacité.',
    sources: [depensesPubliques.source],
  },
  {
    id: 'referendum-initiative-partagee',
    kind: 'Décryptage',
    title: 'Référendum d’initiative partagée : comment ça marche',
    lead: 'Créée en 2008, cette procédure associe parlementaires et électeurs. Son seuil de soutiens est élevé.',
    photo: 'fronton', pillar: 'democratie', publishedAt: '2026-12-25', editorial: 'brouillon-ia', minutes: 3,
    sections: [
      {
        title: 'Les conditions',
        paragraphs: [
          { text: 'L’initiative doit venir d’un cinquième des membres du Parlement, puis recueillir le soutien d’un dixième des électeurs inscrits, soit environ 4,8 millions de personnes, en neuf mois.', sourceIds: ['vp-rip', 'vp-rip-faq'] },
          { text: 'Le référendum n’a pas lieu si le Parlement examine la proposition dans les six mois.', sourceIds: ['vp-rip'] },
        ],
      },
      {
        title: 'Le précédent des aéroports de Paris',
        paragraphs: [
          { text: 'Le 26 mars 2020, le Conseil constitutionnel a constaté que la proposition sur le statut d’Aéroports de Paris avait réuni 1 093 030 soutiens, loin des 4,7 millions requis.', sourceIds: ['vp-rip-faq'] },
        ],
      },
      {
        title: 'Le débat',
        paragraphs: [
          { text: 'Pour certains, le seuil rend la procédure inutilisable et devrait baisser. Pour d’autres, il protège contre des scrutins à répétition et des sujets portés par une minorité très mobilisée.', sourceIds: [] },
        ],
      },
    ],
    limits: 'Les propositions déposées depuis 2023 n’ont pas été recensées dans cet article.',
    sources: [
      { id: 'vp-rip', title: 'En quoi consiste le référendum d’initiative partagée ?', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/fiches/23968-en-quoi-consiste-le-referendum-dinitiative-partagee' },
      { id: 'vp-rip-faq', title: 'Le référendum d’initiative partagée (RIP)', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/questions-reponses/38683-le-referendum-dinitiative-partagee-rip' },
    ],
    dossierId: 'participation-citoyenne',
  },
  {
    id: 'consultation-ou-sondage',
    kind: 'Décryptage',
    title: 'Consultation ou sondage : pourquoi ce n’est pas la même chose',
    lead: 'Des milliers de réponses ne font pas un échantillon représentatif. Mode d’emploi pour lire les résultats d’AGORA.',
    photo: 'cercle', pillar: 'democratie', publishedAt: '2026-12-25', editorial: 'brouillon-ia', minutes: 2,
    sections: [
      {
        title: 'La différence',
        paragraphs: [
          { text: 'Pour la Commission des sondages, un sondage mesure l’opinion d’une population à partir d’un échantillon représentatif. Une enquête ouverte à tous, où chacun choisit de répondre, n’en est pas un.', sourceIds: ['vp-sondages'] },
          { text: 'Les sondages liés à une élection sont encadrés par la loi du 19 juillet 1977, et leurs notices techniques sont rendues publiques.', sourceIds: ['vp-sondages', 'vp-sondages-faq'] },
        ],
      },
      {
        title: 'Ce qu’une consultation apporte quand même',
        paragraphs: [
          { text: 'Elle fait apparaître des arguments, des expériences et des propositions qu’un questionnaire fermé ne capte pas. Elle ne permet pas de dire « les Français pensent que… ».', sourceIds: [] },
        ],
      },
    ],
    limits: 'Cet article n’est pas un avis juridique.',
    sources: [
      { id: 'vp-sondages', title: 'Présidentielle : quelles règles pour les sondages d’opinion ?', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/eclairage/23927-presidentielle-quelles-regles-pour-les-sondages-dopinion' },
      { id: 'vp-sondages-faq', title: 'Les sondages d’opinion : foire aux questions', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/questions-reponses/269387-les-sondages-dopinion-foire-aux-questions-faq' },
    ],
  },
]
