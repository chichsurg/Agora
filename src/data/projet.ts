import type { Decision, Pillar } from '../domain/projet'

// Bible du projet 6ÈME RÉPUBLIQUE. Source unique : l'application l'affiche et
// `npm run docs:bible` en tire docs/BIBLE-6EME-REPUBLIQUE.md.

export const VISION = {
  principle: 'Les citoyens décident, les experts éclairent, les institutions garantissent les droits et appliquent les décisions.',
  intro:
    "6ÈME RÉPUBLIQUE est un laboratoire démocratique indépendant. Il explore un autre modèle institutionnel pour la France, le met à l'épreuve d'avis contradictoires et rend ses choix publics. Ce n'est ni un parti, ni une campagne électorale, ni un service de l'État.",
  agora:
    "AGORA est la plateforme où ces sujets s'expliquent et se discutent. Elle accueille au même titre les personnes favorables et opposées au projet : ses dossiers, ses débats et ses résultats ne servent pas à le promouvoir.",
}

export const pillars: Pillar[] = [
  {
    id: 'regalien', num: 1, title: 'Fonctions régaliennes', short: 'Régalien',
    summary: 'Justice, sécurité, défense, diplomatie et protection des citoyens.',
    fields: ['Justice', 'Sécurité intérieure', 'Défense', 'Diplomatie', 'Protection des citoyens'],
    questions: [
      "Comment garantir l'indépendance de la justice tout en assurant la cohérence de la politique pénale ?",
      'Quelles décisions de défense peuvent être soumises au vote sans exposer le pays ?',
      'Comment renforcer les droits des victimes sans affaiblir la présomption d’innocence ?',
    ],
    expertise: ['Magistrats du siège et du parquet', 'Avocats pénalistes et associations de victimes', 'Constitutionnalistes', 'Spécialistes de la défense et des relations internationales'],
  },
  {
    id: 'fondations', num: 2, title: 'Fondations du vivre-ensemble', short: 'Vivre-ensemble',
    summary: 'Santé, éducation, protection sociale, recherche et culture.',
    fields: ['Santé', 'Éducation', 'Protection sociale', 'Recherche', 'Culture'],
    questions: [
      'Comment assurer un accès comparable aux soins sur tout le territoire ?',
      "Quelle part d'autonomie laisser aux établissements scolaires ?",
      'Comment financer durablement la protection sociale ?',
    ],
    expertise: ['Soignants de ville et hospitaliers', 'Économistes de la santé et de la protection sociale', "Enseignants et chercheurs en sciences de l'éducation", 'Représentants des usagers'],
  },
  {
    id: 'infrastructures', num: 3, title: 'Infrastructures vitales', short: 'Infrastructures',
    summary: 'Énergie, transports, logement, alimentation, eau et numérique.',
    fields: ['Énergie', 'Transports', 'Logement', 'Alimentation', 'Eau', 'Numérique'],
    questions: [
      "Quel équilibre entre sources d'électricité à long terme ?",
      'Quelles infrastructures doivent rester sous contrôle public ?',
      'Comment arbitrer les usages de l’eau en période de tension ?',
    ],
    expertise: ['Ingénieurs du système électrique', 'Économistes de l’énergie', 'Urbanistes et bailleurs', 'Agriculteurs et hydrologues'],
  },
  {
    id: 'democratie', num: 4, title: 'Vie démocratique et gouvernance', short: 'Démocratie',
    summary: 'Institutions, participation, libertés, transparence et contrôle des dépenses publiques.',
    fields: ['Institutions', 'Participation', 'Libertés publiques', 'Transparence', 'Contrôle des dépenses'],
    questions: [
      'Quelle majorité exiger pour adopter une loi par vote citoyen ?',
      'Qui contrôle la conformité d’un texte aux droits fondamentaux, et à quel moment ?',
      'Comment rendre lisible l’usage de l’argent public ?',
    ],
    expertise: ['Constitutionnalistes', 'Politistes spécialistes du vote', 'Magistrats financiers', 'Spécialistes de la sécurité des systèmes de vote'],
  },
  {
    id: 'environnement', num: 5, title: 'Environnement et résilience', short: 'Environnement',
    summary: 'Biodiversité, climat, ressources, adaptation et prévention des crises.',
    fields: ['Biodiversité', 'Climat', 'Ressources', 'Adaptation', 'Prévention des crises'],
    questions: [
      "Qui doit payer l'adaptation au changement climatique ?",
      'Quelle place donner au long terme dans des décisions votées aujourd’hui ?',
      'Comment préparer les territoires aux crises sans les figer ?',
    ],
    expertise: ['Climatologues et écologues', 'Économistes de l’assurance et du risque', 'Élus locaux', 'Représentants des filières économiques concernées'],
  },
]

