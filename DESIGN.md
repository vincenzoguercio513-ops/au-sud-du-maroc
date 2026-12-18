# Au Sud du Maroc : design system

## Direction

Mise en page « grande photo et papier » : en-tête transparent sur une photo plein écran, grands titres condensés en capitales, un groupe de mots écrit à la main, sections qui alternent papier, terre et encre noire. La référence de mise en page est un autre site de restaurant du même propriétaire (anatols-servon.onrender.com). Les couleurs d'accent viennent d'Au Sud du Maroc : le safran du logo et le rouge velours des chaises.

## Couleurs

| Jeton | Valeur | Rôle |
|---|---|---|
| `--ink` | #17120f | Fonds sombres, en-tête au défilement, pied de page, texte des boutons dorés |
| `--paper` | #f7f1e7 | Fond principal, texte sur fond sombre |
| `--paper-2` | #eee3d1 | Sections alternées, pastilles de prix |
| `--argile` | #d8bc95 | Section « La maison » (grain de terre), mots manuscrits de l'ouverture |
| `--gold-soft` | #d6a75c | Boutons principaux, icônes et sur-titres sur fond sombre |
| `--gold` | #8a6433 | Sur-titres et icônes sur fond clair |
| `--rouge` | #b42330 | Mots manuscrits sur fond clair, bandeau qui défile, bouton flottant |
| `--rouge-clair` | #ec6a54 | Mots manuscrits sur fond sombre |
| `--safran` | #e36300 | Pastille du logo, étoile décorative des pages intérieures |

## Typographie

- **Anton** (titres, capitales) : `.hero h1`, `.h-section`, `.page-hero h1`, noms des plats, rubriques de la carte.
- **DM Sans** (texte, boutons, navigation), graisses 400 à 700.
- **Permanent Marker** (`.hand`) : un seul groupe de mots par titre, jamais en texte courant.
- Sur-titres `.eyebrow` : DM Sans 700, capitales espacées.

Les trois polices sont auto-hébergées dans `assets/fonts/`.

## Composants

- En-tête fixe transparent, plein (`.is-solid`) après 24 px de défilement ; menu mobile sous 980 px.
- `.hero` : photo plein écran, statut ouvert ou fermé, titre, deux boutons, encart « Infos pratiques ». `.hero--court` pour le traiteur.
- `.ticker` : bandeau rouge qui défile (arrêté si mouvement réduit).
- `.concept` : photo avec tampon rond « 80 couverts » et trois étapes numérotées.
- `.plats` : cartes photo, prix en pastille papier ; `.plat--grand` (2 × 2) et `.plat--large` (2 × 1).
- `.carte-apercu` et `.rubriques` : liens vers les rubriques de la carte sur fond noir.
- `.galerie` : mosaïque avec visionneuse.
- `.forts` (tuile chiffrée et cartes), `.services` (cartes sur fond noir), `.infos` (questions).
- `.venir` : horaires, coordonnées, plan Google Maps derrière un consentement (rien n'est chargé avant le clic, accord gardé 13 mois au plus).
- `.fab` : bouton flottant rouge, « La carte » (ou « Réserver » sur la carte).
- Carte : `.page-hero` noir, barre de rubriques collante, rubriques alternées, prix en pastille.

## Règles

- Pas de tiret long ni de « · » dans les titres et sous-titres.
- Pas d'avis, de note ou de label inventés : seulement les informations du restaurant.
- Boutons en pilule, au moins 48 px de haut.
- Sur fond sombre, le texte courant utilise `--muted-on-dark` et les mots manuscrits `--rouge-clair`.
