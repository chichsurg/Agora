# Ressources graphiques d'AGORA

## Marque (`brand/`)
- `logo-agora-original.jpeg` : logo original fourni par le fondateur (REF-01). Source de vérité.
- `agora-symbole.png`, `agora-mot-bleu.png`, `agora-logo-clair.png` : extraits du logo original, sur fond
  transparent. Écart moyen mesuré par superposition avec l'original : environ 1 niveau sur 255.
- `agora-mot-blanc.png`, `agora-logo-sombre.png` : même tracé, mot en blanc, d'après la « version sombre »
  de la planche REF-09. À confirmer par le fondateur.
- `icone-app-*.png` : symbole sur fond ivoire, d'après la variante « Clair » de REF-09.

## Icônes (`icons/`)
Les cinq icônes originales (REF-04 à REF-08), marges transparentes rognées, tracés et couleurs inchangés.

## Photographies (`photos/`)
Wikimedia Commons, recadrées et redimensionnées.

| Fichier | Sujet | Auteur | Licence | Fichier d'origine |
| --- | --- | --- | --- | --- |
| `invalides-dome.jpg` | Dôme des Invalides | Jebulon | CC0 1.0 | `Dôme Saint Louis des Invalides soir.jpg` |
| `assemblee-nationale.jpg` | Assemblée nationale | BirchLog | CC BY-SA 4.0 | `Facade Assemblée Nationale.jpg` |
| `palais-du-luxembourg.jpg` | Palais du Luxembourg | Benh | CC BY-SA 3.0 | `Palais Luxembourg Sunset Edit.JPG` |
| `rue-soufflot.jpg` | Rue Soufflot | Nicolas Torquet | CC BY-SA 4.0 | `View of Paris from the Panthéon place.jpg` |

## Illustrations de synthèse (`photos/`)
Extraites des huit planches d'identité fournies par le fondateur (décembre 2026) : textes retirés par reconstruction,
zones masquées complétées, agrandissement ×4 avec le modèle ESRGAN (`@upscalerjs/esrgan-thick`, licence MIT).
Fichiers : `hero-dome`, `parvis`, `arche-citoyens`, `ville`, `statue`, `colonnade-ruban`, `assemblee-dome`, `drapeau`,
`dome-dore`, `buste`, `citoyens`, `urne`, `arche-ciel`, `fronton`, `cercle`, `jardins`.
Lieux et personnes n'existent pas. Les originaux en haute définition donneraient un meilleur résultat.

## Monogramme 6R (`brand/6r-monogramme.svg`)
Tracé vectoriel reconstruit d'après la planche d'identité, vérifié par superposition. À remplacer par le fichier source s'il existe.

## Carte
Contours des départements : MapSVG via `@svg-maps/france.departments`, CC BY 4.0. Noms et codes : `@etalab/decoupage-administratif`, MIT.
