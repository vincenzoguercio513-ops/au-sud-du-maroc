# Au Sud du Maroc : design system

Le site reprend la salle du restaurant telle qu'elle est : murs en plâtre sculpté blanc, soubassements en zellige bleu turquoise et blanc, chaises en velours rouge, nappes blanches, lanternes en laiton. La façade est une maison de ville face à l'église d'Ozoir-la-Ferrière.

## Couleurs

| Nom | Valeur | Rôle |
|---|---|---|
| Plâtre | `#fbf9f4` | Fond des pages |
| Nappe | `#ffffff` | Cartes, carte des plats |
| Zellige | `#12697a` | Frise, liens, bandeaux de section |
| Zellige nuit | `#0d3640` | Texte principal, pied de page |
| Velours | `#a3172a` | Boutons d'action, prix |
| Laiton | `#b98a3e` | Filets fins uniquement (jamais du texte sur fond clair) |

## Typographie

- Titres : **Amiri** 700 (et italique 400 pour les accroches courtes).
- Texte : **Readex Pro** 300 à 600.
- Nom du restaurant : **Great Vibes**, seulement dans le logo, comme sur leur carte papier.

Échelle : 16 px de base, titres h1 clamp(2.5rem, 5.5vw, 4.25rem), h2 clamp(2rem, 3.6vw, 2.9rem), h3 1.5rem.

## Signature

Une seule : la **frise de zellige** (`.zellige-band`), étoiles à huit branches turquoise sur fond blanc, posée comme le soubassement des murs du restaurant, sous le hero et au-dessus du pied de page.

## Règles

- Pas de sur-titres en capitales, pas de tirets décoratifs, pas de points médians entre les mots.
- Photos du restaurant en priorité ; photos Unsplash seulement là où il n'en existe pas, signalées « Photo d'illustration ».
- Boutons : rouge velours pour l'action principale, contour zellige pour la secondaire. Hauteur minimale 48 px.
- Rayon : 6 px (cartes et photos), 999 px réservé aux boutons.
- Google Maps chargé uniquement après consentement. Polices hébergées sur le site.
