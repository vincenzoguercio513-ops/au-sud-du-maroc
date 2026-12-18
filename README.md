# Au Sud du Maroc : site vitrine

Refonte du site du restaurant marocain **Au Sud du Maroc** (65 avenue du Général de Gaulle, 77330 Ozoir-la-Ferrière).

Site 100 % statique (HTML, CSS, JavaScript sans dépendance), hébergé sur Render (plan gratuit).

## Pages

- `index.html` : accueil (restaurant, spécialités, galerie des plats, traiteur, à emporter, réservation, plan d'accès)
- `carte.html` : la carte complète illustrée (entrées, couscous, tajines, grillades, desserts, menu enfant, boissons, apéritifs, vins), avec navigation par catégorie
- `assets/carte-au-sud-du-maroc.pdf` : la carte papier à télécharger

## Modifier un prix

Les prix sont écrits directement dans `carte.html` (chercher le nom du plat).

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Déploiement

`render.yaml` décrit un service *Static Site* Render : pas de build, publication du dossier racine.
Chaque `git push` sur `main` redéploie automatiquement.

## Crédits photos

Photos du restaurant : Au Sud du Maroc. Photos d'illustration des catégories : [Unsplash](https://unsplash.com) (licence Unsplash).

## Polices et cookies

Les polices (Anton, DM Sans et Permanent Marker, licences libres SIL Open Font License et Apache 2.0) sont hébergées dans `assets/fonts/` : aucune requête vers Google Fonts.

Le plan Google Maps n'est chargé qu'après un clic sur « J'accepte les cookies Google Maps ». Le choix est gardé dans le `localStorage` du navigateur et peut être retiré par le lien « Cookies Google Maps » en bas de page.