export const decisions: Decision[] = [
  // Règles validées par le fondateur (prompt maître, décembre 2026).
  { id: 'V1', status: 'validee', topic: 'Vote', title: 'Toutes les lois nationales passent devant les citoyens', text: 'Chaque loi nationale est soumise au vote citoyen avant son adoption définitive.' },
  { id: 'V2', status: 'validee', topic: 'Vote', title: 'Les citoyens ont le dernier mot', text: 'Aucune institution ne peut adopter une loi nationale contre le résultat du vote citoyen.' },
  { id: 'V3', status: 'validee', topic: 'Parlement', title: 'Le Parlement prépare et amende', text: 'Le Parlement prépare, rédige, examine et amende les propositions de loi avant le vote.' },
  { id: 'V4', status: 'validee', topic: 'Expertise', title: 'Les experts évaluent, ils ne décident pas', text: 'Les experts évaluent les options et leurs conséquences sans se substituer aux citoyens.' },
  { id: 'V5', status: 'validee', topic: 'Exécution', title: 'Le gouvernement applique, la justice protège', text: 'Le gouvernement applique les lois. Une justice indépendante et des garanties constitutionnelles protègent les libertés et les droits fondamentaux.' },
  { id: 'V6', status: 'validee', topic: 'Vote', title: 'Trois choix : POUR, CONTRE, BLANC', text: 'Le bulletin propose trois réponses distinctes, présentées à égalité.' },
  { id: 'V7', status: 'validee', topic: 'Vote', title: 'Le BLANC compte dans le résultat', text: "Le vote blanc entre dans les suffrages qui déterminent le résultat, contrairement à l'abstention et au vote nul." },
  { id: 'V8', status: 'validee', topic: 'Vote', title: 'BLANC en tête : le texte est reformulé', text: 'Le Parlement reformule substantiellement le texte, organise une nouvelle concertation et le soumet à un nouveau vote citoyen.' },

  // Hypothèses de travail.
  { id: 'H1', status: 'hypothese', topic: 'Expertise', title: 'Dossier contradictoire obligatoire', text: 'Aucun texte ne serait soumis au vote sans un dossier public : arguments des deux côtés, sources, coûts, conséquences, risques et indicateurs de suivi, signés par plusieurs experts du domaine.' },
  { id: 'H2', status: 'hypothese', topic: 'Calendrier', title: 'Sessions de vote groupées', text: 'Les lois pourraient être regroupées en sessions régulières, pour laisser le temps de l’information et limiter la lassitude.' },
  { id: 'H3', status: 'hypothese', topic: 'Suivi', title: 'Bilan public après application', text: 'Chaque loi adoptée ferait l’objet d’un bilan public à une date fixée dans le texte, comparé aux indicateurs annoncés.' },

  // Questions à arbitrer.
  {
    id: 'O1', status: 'ouverte', topic: 'Majorité', title: 'Quelle majorité pour adopter une loi ?',
    text: 'Avec trois choix qui comptent, le POUR peut arriver en tête sans réunir la moitié des suffrages.',
    options: [
      { label: 'Majorité relative', pro: 'Une décision est presque toujours prise.', con: 'Une loi peut passer avec moins de 50 % de POUR.' },
      { label: 'Majorité absolue', pro: 'Toute loi adoptée est soutenue par plus de la moitié des suffrages.', con: 'Les BLANC pèsent alors comme un frein, proche d’un CONTRE.' },
      { label: 'Selon la nature du texte', pro: 'Exigence plus forte pour les textes touchant aux libertés.', con: 'Il faut classer les textes, ce qui peut être contesté.' },
    ],
  },
  {
    id: 'O2', status: 'ouverte', topic: 'Majorité', title: 'Que faire en cas d’égalité ?', text: 'Deux choix, ou les trois, peuvent arriver exactement à égalité en tête.',
    options: [
      { label: 'Texte non adopté', pro: 'Simple, protège le droit existant.', con: 'Avantage le statu quo.' },
      { label: 'Nouveau vote', pro: 'Les citoyens tranchent eux-mêmes.', con: 'Délai et coût supplémentaires.' },
    ],
  },
  {
    id: 'O3', status: 'ouverte', topic: 'Participation', title: 'Faut-il un seuil de participation ?', text: 'Une loi pourrait être décidée par une petite part des électeurs si la participation est faible.',
    options: [
      { label: 'Aucun seuil', pro: 'L’abstention ne bloque pas la décision.', con: 'Légitimité discutable quand peu de personnes votent.' },
      { label: 'Seuil minimal', pro: 'Garantit une base large.', con: 'Incite les opposants à s’abstenir plutôt qu’à voter CONTRE.' },
    ],
  },
  {
    id: 'O4', status: 'ouverte', topic: 'Urgence', title: 'Comment légiférer en urgence ?', text: 'Catastrophe, crise sanitaire ou menace grave : le délai d’un vote citoyen peut être incompatible avec l’urgence.',
    options: [
      { label: 'Loi provisoire puis vote', pro: 'Action immédiate, contrôle citoyen ensuite.', con: 'Le provisoire peut produire des effets irréversibles.' },
      { label: 'Vote accéléré', pro: 'Les citoyens décident dans tous les cas.', con: 'Peu de temps pour s’informer.' },
    ],
  },
  {
    id: 'O5', status: 'ouverte', topic: 'Budget', title: 'Comment voter le budget ?', text: 'Le budget est une loi annuelle, technique, avec une échéance impérative. Que se passe-t-il s’il est rejeté ou si le BLANC l’emporte ?',
    options: [
      { label: 'Vote sur l’ensemble', pro: 'Cohérent avec la règle V1.', con: 'Un rejet peut bloquer le financement des services publics.' },
      { label: 'Vote sur de grandes orientations', pro: 'Question compréhensible, exécution confiée au Parlement.', con: 'Fait exception à la règle V1.' },
      { label: 'Reconduction automatique en cas de rejet', pro: 'Évite le blocage.', con: 'Peut figer des dépenses dépassées.' },
    ],
  },
  {
    id: 'O6', status: 'ouverte', topic: 'Droits', title: 'À quel moment contrôler la constitutionnalité ?', text: 'Une loi votée par les citoyens peut porter atteinte à un droit fondamental.',
    options: [
      { label: 'Avant le vote', pro: 'Les citoyens votent sur un texte déjà vérifié.', con: 'Allonge la procédure.' },
      { label: 'Après le vote', pro: 'Contrôle sur le texte définitif.', con: 'Annuler un vote citoyen crée un conflit de légitimité.' },
      { label: 'Avant, avec recours ensuite', pro: 'Couvre aussi les effets découverts à l’usage.', con: 'Plus complexe à expliquer.' },
    ],
  },
  { id: 'O7', status: 'ouverte', topic: 'Vote', title: 'Combien de reformulations possibles ?', text: 'Si le BLANC arrive plusieurs fois en tête, faut-il limiter le nombre de renvois, imposer un délai, ou abandonner le texte ? Comment vérifier qu’une reformulation est « substantielle » ?' },
  { id: 'O8', status: 'ouverte', topic: 'Calendrier', title: 'Quel volume de lois et quels délais ?', text: 'Soumettre toutes les lois au vote suppose de fixer un nombre de scrutins par an, une durée d’information minimale et la place des textes techniques ou de transposition.' },
  { id: 'O9', status: 'ouverte', topic: 'Expertise', title: 'Qui choisit les experts ?', text: 'Mode de désignation, déclaration d’intérêts, pluralité des écoles de pensée, rémunération et droit de réponse restent à définir.' },
  { id: 'O10', status: 'ouverte', topic: 'Vote', title: 'Comment voter concrètement ?', text: 'Papier, correspondance ou en ligne : chaque modalité a ses effets sur le secret, la sincérité, l’accessibilité et la confiance. AGORA n’est pas un système de vote légal.' },
  { id: 'O11', status: 'ouverte', topic: 'Droits', title: 'Comment protéger les minorités ?', text: 'Quels droits doivent rester hors de portée d’un vote majoritaire, et qui en garde la liste ?' },
  { id: 'O12', status: 'ouverte', topic: 'International', title: 'Quelle place pour les traités et le droit européen ?', text: 'Articulation avec les engagements internationaux, et conséquences d’un vote qui les contredirait.' },
  { id: 'O13', status: 'ouverte', topic: 'Transition', title: 'Comment passer d’un système à l’autre ?', text: 'La voie juridique d’un changement de Constitution, son calendrier et ses étapes de validation restent à étudier.' },
]

