# Documentation de l'API — Sport Management API

URL de base locale par défaut : `http://localhost:3000`

---

## 1. Authentification (`/users`)

### `POST /users/register`
- **Méthode HTTP** : `POST`
- **URL** : `/users/register`
- **Description** : Crée un nouveau compte utilisateur avec un mot de passe haché par `bcrypt`.
- **Authentification JWT** : Non (route publique)
- **Body JSON** :
```json
{
  "name": "Etudiant Test",
  "email": "etudiant@example.com",
  "password": "Sport1234!"
}
```
- **Exemple de réponse (`201 Created`)** :
```json
{
  "message": "Utilisateur créé avec succès.",
  "user": {
    "id": "6650f1a2b3c4d5e6f7a8b9c0",
    "name": "Etudiant Test",
    "email": "etudiant@example.com",
    "createdAt": "2026-12-03T16:00:00.000Z"
  }
}
```
- **Codes HTTP possibles** :
  - `201` : Utilisateur créé avec succès.
  - `400` : Champs manquants, email invalide, mot de passe < 8 caractères ou > 72 octets.
  - `409` : Adresse email déjà utilisée.
  - `500` : Erreur interne du serveur.

---

### `POST /users/login`
- **Méthode HTTP** : `POST`
- **URL** : `/users/login`
- **Description** : Vérifie les identifiants de l'utilisateur et retourne un token JWT valide.
- **Authentification JWT** : Non (route publique)
- **Body JSON** :
```json
{
  "email": "etudiant@example.com",
  "password": "Sport1234!"
}
```
- **Exemple de réponse (`200 OK`)** :
```json
{
  "message": "Connexion réussie.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6650f1a2b3c4d5e6f7a8b9c0",
    "name": "Etudiant Test",
    "email": "etudiant@example.com"
  }
}
```
- **Codes HTTP possibles** :
  - `200` : Connexion réussie, token JWT généré.
  - `400` : Email ou mot de passe manquant.
  - `401` : Identifiants incorrects.
  - `500` : Erreur interne du serveur.

---

## 2. Gestion des équipes (`/teams`)

Pour les routes protégées, ajouter le header suivant :
```text
Authorization: Bearer <votre_token_jwt>
```

### `POST /teams`
- **Méthode HTTP** : `POST`
- **URL** : `/teams`
- **Description** : Crée une nouvelle équipe sportive dans MongoDB.
- **Authentification JWT** : **Oui** (`Bearer TOKEN`)
- **Body JSON** :
```json
{
  "name": "Aigles de Carthage Test",
  "sport": "Basketball",
  "city": "Sousse",
  "coach": "Entraîneur Test",
  "foundedYear": 2010,
  "description": "Équipe fictive pour les tests CRUD."
}
```
- **Exemple de réponse (`201 Created`)** :
```json
{
  "message": "Équipe créée avec succès.",
  "team": {
    "_id": "6650f2b3c4d5e6f7a8b9c0d1",
    "name": "Aigles de Carthage Test",
    "sport": "Basketball",
    "city": "Sousse",
    "coach": "Entraîneur Test",
    "foundedYear": 2010,
    "description": "Équipe fictive pour les tests CRUD.",
    "createdAt": "2026-12-03T16:05:00.000Z",
    "updatedAt": "2026-12-03T16:05:00.000Z",
    "__v": 0
  }
}
```
- **Codes HTTP possibles** :
  - `201` : Équipe créée avec succès.
  - `400` : Données manquantes ou invalides (ex. `foundedYear` invalide).
  - `401` : Token absent, invalide ou expiré.
  - `500` : Erreur interne du serveur.

---

### `GET /teams`
- **Méthode HTTP** : `GET`
- **URL** : `/teams`
- **Description** : Retourne la liste de toutes les équipes enregistrées.
- **Authentification JWT** : Non (route publique)
- **Body JSON** : Aucun
- **Exemple de réponse (`200 OK`)** :
```json
[
  {
    "_id": "6650f2b3c4d5e6f7a8b9c0d1",
    "name": "Aigles de Carthage Test",
    "sport": "Basketball",
    "city": "Sousse",
    "coach": "Entraîneur Test",
    "foundedYear": 2010,
    "description": "Équipe fictive pour les tests CRUD.",
    "createdAt": "2026-12-03T16:05:00.000Z",
    "updatedAt": "2026-12-03T16:05:00.000Z",
    "__v": 0
  }
]
```
- **Codes HTTP possibles** :
  - `200` : Liste des équipes retournée.
  - `500` : Erreur interne du serveur.

---

### `GET /teams/:id`
- **Méthode HTTP** : `GET`
- **URL** : `/teams/:id`
- **Description** : Retourne les détails d'une équipe spécifique grâce à son identifiant MongoDB.
- **Authentification JWT** : Non (route publique)
- **Body JSON** : Aucun
- **Exemple de réponse (`200 OK`)** :
```json
{
  "_id": "6650f2b3c4d5e6f7a8b9c0d1",
  "name": "Aigles de Carthage Test",
  "sport": "Basketball",
  "city": "Sousse",
  "coach": "Entraîneur Test",
  "foundedYear": 2010,
  "description": "Équipe fictive pour les tests CRUD.",
  "createdAt": "2026-12-03T16:05:00.000Z",
  "updatedAt": "2026-12-03T16:05:00.000Z",
  "__v": 0
}
```
- **Codes HTTP possibles** :
  - `200` : Équipe trouvée.
  - `400` : Format d'identifiant MongoDB invalide.
  - `404` : Aucune équipe trouvée avec cet identifiant.
  - `500` : Erreur interne du serveur.

---

### `PUT /teams/:id`
- **Méthode HTTP** : `PUT`
- **URL** : `/teams/:id`
- **Description** : Met à jour les champs autorisés d'une équipe existante.
- **Authentification JWT** : **Oui** (`Bearer TOKEN`)
- **Body JSON** (un ou plusieurs champs autorisés) :
```json
{
  "city": "Monastir",
  "coach": "Nouveau Coach Test",
  "description": "Description mise à jour."
}
```
- **Exemple de réponse (`200 OK`)** :
```json
{
  "message": "Équipe mise à jour avec succès.",
  "team": {
    "_id": "6650f2b3c4d5e6f7a8b9c0d1",
    "name": "Aigles de Carthage Test",
    "sport": "Basketball",
    "city": "Monastir",
    "coach": "Nouveau Coach Test",
    "foundedYear": 2010,
    "description": "Description mise à jour.",
    "createdAt": "2026-12-03T16:05:00.000Z",
    "updatedAt": "2026-12-03T16:10:00.000Z",
    "__v": 0
  }
}
```
- **Codes HTTP possibles** :
  - `200` : Équipe mise à jour avec succès.
  - `400` : Identifiant invalide, aucune donnée fournie ou validation échouée.
  - `401` : Token absent, invalide ou expiré.
  - `404` : Équipe introuvable.
  - `500` : Erreur interne du serveur.

---

### `DELETE /teams/:id`
- **Méthode HTTP** : `DELETE`
- **URL** : `/teams/:id`
- **Description** : Supprime une équipe existante de la base de données.
- **Authentification JWT** : **Oui** (`Bearer TOKEN`)
- **Body JSON** : Aucun
- **Exemple de réponse (`200 OK`)** :
```json
{
  "message": "Équipe supprimée avec succès."
}
```
- **Codes HTTP possibles** :
  - `200` : Équipe supprimée avec succès.
  - `400` : Identifiant MongoDB invalide.
  - `401` : Token absent, invalide ou expiré.
  - `404` : Équipe introuvable.
  - `500` : Erreur interne du serveur.
