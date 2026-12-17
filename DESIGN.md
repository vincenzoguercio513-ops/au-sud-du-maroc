# Au Sud du Maroc : design system

## D'où vient la direction

Elle reprend la marque que le restaurant utilise déjà :
- le logo : un bandeau **orange safran** avec « Au Sud du Maroc » en blanc ;
- le **bordeaux** sombre de leur site et de leur carte papier ;
- la **façade de nuit**, face à l'église, avec ses arches de **néon rouge et vert** au-dessus des fenêtres ;
- la **rosace** rouge et noire de leur site ;
- la porte en zellige qui ferme leur site.

Le site se lit comme une soirée au restaurant : fond sombre et chaud, lumière orange, arches lumineuses.

## Couleurs

| Nom | Valeur | Rôle |
|---|---|---|
| Nuit | `#1f0a0e` | Fond principal |
| Bordeaux | `#4a0d17` | Surfaces, sections alternées, cartes |
| Bordeaux clair | `#6b1522` | Bordures, survols |
| Safran | `#e36300` | Logo, bouton principal (texte nuit dessus), bandeau traiteur |
| Crème | `#f6eadb` | Texte principal |
| Crème doux | `#d8c3ae` | Texte secondaire |
| Néon rouge | `#ff4b5c` | Contour des arches uniquement |
| Néon vert | `#3ee07f` | Contour intérieur des arches uniquement |

Sur safran, le texte courant est toujours nuit. Le blanc est réservé au nom du logo, en grand corps (24 px et plus), comme sur l'enseigne.

## Typographie

- Titres : **Calistoga**, empattements ronds et chaleureux, proche du lettrage du logo.
- Texte : **Figtree** 300 à 700.
- Pas d'écriture manuscrite.

## Signature

**L'arche en néon** : arche marocaine (haut arrondi) cernée d'un trait rouge lumineux et d'un trait vert intérieur, comme sur la façade. Elle encadre la photo de la façade dans l'ouverture et les photos des plats. Les arches ne servent qu'à cadrer des photos.

Ornement secondaire : la rosace du restaurant, en filigrane, jamais plus d'une par écran.

## Mise en page

- En-tête sombre avec le logo en bandeau safran.
- Ouverture en deux colonnes : texte à gauche, façade de nuit dans l'arche en néon à droite.
- Plats en vitrine : photos dans des arches, nom et prix dessous.
- Un seul grand aplat safran par page (traiteur).
- La porte en zellige en bandeau photo au-dessus du pied de page.

## Règles

- Pas de tirets décoratifs, pas de points médians entre les mots, pas de sur-titres en capitales.
- Photos du restaurant en priorité ; Unsplash seulement là où il n'en existe pas.
- Boutons : safran plein (texte nuit) pour l'action principale, contour crème pour la secondaire. Hauteur minimale 48 px, rayon 999 px.
- Rayons : 14 px pour les cartes, arches en `border-radius: 50% 50% … / 38% 38% …`.
- La lueur des néons ne bouge pas si le visiteur demande moins d'animations.
- Google Maps chargé uniquement après consentement. Polices hébergées sur le site.
