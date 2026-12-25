import type { Initiative } from '../domain/types'

// INITIATIVES FICTIVES. Elles montrent le fonctionnement de la carte ; aucune n'existe dans ces communes.
const i = (id: string, kind: Initiative['kind'], departement: string, commune: string, title: string, text: string): Initiative => ({ id, kind, departement, commune, title, text, demo: true })

export const initiatives: Initiative[] = [
  i('i1', 'Consultation', '31', 'Toulouse', 'Partager l’espace des quais', 'Quelle place pour les piétons, les vélos et les terrasses ?'),
  i('i2', 'Proposition', '31', 'Colomiers', 'Des bancs à l’ombre près des écoles', 'Un recensement des lieux d’attente sans ombre.'),
  i('i3', 'Débat', '69', 'Lyon', 'Ouvrir les cours d’école le week-end', 'Accès, sécurité et entretien.'),
  i('i4', 'Consultation', '13', 'Marseille', 'Horaires des bibliothèques', 'Ouvrir plus tard ou davantage de jours ?'),
  i('i5', 'Proposition', '59', 'Lille', 'Une carte des réparateurs', 'Donner une seconde vie aux objets du quotidien.'),
  i('i6', 'Consultation', '44', 'Nantes', 'Budget participatif des quartiers', 'Comment choisir les projets retenus ?'),
  i('i7', 'Débat', '35', 'Rennes', 'Tarif de l’eau et sobriété', 'Un prix progressif est-il juste pour les familles ?'),
  i('i8', 'Proposition', '33', 'Bordeaux', 'Des îlots de fraîcheur', 'Identifier les rues les plus exposées à la chaleur.'),
  i('i9', 'Consultation', '67', 'Strasbourg', 'Tri des biodéchets', 'Bornes collectives ou collecte à domicile ?'),
  i('i10', 'Débat', '75', 'Paris', 'Vie nocturne et sommeil', 'Concilier animation et tranquillité.'),
  i('i11', 'Proposition', '23', 'Guéret', 'Un bus santé intercommunal', 'Rapprocher les consultations des villages.'),
  i('i12', 'Consultation', '2A', 'Ajaccio', 'Accès au littoral', 'Réguler la fréquentation en été ?'),
  i('i13', 'Proposition', '974', 'Saint-Denis', 'Jardins partagés dans les écoles', 'Apprendre à cultiver en ville.'),
  i('i14', 'Débat', '38', 'Grenoble', 'Vélos et trottoinettes', 'Quelles règles de stationnement ?'),
]
