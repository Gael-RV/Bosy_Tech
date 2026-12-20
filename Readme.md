# 🩺 PrédiCare IA

**Outil intelligent d'analyse de documents médicaux et d'estimation statistique du statut diabétique.**

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-Frontend-DD0031?logo=angular&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-Machine%20Learning-F7931E?logo=scikitlearn&logoColor=white)

---

## 📌 Présentation du projet

**PrédiCare IA** est une application web qui permet d'obtenir une estimation statistique du statut diabétique d'une personne à partir de plusieurs informations médicales et démographiques.

L'application propose deux moyens de renseigner les informations :

- La saisie manuelle des données dans un formulaire.
- L'importation d'un document médical au format PDF ou image, suivie d'une extraction automatique des informations disponibles.

Les informations extraites peuvent être complétées ou corrigées avant leur validation et leur analyse par un modèle de Machine Learning.

Le projet combine ainsi le développement web, le traitement documentaire, la gestion des données et l'apprentissage automatique.

### 🎯 Objectifs

- Développer une application web complète autour d'un cas d'utilisation lié au diabète.
- Exploiter un dataset médical structuré pour entraîner un modèle de classification.
- Mettre en place une API REST avec FastAPI.
- Extraire automatiquement des informations depuis des documents médicaux.
- Stocker et gérer les données dans PostgreSQL.
- Présenter les résultats d'analyse dans une interface Angular.

---

## ⚙️ Fonctionnalités principales

### 1. Saisie des informations

L'utilisateur peut renseigner les informations nécessaires à l'analyse :

- Sexe
- Âge
- Hypertension
- Antécédents de maladie cardiaque
- Historique tabagique
- Indice de masse corporelle (IMC)
- Taux d'HbA1c
- Glycémie

### 2. Importation et extraction documentaire

L'application accepte les documents médicaux aux formats :

- PDF
- JPG / JPEG
- PNG

Le backend utilise des outils de traitement documentaire pour extraire les informations disponibles.

**Technologies utilisées :**

- **PyMuPDF** : traitement et extraction du texte des fichiers PDF.
- **Tesseract OCR** : reconnaissance optique de caractères pour les images et les documents numérisés.

Les informations non détectées peuvent être renseignées manuellement par l'utilisateur.

### 3. Complétion et validation des données

Après l'extraction, l'utilisateur peut vérifier et compléter les informations.

Les données sont ensuite enregistrées et validées avant de pouvoir être analysées.

### 4. Estimation par Machine Learning

Une fois les données validées, elles sont transmises au modèle de classification entraîné.

Le système retourne :

- La classe prédite.
- La probabilité associée à la classe 0.
- La probabilité associée à la classe 1.

### 5. Gestion des données et des analyses

L'application permet notamment :

- L'enregistrement des données.
- La consultation des données.
- La modification des informations, avec conservation des versions précédentes.
- La validation des données.
- La réalisation d'une analyse.
- La consultation de l'historique des analyses.

---

## 🧠 Machine Learning

### Type de problème

Le projet utilise un problème de **classification binaire supervisée**.

La variable cible est `diabetes` :

| Valeur | Signification |
|:---:|---|
| 0 | Absence de diabète selon l'étiquette du dataset |
| 1 | Présence de diabète selon l'étiquette du dataset |

Le modèle ne comporte pas de troisième classe « prédiabète ».

### Algorithme utilisé

**Régression logistique (Logistic Regression)**

La régression logistique est un algorithme d'apprentissage supervisé adapté aux problèmes de classification binaire.

Elle estime la probabilité qu'une observation appartienne à chacune des deux classes.

### Prétraitement des données

Le pipeline de Machine Learning utilise :

- `ColumnTransformer` pour organiser le prétraitement des variables.
- `OneHotEncoder` pour encoder les variables catégorielles.
- `StandardScaler` pour standardiser les variables numériques.
- `LogisticRegression` pour effectuer la classification.

Le jeu de données est séparé en ensembles d'entraînement et de test avec une stratification des classes.

### Évaluation du modèle

Résultats obtenus lors de l'évaluation du modèle :

