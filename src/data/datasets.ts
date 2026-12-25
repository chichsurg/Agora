import type { Dataset } from '../domain/types'

// Données publiques réelles. Valeurs relevées le 25 décembre 2026 par recherche web : à revérifier
// sur le document d'origine avant toute publication (statut éditorial « brouillon-ia »).

export const abstentionReferendums: Dataset = {
  id: 'abstention-referendums',
  title: 'Abstention aux référendums de la Ve République',
  subtitle: 'Les neuf référendums organisés depuis 1961',
  unit: '% des électeurs inscrits',
  period: '1961 – 2005',
  source: { id: 'vp-referendums', title: 'Les référendums de la Ve République et leurs résultats', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/fiches/23970-les-referendums-de-la-ve-republique-et-leurs-resultats' },
  limits: "Le référendum du 28 septembre 1958, qui a adopté la Constitution, n'est pas inclus. La valeur de 2005 est calculée à partir du taux de participation (69,37 %). Neuf scrutins très différents ne permettent pas de dégager une tendance fiable.",
  points: [
    { label: '1961', value: 26.24, note: 'Autodétermination en Algérie' },
    { label: 'Avr. 1962', value: 24.66, note: "Accords d'Évian" },
    { label: 'Oct. 1962', value: 23.03, note: 'Élection du Président au suffrage universel direct' },
    { label: '1969', value: 19.87, note: 'Régionalisation et réforme du Sénat' },
    { label: '1972', value: 39.76, note: 'Élargissement de la CEE' },
    { label: '1988', value: 63.11, note: 'Statut de la Nouvelle-Calédonie' },
    { label: '1992', value: 30.3, note: 'Traité de Maastricht' },
    { label: '2000', value: 69.81, note: 'Quinquennat' },
    { label: '2005', value: 30.63, note: 'Constitution pour l’Europe' },
  ],
}

export const confiance: Dataset = {
  id: 'confiance-institutions',
  title: 'Confiance dans les institutions',
  subtitle: 'Part des personnes interrogées déclarant avoir confiance',
  unit: '% des personnes interrogées',
  period: 'Vague 17, publiée le 9 février 2026',
  source: { id: 'cevipof-2026', title: 'Baromètre de la confiance politique 2026', publisher: 'CEVIPOF, Sciences Po (enquête OpinionWay)', url: 'https://www.sciencespo.fr/cevipof/fr/actualites/barometre-de-la-confiance-politique-cevipof-2026-la-confiance-s-effondre-en-politique-la-proximite-fait-figure-de-refuge/' },
  limits: "Enquête d'opinion par échantillon : les valeurs comportent une marge d'erreur. La page consultée ne précise ni les dates de terrain ni la taille de l'échantillon.",
  points: [
    { label: 'Maires', value: 60 },
    { label: 'Assemblée nationale', value: 20 },
    { label: 'Président de la République', value: 18 },
    { label: 'Partis politiques', value: 15 },
  ],
}

export const mixElectrique: Dataset = {
  id: 'mix-electrique',
  title: "Production d'électricité par filière",
  subtitle: 'France métropolitaine, 547,5 TWh au total',
  unit: 'TWh',
  period: 'Année 2025',
  source: { id: 'rte-2025', title: 'Bilan électrique 2025, principaux résultats', publisher: 'RTE', url: 'https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf' },
  limits: "Valeurs reprises d'une synthèse du bilan de RTE, à recouper avec le rapport complet. Production, et non consommation : la France exporte une partie de son électricité. L'électricité n'est qu'une part de l'énergie consommée.",
  points: [
    { label: 'Nucléaire', value: 373 },
    { label: 'Hydraulique', value: 62.4 },
    { label: 'Éolien', value: 49.6 },
    { label: 'Solaire', value: 32.9 },
    { label: 'Fossiles', value: 18.7 },
    { label: 'Bioénergies et déchets', value: 10.9 },
  ],
}

export const trajectoireClimat: Dataset = {
  id: 'trajectoire-climat',
  title: 'Trajectoire de réchauffement de référence',
  subtitle: 'Réchauffement moyen retenu pour préparer la France, par rapport à l’ère préindustrielle',
  unit: '°C',
  period: 'Horizons 2030, 2050 et 2100',
  source: { id: 'tracc', title: 'La trajectoire de réchauffement de référence pour l’adaptation (TRACC)', publisher: 'Ministère de la Transition écologique', url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/27012026_DP_TRACC.pdf' },
  limits: "Hypothèse de planification, pas une prévision. Vaut pour l'Hexagone et la Corse ; des valeurs propres existent pour les outre-mer.",
  points: [{ label: '2030', value: 2 }, { label: '2050', value: 2.7 }, { label: '2100', value: 4 }],
}

export const depensesPubliques: Dataset = {
  id: 'depenses-publiques',
  title: "À quoi servent les dépenses publiques ?",
  subtitle: 'Dépenses de toutes les administrations, environ 1 672 milliards d’euros',
  unit: 'milliards d’euros',
  period: 'Année 2024',
  source: { id: 'insee-2093', title: 'Usage de l’argent public : les dépenses publiques par fonction en 2024 (Insee Première n° 2093)', publisher: 'Insee', url: 'https://www.insee.fr/fr/statistiques/8735252' },
  limits: "« Autres fonctions » est calculé par différence : affaires économiques, services généraux (dont intérêts de la dette), défense, sécurité, culture, logement, environnement. La frontière entre santé et protection sociale est une convention statistique.",
  points: [
    { label: 'Protection sociale (retraites, famille, chômage…)', value: 693 },
    { label: 'Santé', value: 261 },
    { label: 'Enseignement', value: 149 },
    { label: 'Autres fonctions', value: 569 },
  ],
}

export const datasets = [abstentionReferendums, confiance, mixElectrique, trajectoireClimat, depensesPubliques]
