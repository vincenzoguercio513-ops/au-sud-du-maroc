# Au Sud du Maroc : design system

## Direction

Mise en page de grande brasserie, claire et généreuse, dans l'esprit des sites de chaînes de restaurants à la française (référence de mise en page donnée par le client : hippopotamus.fr). On reprend la structure et le ton, jamais la marque : les couleurs, le logo et les photos sont ceux d'Au Sud du Maroc.

- Fond blanc, texte presque noir, un seul rouge d'action.
- Titres très gras en capitales, alignés à gauche.
- Grande photo d'ouverture avec titre blanc en bas à gauche.
- Plats en photos rondes, séparés par de fins filets verticaux.
- Bandeau de mots qui défile entre deux sections.
- Grandes cartes photo arrondies avec texte en surimpression et bouton.
- Pied de page gris clair.

## Couleurs

| Nom | Valeur | Rôle |
|---|---|---|
| Blanc | `#ffffff` | Fond principal |
| Encre | `#1e1e1e` | Titres et texte |
| Gris | `#555049` | Texte secondaire |
| Filet | `#e4dfd8` | Séparateurs |
| Sable | `#f3f0eb` | Pied de page, encarts |
| Rouge velours | `#a3172a` | Boutons, liens, icônes : la couleur des chaises de velours du restaurant |
| Rouge sombre | `#7c0f1f` | Survol |
| Safran | `#e36300` | Bandeau du logo uniquement, nom en blanc en grand corps |

## Typographie

- **Montserrat** pour tout le site, hébergée localement.
- Titres : 900, capitales, interlettrage léger.
- Texte : 400 à 600, 16 à 18 px.
- Boutons : 800, capitales, 14 px, pilule rouge.

## Composants

- **Boutons** : pilule rouge pleine (texte blanc), pilule contour encre, pilule blanche sur photo. Hauteur 44 px minimum.
- **Photos** : rondes pour les plats, coins de 20 px pour les cartes.
- **Icônes** : trait rouge, tirées du sprite `assets/icons.svg`.

## Règles

- Pas de tirets décoratifs ni de points médians dans les titres.
- Photos du restaurant en priorité ; Unsplash seulement là où il n'en existe pas.
- Google Maps chargé uniquement après consentement. Polices hébergées sur le site.
- Le bandeau qui défile s'arrête si le visiteur demande moins d'animations.
