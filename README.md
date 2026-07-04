# recettes-web

Front-end React/Vite/TypeScript du **carnet de recettes**, consommant l'API
[`recettes-api`](../recettes-api). Repo de test servant à valider l'ajout de
dépôts GitHub dans la création de workspace de Forge.

## Stack

- React 18 + TypeScript
- Vite 5 (dev server + build)

## Démarrage

Lancer d'abord le back-end `recettes-api` (port 4000), puis :

```bash
npm install
npm run dev      # front sur http://localhost:5180
```

Le dev server proxifie `/api` vers `http://localhost:4000` (voir
`vite.config.ts`). Pour cibler une autre API : `VITE_API_TARGET=... npm run dev`.

## Fonctionnalités

- Liste des recettes (grille responsive)
- Recherche instantanée (debounce, filtre côté API)
- Ajout d'une recette (formulaire)
- Suppression

## Build

```bash
npm run build    # tsc -b && vite build → dist/
npm run preview
```