/** Parcours d'une loi dans le modèle. Chaque étape renvoie aux décisions qui la fondent. */
export const lawPath: { title: string; actor: string; text: string; refs: string[] }[] = [
  { title: 'Proposer', actor: 'Citoyens, Parlement, gouvernement', text: 'Une proposition décrit un problème et un objectif.', refs: ['V3'] },
  { title: 'Rédiger', actor: 'Parlement', text: 'Le Parlement prépare, examine et amende le texte.', refs: ['V3'] },
  { title: 'Évaluer', actor: 'Experts pluralistes', text: 'Coûts, conséquences, risques et indicateurs sont publiés avec des avis contradictoires.', refs: ['V4', 'H1', 'O9'] },
  { title: 'Informer', actor: 'Tous', text: 'Le dossier est public et débattu pendant une durée à fixer.', refs: ['O8'] },
  { title: 'Voter', actor: 'Citoyens', text: 'POUR, CONTRE ou BLANC : trois choix, trois suffrages.', refs: ['V1', 'V6', 'V7', 'O1', 'O3'] },
  { title: 'Appliquer ou reformuler', actor: 'Gouvernement ou Parlement', text: 'Adoptée, la loi s’applique sous le contrôle du juge. Si le BLANC est en tête, le texte repart au Parlement.', refs: ['V5', 'V8', 'O7'] },
  { title: 'Suivre', actor: 'Tous', text: 'Les résultats sont comparés aux indicateurs annoncés.', refs: ['H3'] },
]

