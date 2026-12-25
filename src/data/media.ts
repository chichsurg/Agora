import type { ImageId } from '../domain/types'

// Images de public/assets/photos/.
// - photo : photographie réelle, Wikimedia Commons, licence libre, recadrée ;
// - illustration : visuel de synthèse tiré des planches d'identité fournies par le fondateur
//   (textes retirés, agrandi ×4). Lieux et personnes n'existent pas : ne jamais le présenter
//   comme un reportage, une preuve ou le portrait d'un participant.

export type Media =
  | { kind: 'photo'; file: string; subject: string; author: string; license: string; licenseUrl: string; source: string }
  | { kind: 'illustration'; file: string; subject: string; board: string }

const commons = (name: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g, '_'))}`
const ill = (file: string, subject: string, board: string): Media => ({ kind: 'illustration', file: `${file}.jpg`, subject, board })

export const photos: Record<ImageId, Media> = {
  accueil: ill('hero-dome', 'Dôme et ville au coucher du soleil', 'REF-14'),
  parvis: ill('parvis', 'Citoyens sur les marches d’un édifice public', 'Planche d’identité'),
  'arche-citoyens': ill('arche-citoyens', 'Assemblée assise sous une arche', 'Planche d’identité'),
  ville: ill('ville', 'Toits et ville au soir', 'Planche d’identité'),
  statue: ill('statue', 'Visage de marbre', 'Planche d’identité'),
  colonnade: ill('colonnade-ruban', 'Colonnade et ruban indigo', 'REF-13'),
  panorama: ill('assemblee-dome', 'Édifice à colonnes et dôme', 'REF-10'),
  drapeau: ill('drapeau', 'Colonnade et drapeau', 'REF-14'),
  dome: ill('dome-dore', 'Dôme en lumière dorée', 'REF-13'),
  buste: ill('buste', 'Statue antique', 'REF-13'),
  horizon: ill('citoyens', 'Citoyens face à la ville', 'REF-13'),
  urne: ill('urne', 'Bulletin glissé dans une urne', 'REF-14'),
  'arche-ciel': ill('arche-ciel', 'Arche de pierre et ciel', 'REF-11'),
  fronton: ill('fronton', 'Fronton et drapeau', 'REF-11'),
  cercle: ill('cercle', 'Discussion en plein air', 'REF-11'),
  jardins: ill('jardins', 'Collines cultivées', 'REF-14'),
  invalides: {
    kind: 'photo', file: 'invalides-dome.jpg', subject: 'Dôme des Invalides, Paris, en fin de journée', author: 'Jebulon',
    license: 'CC0 1.0 (domaine public)', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr', source: commons('Dôme Saint Louis des Invalides soir.jpg'),
  },
  assemblee: {
    kind: 'photo', file: 'assemblee-nationale.jpg', subject: "Façade de l'Assemblée nationale, Paris", author: 'BirchLog',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr', source: commons('Facade Assemblée Nationale.jpg'),
  },
  luxembourg: {
    kind: 'photo', file: 'palais-du-luxembourg.jpg', subject: 'Palais du Luxembourg, siège du Sénat, Paris', author: 'Benh',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr', source: commons('Palais Luxembourg Sunset Edit.JPG'),
  },
  soufflot: {
    kind: 'photo', file: 'rue-soufflot.jpg', subject: 'La rue Soufflot vue depuis la place du Panthéon, Paris', author: 'Nicolas Torquet',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr', source: commons('View of Paris from the Panthéon place.jpg'),
  },
}

export type PhotoId = ImageId
