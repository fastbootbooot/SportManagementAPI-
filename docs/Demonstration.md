# Guide de Démonstration — Sport Management API

Ce document décrit étape par étape la présentation orale devant l'enseignant (M. Dhibi Mohamed).

---

## 1. Scénario de présentation

1. **Présenter le sujet**
   - Expliquer l'objectif : une API REST backend permettant à des utilisateurs de s'inscrire, de se connecter avec JWT, et de gérer des équipes sportives (CRUD) stockées dans MongoDB Atlas (`sport_db`).
2. **Présenter la structure MVC**
   - `Models/` : définition des schémas Mongoose (`user.js`, `team.js`).
   - `Controllers/` : logique métier (`userController.js`, `teamController.js`).
   - `Routes/` : définition des endpoints Express (`userRouter.js`, `teamRouter.js`).
   - `Middleware/` : vérification du token JWT (`authMiddleware.js`).
   - `db/` : connexion à MongoDB (`connect.js`).
   - `index.js` : point d'entrée du serveur Express.
3. **Expliquer les deux modèles**
   - Montrer `Models/user.js` (`name`, `email` unique en minuscules, `password` haché, `timestamps`).
   - Montrer `Models/team.js` (`name`, `sport`, `city`, champs optionnels `coach`, `foundedYear` validé, `description`, `timestamps`).
4. **Montrer la connexion MongoDB**
   - Ouvrir `db/connect.js` et `index.js`.
   - Lancer `npm run dev` et montrer les messages dans le terminal : connexion MongoDB réussie puis serveur démarré.
5. **Créer un utilisateur avec Postman**
   - Exécuter la requête `1. Inscription d'un utilisateur` (`POST /users/register`).
   - Montrer la réponse `201` sans mot de passe exposé.
6. **Se connecter et récupérer le JWT**
   - Exécuter `3. Connexion avec des identifiants corrects` (`POST /users/login`).
   - Montrer la réponse `200` et expliquer que le script Postman enregistre automatiquement le token dans `{{token}}`.
7. **Montrer qu'une route protégée refuse une requête sans token**
   - Exécuter `5. Ajouter une équipe sans token` (`POST /teams`).
   - Montrer le code `401` retourné par `authMiddleware`.
8. **Ajouter une équipe avec le token**
   - Exécuter `6. Ajouter une équipe avec un token valide` (`POST /teams` avec `Authorization: Bearer {{token}}`).
   - Montrer le statut `201` et la sauvegarde automatique de `{{teamId}}`.
9. **Afficher les équipes**
   - Exécuter `7. Afficher toutes les équipes` (`GET /teams`) et `8. Afficher une équipe par ID` (`GET /teams/{{teamId}}`).
10. **Modifier une équipe**
    - Exécuter `9. Modifier une équipe` (`PUT /teams/{{teamId}}` avec le token) et vérifier la mise à jour (`200`).
11. **Supprimer une équipe**
    - Exécuter `10. Supprimer une équipe` (`DELETE /teams/{{teamId}}` avec le token) puis `11. Rechercher une équipe supprimée` (`404`).
12. **Montrer les collections dans MongoDB Atlas**
    - Ouvrir MongoDB Atlas dans le navigateur, sélectionner la base `sport_db` et montrer les collections `users` (avec le mot de passe haché) et `teams`.

---

## 2. Définitions courtes à retenir

- **MVC (Model-View-Controller)** : Patron d'architecture qui sépare la gestion des données (*Models*), la logique de traitement (*Controllers*) et, pour une API REST, les points d'entrée (*Routes*) à la place des vues.
- **CRUD** : Acronyme des quatre opérations de base sur les données : *Create* (Créer), *Read* (Lire), *Update* (Modifier) et *Delete* (Supprimer).
- **API REST** : Interface de programmation utilisant le protocole HTTP (méthodes `GET`, `POST`, `PUT`, `DELETE`) et généralement le format JSON pour échanger des ressources entre un client et un serveur.
- **JWT (JSON Web Token)** : Jeton numérique signé contenant des informations minimales (comme l'ID utilisateur) permettant d'authentifier les requêtes vers les routes protégées sans stocker de session côté serveur.
- **bcrypt** : Bibliothèque cryptographique utilisée pour hacher les mots de passe avec un sel aléatoire (*salt*), rendant impossible la lecture du mot de passe original dans la base de données.
- **Middleware** : Fonction exécutée entre la réception d'une requête HTTP et le contrôleur final (par exemple `express.json()` pour lire le JSON ou `authMiddleware` pour vérifier le JWT).
- **dotenv** : Module Node.js qui charge les variables sensibles depuis un fichier local `.env` dans `process.env` afin de ne pas écrire les secrets directement dans le code source.
