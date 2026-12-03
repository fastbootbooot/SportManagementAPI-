# Sport Management API

API REST de gestion des équipes sportives réalisée avec Node.js, Express.js, MongoDB Atlas et Mongoose.

## Contexte académique

- **Établissement** : ISET — 2ème année DSI
- **Enseignant** : M. Dhibi Mohamed
- **Étudiant** : *À compléter*
- **Classe** : *À compléter*
- **Base de données** : `sport_db` (MongoDB Atlas)

## Présentation et objectifs

Ce mini-projet met en pratique les notions étudiées en travaux pratiques : création d'un serveur backend REST en architecture MVC avec CommonJS, gestion de la persistance dans MongoDB via Mongoose, sécurisation des mots de passe avec `bcrypt` et authentification par jeton JWT (`jsonwebtoken`).

Objectifs principaux :
- Permettre aux utilisateurs de s'inscrire et de se connecter en toute sécurité.
- Protéger les opérations d'écriture sur les équipes à l'aide d'un middleware JWT.
- Offrir un CRUD complet sur la ressource métier `Team`.
- Documenter et tester toutes les routes avec Postman.

## Technologies utilisées

- **JavaScript (CommonJS)** & **Node.js**
- **Express.js** (serveur HTTP et routeurs)
- **MongoDB Atlas** & **Mongoose** (base de données NoSQL et modélisation)
- **bcrypt** (hachage des mots de passe)
- **jsonwebtoken** (génération et vérification des tokens JWT)
- **dotenv** (gestion des variables d'environnement)
- **Nodemon** (redémarrage automatique en développement)
- **Postman** (tests des endpoints)

## Architecture MVC

```text
SportManagementAPI/
├── Controllers/
│   ├── teamController.js
│   └── userController.js
├── Middleware/
│   └── authMiddleware.js
├── Models/
│   ├── team.js
│   └── user.js
├── Routes/
│   ├── teamRouter.js
│   └── userRouter.js
├── db/
│   └── connect.js
├── docs/
│   ├── API.md
│   ├── Demonstration.md
│   └── Models.md
├── postman/
│   └── SportManagementAPI.postman_collection.json
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Fonctionnalités

- **Authentification** : inscription avec validation et hachage du mot de passe, connexion avec génération d'un token JWT.
- **Sécurité** : vérification du header `Authorization: Bearer <token>` pour les routes de création, modification et suppression.
- **Gestion des équipes (`Team`)** : création, consultation globale, consultation par ID, mise à jour et suppression.

## Modèles

- **`User`** (`Models/user.js`) : `name`, `email` (unique, minuscules), `password` (haché) + `timestamps`.
- **`Team`** (`Models/team.js`) : `name`, `sport`, `city`, `coach` (optionnel), `foundedYear` (optionnel, entier positif `<= année actuelle`), `description` (optionnel) + `timestamps`.

Voir le détail dans [docs/Models.md](./docs/Models.md).

## Tableau des API

| Méthode | Route | Description | Accès |
| :--- | :--- | :--- | :--- |
| `POST` | `/users/register` | Créer un nouvel utilisateur | Public |
| `POST` | `/users/login` | Connecter un utilisateur et obtenir un JWT | Public |
| `GET` | `/teams` | Récupérer toutes les équipes | Public |
| `GET` | `/teams/:id` | Récupérer une équipe par son ID | Public |
| `POST` | `/teams` | Ajouter une nouvelle équipe | Protégé (JWT) |
| `PUT` | `/teams/:id` | Modifier une équipe par son ID | Protégé (JWT) |
| `DELETE` | `/teams/:id` | Supprimer une équipe par son ID | Protégé (JWT) |

Voir la documentation complète dans [docs/API.md](./docs/API.md).

## Installation

1. Se placer dans le dossier du projet :
```bash
cd SportManagementAPI
```
2. Installer les dépendances :
```bash
npm install
```

## Configuration du fichier `.env`

1. Copier `.env.example` vers un fichier `.env` à la racine de `SportManagementAPI/` :
```env
PORT=3000
MONGODB_URI=votre_uri_mongodb_atlas_pointant_vers_sport_db
JWT_SECRET=votre_cle_secrete_jwt
JWT_EXPIRES_IN=1h
```
2. Remplacer `MONGODB_URI` par votre chaîne de connexion MongoDB Atlas (avec le nom de base `sport_db`) et choisir une chaîne aléatoire solide pour `JWT_SECRET`.
3. Ne jamais publier le fichier `.env` sur GitHub (il est ignoré via `.gitignore`).

## Démarrage du serveur

- Mode développement (avec Nodemon) :
```bash
npm run dev
```
- Mode standard :
```bash
npm start
```

## Utilisation avec Postman

1. Ouvrir Postman et importer le fichier `postman/SportManagementAPI.postman_collection.json`.
2. Vérifier que le serveur local est démarré sur `http://localhost:3000`.
3. Exécuter les requêtes dans l'ordre (de `1` à `12`).
4. La requête de connexion enregistre automatiquement le token dans la variable `{{token}}` et la création d'équipe enregistre l'identifiant dans `{{teamId}}`.

## Conclusion

Ce projet fournit une base claire, modulaire et conforme aux bonnes pratiques étudiées en TP pour développer une API REST sécurisée avec Node.js, Express et MongoDB.