| Indicateur | Résultat |
|---|---:|
| Accuracy | 96 % |
| Precision - classe 0 | 96 % |
| Recall - classe 0 | 97 % |
| F1-score - classe 0 | 96 % |
| Precision - classe 1 | 96 % |
| Recall - classe 1 | 95 % |
| F1-score - classe 1 | 95 % |

**Matrice de confusion :**

| | Prédit : 0 | Prédit : 1 |
|---|---:|---:|
| Réel : 0 | 17 699 | 601 |
| Réel : 1 | 817 | 14 883 |

Ces résultats correspondent à l'évaluation effectuée sur le dataset traité du projet. Ils ne constituent pas une validation clinique indépendante.

### Sauvegarde du modèle

Le modèle entraîné est sauvegardé au format `.joblib` :

```text
machine-learning/
└── models/
    └── diabetes_model.joblib
```

Le backend charge ce modèle pour effectuer les estimations.

---

## 📊 Dataset

### Dataset original

Le projet utilise comme base le **Diabetes Prediction Dataset**, initialement composé de 100 000 observations et de 9 colonnes.

**Source Hugging Face :**

https://huggingface.co/datasets/m2s6a8/diabetes_prediction_dataset

**Source originale référencée sur Kaggle :**

https://www.kaggle.com/datasets/iammustafatz/diabetes-prediction-dataset

Le dataset contient des informations médicales et démographiques associées à une étiquette binaire indiquant le statut diabétique.

### Description des variables

| Variable | Description | Type |
|---|---|---|
| `gender` | Sexe | Catégorielle |
| `age` | Âge | Numérique |
| `hypertension` | Présence d'hypertension | Binaire |
| `heart_disease` | Antécédent de maladie cardiaque | Binaire |
| `smoking_history` | Historique tabagique | Catégorielle |
| `bmi` | Indice de masse corporelle | Numérique |
| `HbA1c_level` | Taux d'hémoglobine glyquée | Numérique |
| `blood_glucose_level` | Taux de glucose sanguin | Numérique |
| `diabetes` | Variable cible | Binaire |

### Dataset utilisé pour l'entraînement

Le projet distingue deux versions :

| Version | Nombre d'observations | Description |
|---|---:|---|
| Dataset brut | 100 000 | Données provenant de la source initiale |
| Dataset traité | 170 000 | Données après ajout de 70 000 observations synthétiques positives |

Le fichier traité est utilisé pour l'entraînement du modèle.

**Organisation des données :**

```text
machine-learning/
└── data/
    ├── raw/
    │   └── diabetes.csv
    └── processed/
        └── diabetes.csv
```

Les observations synthétiques ne doivent pas être considérées comme de véritables dossiers médicaux.

**Note sur la licence :**

La page Hugging Face de la source utilisée ne présente pas de licence clairement déclarée. Il convient de vérifier les conditions de redistribution auprès de la source originale avant de republier le fichier CSV.

---

## 🏗️ Architecture du projet

PrédiCare IA repose sur une architecture composée de trois parties principales :

```text
                    UTILISATEUR
                         |
                         v
                 FRONTEND ANGULAR
                         |
                    Requêtes HTTP
                         |
                         v
                    API FASTAPI
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
      EXTRACTION       DONNÉES       ANALYSE ML
      DOCUMENTS        PATIENT       LOGISTIC
          |              |          REGRESSION
          |              |              |
          |              v              |
          |          POSTGRESQL         |
          |              |              |
          +--------------+--------------+
                         |
                         v
                    RÉSULTAT JSON
                         |
                         v
                  AFFICHAGE ANGULAR
```

### Technologies utilisées

| Partie | Technologies |
|---|---|
| Frontend | Angular, TypeScript, HTML, CSS |
| Backend | Python, FastAPI |
| Base de données | PostgreSQL |
| ORM | SQLAlchemy |
| Machine Learning | Scikit-learn |
| Traitement documentaire | PyMuPDF |
| OCR | Tesseract |
| Sérialisation du modèle | Joblib |

---

## 📁 Organisation du projet

