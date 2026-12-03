# Documentation des Modèles — Sport Management API

Base de données MongoDB Atlas : `sport_db`

Le projet utilise uniquement deux modèles Mongoose définis dans le dossier `Models/` : `User` et `Team`.

---

## 1. Modèle `User` (`Models/user.js`)

Représente un utilisateur autorisé à s'inscrire, se connecter et obtenir un token JWT.

| Attribut | Type | Obligatoire | Contraintes / Options | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `String` | Oui | `trim: true` | Nom complet de l'utilisateur |
| `email` | `String` | Oui | `unique: true`, `lowercase: true`, `trim: true` | Adresse email unique utilisée pour la connexion |
| `password` | `String` | Oui | Haché avec `bcrypt` (10 salt rounds) avant sauvegarde | Mot de passe sécurisé (jamais retourné par l'API) |
| `createdAt` | `Date` | Automatique | Généré par `timestamps: true` | Date de création du compte |
| `updatedAt` | `Date` | Automatique | Généré par `timestamps: true` | Date de dernière modification |

---

## 2. Modèle `Team` (`Models/team.js`)

Représente une équipe sportive (football, basketball, handball, volleyball, etc.).

| Attribut | Type | Obligatoire | Contraintes / Options | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `String` | Oui | `trim: true` | Nom de l'équipe sportive |
| `sport` | `String` | Oui | `trim: true` | Discipline sportive pratiquée |
| `city` | `String` | Oui | `trim: true` | Ville d'origine de l'équipe |
| `coach` | `String` | Non | `trim: true` | Nom de l'entraîneur |
| `foundedYear` | `Number` | Non | Entier positif `> 0` et `<= année actuelle` | Année de création de l'équipe |
| `description` | `String` | Non | `trim: true` | Courte présentation de l'équipe |
| `createdAt` | `Date` | Automatique | Généré par `timestamps: true` | Date de création du document |
| `updatedAt` | `Date` | Automatique | Généré par `timestamps: true` | Date de dernière modification |
