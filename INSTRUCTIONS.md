# 📍 GPS Tracker App - Instructions d'installation

## Structure du projet créé

Votre projet React a été créé avec succès avec la structure suivante :

```
gps-tracker-app/
├── .gitignore
├── README.md
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
└── src/
    ├── App.js           (Composant principal avec le GPS Tracker)
    ├── App.test.js
    ├── index.css        (Avec Tailwind CSS)
    ├── index.js
    ├── reportWebVitals.js
    └── setupTests.js
```

## 🚀 Installation

1. **Extraire le dossier** `gps-tracker-app` sur votre ordinateur

2. **Ouvrir un terminal** dans le dossier du projet

3. **Installer les dépendances** :
   ```bash
   npm install
   ```

## ▶️ Lancer l'application

Une fois les dépendances installées :

```bash
npm start
```

L'application s'ouvrira automatiquement dans votre navigateur sur `http://localhost:3000`

## 🔐 Autoriser la géolocalisation

Au premier lancement, votre navigateur vous demandera l'autorisation d'accéder à votre position GPS.

**Sur Chrome/Edge :**
1. Cliquez sur "Autoriser" dans la popup
2. Ou cliquez sur le cadenas 🔒 dans la barre d'adresse
3. Autorisez la "Position/Localisation"
4. Rafraîchissez la page (F5)

## ✨ Fonctionnalités

- ✅ Affichage en temps réel de votre position GPS
- ✅ **Carte OpenStreetMap interactive** montrant votre localisation
- ✅ Actualisation automatique toutes les 15 secondes
- ✅ Historique des 10 dernières positions
- ✅ Interface moderne avec Tailwind CSS
- ✅ Responsive (fonctionne sur mobile et desktop)

## 📦 Autres commandes disponibles

```bash
npm test          # Lancer les tests
npm run build     # Créer une version de production
```

## 🛠️ Technologies utilisées

- React 18.2.0
- Tailwind CSS 3.3.2
- Leaflet 1.9.4 (cartes OpenStreetMap)
- React-Leaflet 4.2.1
- Geolocation API (HTML5)
- Create React App

## 📱 Tester sur mobile

Pour tester sur votre téléphone :

1. Assurez-vous que votre ordinateur et téléphone sont sur le même réseau WiFi
2. Trouvez l'adresse IP locale de votre ordinateur
3. Lancez l'app avec : `npm start`
4. Sur votre téléphone, naviguez vers : `http://[VOTRE_IP]:3000`

## ⚠️ Troubleshooting

**Erreur "Geolocation has been disabled"** :
- Vérifiez que la géolocalisation est activée dans les paramètres de votre navigateur
- Pour Chrome : chrome://settings/content/location
- Autorisez `localhost` dans la liste des sites autorisés

**L'application ne démarre pas** :
- Vérifiez que Node.js est installé : `node --version`
- Supprimez `node_modules` et relancez `npm install`
- Vérifiez qu'aucun autre processus n'utilise le port 3000

Bon développement ! 🎉