/** Comparaison descriptive. Les deux colonnes portent leurs limites : aucune n'est présentée comme meilleure. */
export const comparison: { topic: string; current: string; project: string; tension: string }[] = [
  { topic: 'Adopter une loi', current: 'Le Parlement vote la loi (article 24 de la Constitution). Le référendum reste une exception.', project: 'Le Parlement prépare le texte, les citoyens l’adoptent ou le rejettent (V1, V3).', tension: 'Temps disponible, participation régulière, technicité des textes (O3, O8).' },
  { topic: 'Vote blanc', current: 'Décompté à part depuis 2014, sans effet sur le résultat.', project: 'Compté dans les suffrages ; en tête, il impose une reformulation (V7, V8).', tension: 'Risque de blocage en cas de renvois répétés (O7).' },
  { topic: 'Déclencher un vote national', current: 'Le Président de la République, ou une initiative partagée entre parlementaires et électeurs (article 11).', project: 'Le vote est la règle pour toute loi nationale (V1).', tension: 'Nombre de scrutins et lassitude (O8).' },
  { topic: 'Droits fondamentaux', current: 'Contrôle par le Conseil constitutionnel, avant promulgation ou par question prioritaire.', project: 'Garanties constitutionnelles et justice indépendante (V5).', tension: 'Moment du contrôle et conflit avec un vote citoyen (O6, O11).' },
  { topic: 'Budget', current: 'Voté par le Parlement, ou adopté sans vote si l’article 49, alinéa 3 est engagé sans censure.', project: 'Relève en principe du vote citoyen (V1).', tension: 'Échéance annuelle et continuité des services (O5).' },
]

/** Étapes du projet, sans date tant qu'aucune n'est arrêtée par le fondateur. */
export const roadmap: { title: string; text: string; state: 'fait' | 'en-cours' | 'a-venir' }[] = [
  { title: 'Fondations', text: 'Identité, principes validés, prototype AGORA.', state: 'fait' },
  { title: 'Registre et dossiers', text: 'Questions ouvertes publiées, premiers dossiers sourcés à faire relire.', state: 'en-cours' },
  { title: 'Avis contradictoires', text: 'Solliciter des experts de sensibilités différentes et publier leurs analyses signées.', state: 'a-venir' },
  { title: 'Version connectée', text: 'Comptes, serveur, contrôle d’accès, analyse d’impact sur la protection des données et audit.', state: 'a-venir' },
  { title: 'Consultations publiques', text: 'Consultations sans effet juridique, avec méthode et limites publiées.', state: 'a-venir' },
]

export const charter: { title: string; text: string }[] = [
  { title: 'Égalité des participants', text: 'Une personne opposée au projet dispose des mêmes outils et de la même visibilité qu’une personne favorable.' },
  { title: 'Contradiction', text: 'Aucun dossier n’est publié avec un seul côté des arguments.' },
  { title: 'Preuve', text: 'Un fait cite sa source. Une estimation le dit. Une incertitude est écrite.' },
  { title: 'Respect des personnes', text: 'On critique des idées. Aucune accusation non démontrée n’est publiée ; la présomption d’innocence et les droits des victimes sont respectés.' },
  { title: 'Séparation', text: 'AGORA n’est ni un service de l’État, ni un outil de campagne, ni un système de vote légal.' },
  { title: 'Vie privée', text: 'Un vote est une opinion politique : il n’est jamais public et ne sert jamais à cibler un contenu.' },
]