```text
PrediCare-IA/
│
├── frontend/
│   └── predicare-frontend/
│       ├── src/
│       │   └── app/
│       │       ├── pages/
│       │       └── services/
│       │
│       ├── angular.json
│       └── package.json
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── .env
│   └── requirements.txt
│
├── machine-learning/
│   ├── data/
│   │   ├── raw/
│   │   └── processed/
│   │
│   ├── notebooks/
│   │   └── 01_exploration_dataset.ipynb
│   │
│   ├── models/
│   │   └── diabetes_model.joblib
│   │
│   └── src/
│       ├── train.py
│       └── predict.py
│
└── README.md
```

---

## 🔌 API REST

Le backend expose plusieurs endpoints pour gérer le processus d'analyse.

**Préfixe principal :**

`http://127.0.0.1:8000/api`

### Endpoints disponibles

| Méthode | Endpoint | Fonction |
|---|---|---|
| POST | `/predict` | Prédiction directe pour tester le modèle |
| POST | `/documents/extraire` | Extraction des informations d'un document |
| POST | `/donnees` | Enregistrement des données |
| GET | `/donnees/{donnees_id}` | Consultation des données |
| PUT | `/donnees/{donnees_id}` | Modification des données |
| POST | `/donnees/{donnees_id}/valider` | Validation des données |
| POST | `/analyses/{donnees_id}` | Réalisation d'une analyse |
| GET | `/analyses/historique/{donnees_id}` | Consultation de l'historique |

**Documentation interactive :**

http://127.0.0.1:8000/docs

### Processus d'analyse

Le parcours principal de traitement est le suivant :

1. L'utilisateur saisit ses informations ou importe un document.
2. Le backend extrait les informations disponibles.
3. Les données manquantes sont complétées manuellement.
4. Les informations sont enregistrées dans PostgreSQL.
5. Les données sont validées.
6. Le modèle de Machine Learning effectue l'estimation.
7. Le résultat est retourné au frontend pour affichage.

---

## 🚀 Installation et lancement

### Prérequis

Avant de commencer, les outils suivants doivent être installés :

- Python 3.x
- Node.js et npm
- Angular CLI
- PostgreSQL
- Tesseract OCR
- Git

### 1. Cloner le projet

```bash
git clone https://github.com/Gael-RV/Pr-diCare-IA.git
cd Pr-diCare-IA
```

### 2. Installer le backend

Accéder au dossier backend :

```bash
cd backend
```

Créer un environnement virtuel :

```bash
python -m venv .venv
```

Sous Windows PowerShell, activer l'environnement :

```powershell
.venv\Scripts\Activate.ps1
```

Installer les dépendances :

```bash
pip install -r requirements.txt
```

Configurer le fichier `.env` avec les informations de connexion PostgreSQL et les paramètres nécessaires au backend.

Créer la base de données PostgreSQL :

```sql
CREATE DATABASE predicare_db;
```

Vérifier également que Tesseract OCR est installé et que son chemin est correctement configuré dans le backend.

Lancer l'API :

```bash
uvicorn app.main:app --reload
```

Le backend sera accessible à l'adresse :

http://127.0.0.1:8000

La documentation interactive sera disponible sur :

http://127.0.0.1:8000/docs

### 3. Installer le frontend

Ouvrir un nouveau terminal et accéder au dossier frontend :

```bash
cd frontend/predicare-frontend
```

Installer les dépendances :

```bash
npm install
```

Lancer Angular :

```bash
ng serve -o
```

Le frontend sera accessible à l'adresse :

http://localhost:4200

### 4. Machine Learning

Le dossier `machine-learning` contient :

- Les notebooks d'exploration.
- Les scripts d'entraînement.
- Les scripts de prédiction.
- Les datasets utilisés.
- Le modèle sauvegardé.

Pour réentraîner le modèle :

```bash
cd machine-learning
python src/train.py
```

Le fichier du modèle doit être présent à l'emplacement attendu par le backend.

---

## 🔐 Sécurité et limites

PrédiCare IA est un projet académique et expérimental.

- L'application ne nécessite pas de création de compte utilisateur.
- Les résultats sont des estimations statistiques produites par un modèle de Machine Learning.
- Le système ne remplace pas un professionnel de santé.
- Une prédiction positive ou négative ne constitue pas un diagnostic médical.
- Le modèle a été entraîné sur un dataset public et enrichi avec des données synthétiques.
- Les performances mesurées sur ce dataset ne garantissent pas les mêmes résultats sur des populations réelles.
