## Projet BookAuthorReact

### Prerequis

- Node.js et npm.
- MongoDB Community Server installé et démarré en local. L’API se connecte à
  `mongodb://localhost:27017/library`.

Mongoose est déjà inclus dans les dépendances de l’API et sera installé avec
`npm install`. C’est un ODM : il facilite la définition des modèles de données et
les échanges entre l’API et MongoDB. Il n’installe ni ne démarre le serveur de base
de données, qui stocke les livres et les auteurs.

### Installer et démarrer MongoDB localement

1. Téléchargez **MongoDB Community Server** depuis la
   [page officielle de téléchargement](https://www.mongodb.com/try/download/community).
   Choisissez la version correspondant à votre système d’exploitation, puis suivez
   les instructions d’installation.
2. Sous Windows, pendant l’installation, choisissez l’installation de MongoDB en
   tant que service. Une fois l’installation terminée, ouvrez l’application
   **Services** depuis le menu Démarrer, recherchez **MongoDB Server** ou
   **MongoDB**, puis vérifiez que son état est **En cours d’exécution**. Si le service
   est arrêté, faites un clic droit dessus et choisissez **Démarrer**.
3. Sur macOS ou Linux, suivez les étapes de démarrage propres à votre système dans
   la [documentation officielle de MongoDB](https://www.mongodb.com/docs/manual/administration/install-community/).
4. L’API utilise l’adresse locale `mongodb://localhost:27017/library`. Il n’est pas
   nécessaire de créer la base de données à l’avance : MongoDB la crée lors de la
   première écriture.

MongoDB Compass est facultatif ; il fournit une interface graphique pour consulter
et gérer la base de données. Si l’API n’arrive pas à se connecter, vérifiez d’abord
que le service MongoDB est démarré et qu’il utilise le port local `27017`.

### 1. Installer et lancer l’API (backend)

À la racine du projet, installez les dépendances de l’API :

```bash
npm install
```

Vérifiez que le service MongoDB local est démarré, puis lancez l’API :

```bash
npm start
```

L’API est le backend de l’application : elle reçoit les requêtes du frontend React,
lit et modifie les livres et les auteurs dans MongoDB, puis renvoie les résultats
au format JSON. Elle est accessible à l’adresse `http://localhost:3000`. Si MongoDB
n’est pas démarré, l’API affiche une erreur de connexion et les requêtes nécessitant
la base de données ne fonctionneront pas.

#### Endpoints disponibles

Toutes les routes acceptent et renvoient des données JSON. Pour les opérations sur
un élément précis, remplacez `:id` par l’identifiant MongoDB de cet élément.

| Méthode | Endpoint | Action |
|---|---|---|
| `GET` | `/authors` | Récupérer la liste des auteurs |
| `GET` | `/authors/:id` | Récupérer un auteur par son identifiant |
| `POST` | `/authors` | Créer un auteur (ex. `{"name":"Alice"}`) |
| `PUT` | `/authors/:id` | Modifier un auteur |
| `DELETE` | `/authors/:id` | Supprimer un auteur |
| `GET` | `/books` | Récupérer la liste des livres avec leurs auteurs |
| `GET` | `/books/:id` | Récupérer un livre par son identifiant |
| `POST` | `/books` | Créer un livre (ex. `{"title":"Mon livre","authors":["ID_AUTEUR"]}`) |
| `PUT` | `/books/:id` | Modifier un livre |
| `DELETE` | `/books/:id` | Supprimer un livre |

Vous pouvez essayer ces endpoints avec le fichier [api-requests.http](./api-requests.http)
dans VS Code avec l’extension REST Client, ou avec un outil comme curl ou Postman.

### 2. Lancer l’application React (frontend)

Placez-vous dans le dossier du client :

```bash
cd client
npm install
npm run dev
```

### 3. Remplir la base de données

Une fois MongoDB démarré, vous pouvez ajouter un livre et un auteur d’exemple :

```bash
node populate.js
```

Attention : ce script supprime tous les livres et auteurs déjà présents dans la
base locale `library` avant d’ajouter :

- Livre : `expressJs`
- Auteur : `SuperDupont` 

### Ce que j’ai ajouté

Côté client, l’application permet maintenant de :

- créer un auteur (un nom vide est refusé avec un message d’erreur) ;
- créer un livre et lui associer un ou plusieurs auteurs grâce à des cases à cocher ;
- voir la liste des livres avec leurs auteurs ;
- filtrer les livres par auteur : on choisit un auteur dans la liste de gauche,
  et seuls ses livres s’affichent (« Tous » pour revenir à la liste complète) ;
- voir un message pendant le chargement, quand une liste est vide ou quand une
  requête échoue.

J’ai aussi rangé la mise en page : plus de styles en ligne dans les composants,
tout est dans `client/src/styles.css`.

#### Une petite modification du backend

Le sujet demandait de ne pas toucher au backend, mais en testant
`GET /books?author=ID`, je me suis rendu compte que l’API renvoyait tous les
livres : le paramètre `author` était tout simplement ignoré. Le filtre par auteur
devait passer par l’API, donc sans correction ce n’était pas faisable.

J’ai donc modifié `getBooks` dans `controllers/bookController.js` : si `author`
est présent dans l’URL, l’API ne renvoie que les livres de cet auteur, sinon elle
renvoie tout, comme avant. Le reste du backend n’a pas changé.

### Informations utiles

- Le backend fonctionne avec Node.js et expose des routes REST pour les auteurs et
  les livres.
- Le frontend est développé avec React et communique avec l’API via HTTP.
- Pour utiliser l’application, lancez à la fois l’API et le frontend.
- Ports par défaut : API (`localhost:3000`), React (`localhost:5173`).
- Vous pouvez tester les routes de l’API avec le fichier `api-requests.http`.

---

N’hésitez pas à contribuer au projet ou à le personnaliser !
