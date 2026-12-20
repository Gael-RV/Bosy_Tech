# Bôsy_Tech

## Présentation du projet

**Bôsy_Tech** est une application web de gestion et de suivi des performances scolaires des étudiants.

Elle permet de centraliser les informations académiques, de gérer les notes et de suivre l'évolution des résultats des étudiants grâce à un système de prédiction des performances.

## Fonctionnalités principales

- Gestion des étudiants, des enseignants et des classes.
- Gestion des matières et des semestres.
- Ajout, modification, consultation et suppression des notes.
- Suivi des performances scolaires.
- Calcul et prédiction de l'évolution des moyennes des étudiants.

## Technologies utilisées

| Partie | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Base de données | MySQL |
| Communication | API REST (HTTP / JSON) |

## Architecture du projet

Le projet est organisé en deux parties principales :

```text
Bosy_Tech/
│
├── back/
│   ├── config/          # Connexion à MySQL
│   ├── routes/          # Routes de l'API
│   ├── utils/           # Calculs et prédictions
│   ├── index.js         # Point d'entrée du serveur
│   └── package.json
│
└── front/
    ├── public/          # Ressources statiques
    ├── src/              # Code de l'application React
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Fonctionnement général

L'application suit une architecture frontend/backend :

1. L'utilisateur interagit avec l'interface React.
2. React envoie des requêtes HTTP à l'API Express.
3. Express traite les requêtes et communique avec MySQL.
4. La base de données retourne les informations demandées.
5. Le backend renvoie une réponse JSON au frontend.
6. React actualise l'affichage avec les données reçues.

## Installation et lancement

**1. Cloner le projet**

```bash
git clone <URL_DU_DEPOT>
cd Bosy_Tech
```

**2. Installer et démarrer le backend**

```bash
cd back
npm install
npm run dev
```

Le serveur backend fonctionne sur le port `5000`.

**3. Installer et démarrer le frontend**

Dans un autre terminal :

```bash
cd front
npm install
npm run dev
```

**4. Configurer la base de données**

- Installer et démarrer MySQL.
- Créer la base de données du projet.
- Configurer les informations de connexion dans `back/config/db.js`.
- Préparer les tables nécessaires avant de lancer l'application.


**Bôsy_Tech — Application web de gestion et de suivi des performances scolaires.**