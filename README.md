# GPS Tracker App

Application React de suivi GPS en temps réel avec historique des 10 dernières positions.

## Fonctionnalités

- 📍 Affichage des coordonnées GPS actuelles (latitude/longitude)
- ⏱️ Actualisation automatique toutes les 15 secondes
- 📊 Tableau des 10 dernières positions GPS
- 🎨 Interface moderne avec Tailwind CSS

## Installation

```bash
npm install
```

## Lancer l'application

```bash
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## Configuration Tailwind CSS

Pour utiliser Tailwind CSS, installez les dépendances nécessaires :

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Permissions GPS

L'application nécessite l'autorisation d'accès à la géolocalisation de votre navigateur.

## Scripts disponibles

- `npm start` - Lance l'application en mode développement
- `npm test` - Lance les tests
- `npm run build` - Crée une version de production
- `npm run eject` - Éjecte la configuration (irréversible)

## Technologies utilisées

- React 18
- Tailwind CSS
- Geolocation API
