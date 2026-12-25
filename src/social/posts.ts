import type { Post } from './PostSvg'

// Exemples de démonstration. Les faits viennent des dossiers sourcés de l'application.

export const carousel: Post[] = [
  { id: 'c1', format: '4:5', layout: 'couverture', tag: 'Décryptage', title: 'Le vote blanc doit-il compter ?', body: ['Six pages pour comprendre, sans choisir à votre place.'], photo: 'dome' },
  { id: 'c2', format: '4:5', layout: 'liste', tag: 'Le constat', title: 'Que devient un vote blanc aujourd’hui ?', body: ['Il est décompté à part depuis la loi du 21 février 2014.', 'Il n’entre pas dans les suffrages exprimés.', 'Il ne change donc pas le résultat.'], note: 'Source : loi n° 2014-172, Légifrance' },
  { id: 'c3', format: '4:5', layout: 'liste', tag: 'Les enjeux', title: 'Trois questions à se poser', body: ['Que veut dire un vote blanc : un refus, un doute, une protestation ?', 'Que faire si aucune option n’atteint la majorité ?', 'Un nouveau vote donnerait-il un autre résultat ?'] },
  { id: 'c4', format: '4:5', layout: 'comparaison', tag: 'Comparaison', title: 'Les arguments des deux côtés', body: ['Pour | Contre', 'Reconnaître ceux qui se déplacent sans choisir. | Une élection pourrait ne désigner personne.', 'Inciter à revoir l’offre ou la question. | Le blanc réunit des motifs très différents.', 'Faire revenir certains abstentionnistes. | La légitimité de l’élu serait contestée.'] },
  { id: 'c5', format: '4:5', layout: 'liste', tag: 'Les pistes', title: 'Trois options possibles', body: ['Garder le décompte séparé.', 'Le compter parmi les suffrages exprimés.', 'Lui donner un effet au-delà d’un seuil.'] },
  { id: 'c6', format: '4:5', layout: 'outro', tag: 'Synthèse', title: 'Et vous, qu’en pensez-vous ? Lisez le dossier et ses sources.', body: ['Lire le dossier'] },
]

export const reel: Post[] = [
  { id: 'r1', format: '9:16', layout: 'couverture', tag: 'Démocratie', title: 'Et si les citoyens votaient les lois ?', body: [], photo: 'dome', seconds: 3 },
  { id: 'r2', format: '9:16', layout: 'sombre', tag: 'Explication', title: 'Une idée simple, des règles à préciser', body: ['Le Parlement prépare le texte. Les citoyens l’adoptent, le rejettent ou demandent une reformulation.'], photo: 'buste', seconds: 8 },
  { id: 'r3', format: '9:16', layout: 'chiffres', tag: 'Repère', title: 'L’abstention aux référendums varie beaucoup', body: ['1969 | 19,9 %', '1992 | 30,3 %', '2000 | 69,8 %', '2005 | 30,6 %'], note: 'Source : Vie publique. % des inscrits', seconds: 9 },
  { id: 'r4', format: '9:16', layout: 'question', tag: 'Question ouverte', title: 'Tout voter, est-ce souhaitable ?', body: ['Pour', 'Contre', 'Blanc'], photo: 'parvis', seconds: 7 },
  { id: 'r5', format: '9:16', layout: 'outro', tag: '', title: 'La place publique, réinventée.', body: ['Participer'], seconds: 3 },
]

export const singles: Post[] = [
  { id: 's1', format: '4:5', layout: 'citation', tag: 'Principe', title: 'Nous n’avons pas besoin d’être d’accord pour réfléchir ensemble.', body: ['Principe d’AGORA'] },
  { id: 's2', format: '4:5', layout: 'chiffres', tag: 'Infographie', title: 'Produire l’électricité en France', body: ['Nucléaire | 373 TWh', 'Hydraulique | 62,4 TWh', 'Éolien | 49,6 TWh', 'Solaire | 32,9 TWh'], note: 'Source : RTE, bilan électrique 2025' },
  { id: 's3', format: '4:5', layout: 'couverture', tag: 'Santé', title: 'Pourquoi est-il si difficile de trouver un médecin ?', body: ['Un dossier, des sources, des avis opposés.'], photo: 'ville' },
  { id: 's4', format: '9:16', layout: 'question', tag: 'Question du jour', title: 'Faut-il un seuil de participation pour adopter une loi ?', body: ['Pour', 'Contre', 'Blanc'], photo: 'horizon' },
]
