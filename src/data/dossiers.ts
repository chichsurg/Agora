import type { Dossier } from '../domain/types'
import type { ThemeId } from '../domain/preferences'
import { mixElectrique, trajectoireClimat } from './datasets'

// Dossiers des piliers 1, 2, 3 et 5. Brouillons rédigés avec assistance IA, à relire.
// Les coûts chiffrés ne sont donnés que lorsqu'une source les établit ; sinon, le poste est décrit.

const TODAY = '2026-12-25T09:00:00.000Z'

export const pillarDossiers: Dossier[] = [
  {
    id: 'independance-parquet', pillar: 'regalien', photo: 'statue', title: 'L’indépendance du parquet', theme: 'Justice',
    summary: 'Les procureurs dirigent les enquêtes et portent l’accusation. Leur nomination dépend encore du pouvoir exécutif. Faut-il changer cette règle ?',
    editorial: 'brouillon-ia', updatedAt: TODAY,
    facts: [
      { text: "L'article 64 de la Constitution fait du Président de la République le garant de l'indépendance de l'autorité judiciaire, assisté par le Conseil supérieur de la magistrature (CSM). Il précise que les magistrats du siège, c'est-à-dire les juges, sont inamovibles.", sourceIds: ['constitution-just'] },
      { text: "Les juges sont nommés avec un avis conforme du CSM, que l'exécutif doit suivre. Les magistrats du parquet sont nommés sur proposition du garde des Sceaux après un avis simple, qui ne le lie pas.", sourceIds: ['qe-21546'] },
      { text: "Depuis la loi du 25 juillet 2013, le ministre de la Justice ne peut plus donner d'instructions aux procureurs dans des affaires individuelles.", sourceIds: ['qe-64115'] },
      { text: "Un projet de révision prévoyant un avis conforme du CSM pour les magistrats du parquet a été adopté par l'Assemblée nationale en 2016. Des députés demandaient encore cette réforme en 2025.", sourceIds: ['pjlc-csm', 'cr-lois-2025'] },
    ],
    issues: [
      { title: 'Indépendance ou responsabilité ?', text: 'Un parquet indépendant est mieux protégé des pressions. Mais qui répond alors de la politique pénale devant les citoyens ?' },
      { title: 'Cohérence sur le territoire', text: 'Le ministre fixe des orientations générales. Sans elles, les pratiques pourraient varier davantage d’un tribunal à l’autre.' },
      { title: 'Confiance', text: 'Même sans intervention réelle, le mode de nomination peut nourrir un soupçon.' },
    ],
    viewpoints: [
      { title: 'Aligner le parquet sur le siège', text: 'Avis conforme du CSM pour toutes les nominations et pour la discipline.' },
      { title: 'Conserver le lien avec le gouvernement', text: 'La politique pénale relève d’un gouvernement responsable ; l’interdiction des instructions individuelles suffit.' },
      { title: 'Créer un procureur général de la Nation', text: 'Une autorité distincte du ministre conduirait l’action publique et en rendrait compte au Parlement.' },
    ],
    thesis: 'Nommer tous les magistrats du parquet sur avis conforme du Conseil supérieur de la magistrature.',
    argsFor: [
      { title: 'Impartialité visible', text: 'Une nomination qui ne dépend pas de l’exécutif réduit le soupçon dans les affaires sensibles.' },
      { title: 'Consolider une pratique', text: 'Inscrire la règle dans la Constitution la protège d’un changement de pratique.' },
    ],
    argsAgainst: [
      { title: 'Responsabilité politique', text: 'Un parquet sans lien avec le gouvernement n’aurait de comptes à rendre à aucun élu.' },
      { title: 'Risque de corporatisme', text: 'Donner plus de poids au CSM renforce l’influence des magistrats sur leurs propres carrières.' },
    ],
    consequences: [
      { title: 'Pour les institutions', text: 'Une révision de la Constitution serait nécessaire, donc une procédure longue.' },
      { title: 'Pour les justiciables', text: 'Aucun effet immédiat sur les délais de jugement, qui dépendent d’abord des moyens.' },
    ],
    costs: [{ title: 'Coût direct', text: 'Faible en apparence : la réforme porte sur une procédure de nomination. Aucun chiffrage public n’a été trouvé.' }],
    uncertainties: ['L’effet réel du mode de nomination sur la confiance des citoyens n’est pas établi dans ce dossier.', 'L’état d’avancement exact de la révision en décembre 2026 est à vérifier.'],
    indicators: ['Part des nominations suivant l’avis du CSM', 'Confiance déclarée dans la justice', 'Délais de publication des avis'],
    expertAnalyses: [], expertiseNeeded: ['Magistrat du siège', 'Magistrat du parquet', 'Avocat pénaliste', 'Constitutionnaliste'], datasets: [],
    sources: [
      { id: 'constitution-just', title: 'Constitution, titre VIII : de l’autorité judiciaire', publisher: 'Sénat', url: 'https://www.senat.fr/reglement/reglement110.html' },
      { id: 'qe-21546', title: 'Question écrite n° 21546 (15e législature)', publisher: 'Assemblée nationale', url: 'https://www2.assemblee-nationale.fr/questions/detail/15/qe/21546/(vue)/pdf' },
      { id: 'qe-64115', title: 'Question écrite n° 64115 (14e législature)', publisher: 'Assemblée nationale', url: 'https://www.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE64115.pdf' },
      { id: 'pjlc-csm', title: 'Projet de loi constitutionnelle portant réforme du CSM, texte adopté n° 720', publisher: 'Assemblée nationale', url: 'https://www.assemblee-nationale.fr/14/pdf/ta/ta0720.pdf' },
      { id: 'cr-lois-2025', title: 'Compte rendu de la commission des lois, session 2024-2025', publisher: 'Assemblée nationale', url: 'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cion_lois/l17cion_lois2425025_compte-rendu.pdf' },
    ],
  },
  {
    id: 'acces-aux-soins', pillar: 'fondations', photo: 'horizon', title: 'L’accès aux soins', theme: 'Santé',
    summary: 'Trouver un médecin traitant dépend beaucoup de l’endroit où l’on vit. Faut-il encadrer l’installation des médecins, ou les inciter davantage ?',
    editorial: 'brouillon-ia', updatedAt: TODAY,
    facts: [
      { text: "En 2024, l'accessibilité moyenne aux médecins généralistes est de 3,3 consultations par an et par habitant, en léger recul par rapport à 2023 (-1,1 %).", sourceIds: ['drees-apl'] },
      { text: "Les 10 % d'habitants les mieux dotés disposent d'une accessibilité 4,3 fois supérieure à celle des 10 % les moins dotés.", sourceIds: ['drees-apl'] },
      { text: "Selon l'Ordre des médecins, le nombre de médecins en activité régulière a augmenté de 0,6 % au 1er janvier 2025, première hausse depuis 2010. Les généralistes représentent 42,3 % de l'effectif.", sourceIds: ['vp-deserts'] },
      { text: "Une proposition de loi adoptée par l'Assemblée nationale prévoit de conditionner l'installation, hors zones manquant de médecins, au départ d'un confrère. La commission des affaires sociales du Sénat a rendu son rapport le 27 mai 2026.", sourceIds: ['senat-668'] },
    ],
    issues: [
      { title: 'Le nombre ou la répartition ?', text: 'Répartir autrement ne crée pas de médecins. En former plus prend de nombreuses années.' },
      { title: 'Liberté d’installation', text: 'Les médecins libéraux choisissent leur lieu d’exercice. D’autres professions de santé connaissent déjà des limites.' },
      { title: 'Autres façons de soigner', text: 'Maisons de santé, télémédecine et partage de tâches peuvent compléter la présence médicale, sans toujours la remplacer.' },
    ],
    viewpoints: [
      { title: 'Réguler l’installation', text: 'Limiter les installations là où l’offre est suffisante pour orienter vers les zones qui en manquent.' },
      { title: 'Inciter sans contraindre', text: 'Aides financières, logement, exercice en équipe : rendre les territoires attractifs.' },
      { title: 'Organiser le soin autrement', text: 'Confier davantage d’actes aux infirmiers et aux pharmaciens, et développer les équipes mobiles.' },
    ],
    thesis: 'Encadrer l’installation des médecins là où l’offre de soins est jugée suffisante.',
    argsFor: [
      { title: 'Égalité d’accès', text: 'Les études et les consultations sont financées en grande partie par la collectivité, qui peut en organiser la répartition.' },
      { title: 'Limites des incitations', text: 'Des aides existent depuis les années 2000 et les écarts entre territoires restent élevés.' },
    ],
    argsAgainst: [
      { title: 'Risque de découragement', text: 'De jeunes médecins pourraient préférer le salariat, une autre spécialité ou l’étranger.' },
      { title: 'Pénurie générale', text: 'Quand presque tous les territoires manquent de médecins, déplacer l’offre crée de nouveaux manques.' },
    ],
    consequences: [
      { title: 'Pour les patients', text: 'Un effet possible à moyen terme dans les zones sous-dotées ; des délais inchangés à court terme.' },
      { title: 'Pour les médecins', text: 'Une liberté réduite dans les zones les mieux dotées, avec un effet sur la valeur des cabinets.' },
    ],
    costs: [{ title: 'Régulation', text: 'Coût administratif de gestion des autorisations. Aucun chiffrage public n’a été trouvé pour ce dossier.' }, { title: 'Incitations', text: 'Dépense récurrente, dont l’efficacité doit être évaluée territoire par territoire.' }],
    uncertainties: ['La DREES déconseille de comparer l’indicateur sur de longues périodes, car il ne tient pas pleinement compte du vieillissement.', 'L’effet d’une régulation sur le choix des étudiants n’est pas connu à l’avance.'],
    indicators: ['Accessibilité potentielle localisée (APL)', 'Écart entre les 10 % les mieux et les moins bien dotés', 'Part des patients sans médecin traitant'],
    expertAnalyses: [], expertiseNeeded: ['Médecin généraliste en zone rurale', 'Économiste de la santé', 'Représentant des internes', 'Association d’usagers'], datasets: [],
    sources: [
      { id: 'drees-apl', title: 'Accessibilité aux soins de premier recours en 2024', publisher: 'DREES', url: 'https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260722-accessibilite-aux-soins-de-premier-recours-en-2024' },
      { id: 'vp-deserts', title: 'Santé : quelle politique publique contre les déserts médicaux ?', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/eclairage/24080-sante-quelle-politique-publique-contre-les-deserts-medicaux' },
      { id: 'senat-668', title: 'Rapport n° 668 (2025-2026) de la commission des affaires sociales', publisher: 'Sénat', url: 'https://www.senat.fr/rap/l25-668/l25-6681.pdf' },
    ],
  },
  {
    id: 'mix-electrique', pillar: 'infrastructures', photo: 'ville', title: 'Le mix électrique', theme: 'Énergie',
    summary: 'Nucléaire, hydraulique, éolien, solaire : comment produire une électricité sûre, abordable et peu émettrice dans les décennies à venir ?',
    editorial: 'brouillon-ia', updatedAt: TODAY,
    facts: [
      { text: "En 2025, la France métropolitaine a produit 547,5 TWh d'électricité, dont environ 95 % à partir de sources bas-carbone (nucléaire et renouvelables).", sourceIds: ['vp-elec', 'cde-elec'] },
      { text: 'Le nucléaire a fourni 373 TWh, soit 68,1 % de la production.', sourceIds: ['cde-elec'] },
      { text: "Le solaire a progressé de 8,1 TWh en un an. Il représente 6 % de la production, et l'éolien 9,1 %.", sourceIds: ['cde-elec'] },
    ],
    issues: [
      { title: 'Des choix de très long terme', text: 'Une centrale ou un réseau engage plusieurs générations. Les décisions prises aujourd’hui seront difficiles à inverser.' },
      { title: 'Produire quand il faut', text: 'Le solaire et l’éolien varient avec la météo. Leur part dépend des réseaux, du stockage et de la souplesse des autres moyens.' },
      { title: 'Risques différents', text: 'Déchets et sûreté pour le nucléaire, occupation de l’espace et matériaux pour les renouvelables.' },
    ],
    viewpoints: [
      { title: 'Relancer le nucléaire', text: 'Construire de nouveaux réacteurs pour garantir une production pilotable et bas-carbone.' },
      { title: 'Viser une part très élevée de renouvelables', text: 'Développer solaire et éolien, plus rapides à installer, avec stockage et sobriété.' },
      { title: 'Associer les deux', text: 'Conserver un socle nucléaire et accélérer les renouvelables, en ajustant selon les coûts constatés.' },
    ],
    thesis: 'Construire de nouveaux réacteurs nucléaires pour remplacer une partie du parc actuel.',
    argsFor: [
      { title: 'Stabilité', text: 'Une production qui ne dépend pas de la météo facilite l’équilibre du réseau.' },
      { title: 'Savoir-faire', text: 'La France dispose d’un parc et d’une filière industrielle existants.' },
    ],
    argsAgainst: [
      { title: 'Délais et coûts', text: 'De nouveaux réacteurs demandent de longues années et des investissements dont le coût final est incertain.' },
      { title: 'Déchets', text: 'Les déchets les plus radioactifs exigent une gestion sur un temps qui dépasse celui des institutions.' },
    ],
    consequences: [
      { title: 'Pour les ménages', text: 'La facture dépend des coûts de production, du réseau, des taxes et du marché européen.' },
      { title: 'Pour les territoires', text: 'Emplois, paysages et usages des sols changent selon les filières choisies.' },
    ],
    costs: [{ title: 'Investissement', text: 'Élevé dans tous les scénarios : production, réseau et entretien du parc. Un tableau comparatif sourcé reste à établir avec des experts de sensibilités différentes.' }],
    uncertainties: ['Évolution de la consommation (industrie, véhicules, chauffage).', 'Coût réel des nouveaux réacteurs et du stockage.', 'Effets du climat sur l’hydraulique et le refroidissement des centrales.'],
    indicators: ['Part bas-carbone de la production', 'Prix payé par les ménages', 'Durée moyenne de coupure', 'Émissions par kWh'],
    expertAnalyses: [], expertiseNeeded: ['Ingénieur du réseau électrique', 'Économiste de l’énergie', 'Spécialiste de la sûreté nucléaire', 'Association environnementale'], datasets: [mixElectrique],
    sources: [
      { id: 'vp-elec', title: 'Électricité : production et exportations en hausse en 2025', publisher: 'Vie publique (DILA)', url: 'https://www.vie-publique.fr/en-bref/301656-electricite-production-et-exportations-en-hausse-en-2025' },
      { id: 'cde-elec', title: '95,2 % d’électricité bas carbone en 2025 (synthèse du bilan RTE)', publisher: 'Connaissance des énergies', url: 'https://www.connaissancedesenergies.org/node/184271' },
      mixElectrique.source,
    ],
  },
  {
    id: 'adaptation-climat', pillar: 'environnement', photo: 'jardins', title: 'S’adapter au climat de demain', theme: 'Climat',
    summary: 'La France se prépare officiellement à un réchauffement de 4 °C en 2100. Qui doit agir, et qui doit payer ?',
    editorial: 'brouillon-ia', updatedAt: TODAY,
    facts: [
      { text: "Le troisième Plan national d'adaptation au changement climatique a été publié le 10 mars 2025. Il compte 52 mesures.", sourceIds: ['pnacc3', 'pnacc3-actu'] },
      { text: 'La trajectoire de référence retient un réchauffement de 2 °C en 2030, 2,7 °C en 2050 et 4 °C en 2100 par rapport à l’ère préindustrielle.', sourceIds: ['tracc'] },
      { text: 'En février 2026, le ministère indiquait que 80 % des actions du plan étaient engagées. « Engagée » ne signifie pas « achevée ».', sourceIds: ['pnacc3-suivi'] },
    ],
    issues: [
      { title: 'Prévenir ou réparer ?', text: 'Dépenser avant une catastrophe est moins visible que réparer après.' },
      { title: 'Solidarité entre territoires', text: 'Littoral, montagne, villes et campagnes ne sont pas exposés de la même façon.' },
      { title: 'Adapter sans renoncer à réduire', text: 'L’adaptation ne remplace pas la baisse des émissions.' },
    ],
    viewpoints: [
      { title: 'Planifier au niveau national', text: 'Des normes et un financement communs, pour éviter des inégalités de protection.' },
      { title: 'Confier la décision aux territoires', text: 'Chaque commune connaît ses risques et peut choisir ses priorités.' },
      { title: 'Miser sur l’initiative privée', text: 'Assurances, entreprises et propriétaires sont les premiers intéressés à réduire leurs risques.' },
    ],
    thesis: 'Imposer des obligations nationales d’adaptation, financées en commun.',
    argsFor: [
      { title: 'Équité', text: 'Un même niveau de protection, quels que soient les moyens de la commune.' },
      { title: 'Anticipation', text: 'Les bâtiments et réseaux construits aujourd’hui serviront encore dans plusieurs décennies.' },
    ],
    argsAgainst: [
      { title: 'Coût immédiat', text: 'De nouvelles normes renchérissent les travaux pour les ménages, les entreprises et les communes.' },
      { title: 'Solutions uniformes', text: 'Une règle unique peut être mal adaptée à des situations locales très différentes.' },
    ],
    consequences: [
      { title: 'Pour les habitants', text: 'Logements, écoles et transports à adapter à la chaleur ; possibles restrictions de construction.' },
      { title: 'Pour l’économie', text: 'Agriculture, tourisme et assurance concernés en premier.' },
    ],
    costs: [{ title: 'Financement', text: 'Le financement du plan est discuté : des élus locaux ont critiqué, dès sa publication, l’absence de moyens dédiés.' }],
    uncertainties: ['Le niveau de réchauffement dépendra des émissions mondiales.', 'Les effets locaux restent plus incertains que la moyenne nationale.'],
    indicators: ['Part des mesures achevées, et non seulement engagées', 'Nombre de logements exposés', 'Coût annuel des sinistres climatiques'],
    expertAnalyses: [], expertiseNeeded: ['Climatologue', 'Économiste de l’assurance', 'Élu local', 'Agriculteur'], datasets: [trajectoireClimat],
    sources: [
      { id: 'pnacc3', title: '3e Plan national d’adaptation au changement climatique', publisher: 'Ministère de la Transition écologique', url: 'https://www.ecologie.gouv.fr/dossiers/france-sadapte/3e-plan-national-dadaptation-changement-climatique' },
      { id: 'pnacc3-actu', title: 'Le gouvernement lance le nouveau plan national d’adaptation', publisher: 'Ministère de la Transition écologique', url: 'https://www.ecologie.gouv.fr/actualites/gouvernement-lance-nouveau-plan-national-dadaptation-changement-climatique' },
      trajectoireClimat.source,
      { id: 'pnacc3-suivi', title: 'Synthèse du point d’avancement du PNACC, février 2026', publisher: 'Ministère de la Transition écologique', url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/Synthese-du%20point-d-avancement-du-PNACC-fevrier-2026_0.pdf' },
      { id: 'maire-info', title: 'Adaptation au changement climatique : 200 actions mais pas d’argent', publisher: 'Maire info (AMF)', url: 'https://www.maire-info.com/climat/adaptation-au-changement-climatique-200-actions-mais-pas-d%27argent-article-29485' },
    ],
  },
]

/** Thèmes du questionnaire couverts par chaque dossier. */
export const dossierThemes: Record<string, ThemeId[]> = {
  'participation-citoyenne': ['democratie', 'institutions', 'territoires'],
  'vote-blanc': ['institutions', 'democratie'],
  'independance-parquet': ['justice', 'institutions'],
  'acces-aux-soins': ['sante', 'territoires'],
  'mix-electrique': ['environnement', 'economie'],
  'adaptation-climat': ['environnement', 'territoires'],
}
