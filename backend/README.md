# 🎯  backend-app-genered-benyounesweb

Un outil backend-app-genered-benyounesweb pour générer rapidement une structure de projet backend Node.js avec Express, Mongoose, JWT, etc pour  mes stagiaires peux crée rapidement.

---


## 📜 Historique

Ce projet a été créé suite à une difficulté récurrente rencontrée avec mes stagiaires :  
ils se perdaient souvent dans la structure d’un projet Node.js, ne savaient pas par où commencer ni quelles dépendances utiliser pour construire un backend fonctionnel.

Afin de leur faire gagner du temps et leur fournir une base claire et prête à l’emploi, j’ai décidé de créer cet outil CLI.  
Il permet de générer automatiquement une structure complète de backend, avec toutes les dépendances utiles déjà installées, et une architecture organisée.

---

## ✅ Objectif

- Simplifier le démarrage d’un projet Node.js
- Fournir une base stable et réutilisable
- Permettre aux stagiaires (et développeurs débutants) de se concentrer sur la logique métier plutôt que la configuration

## 📦 Installation

Pas besoin d’installation globale ! Utilise simplement :

```bash
npx backend-app-genered-benyounesweb nom-du-projet



## 🔧 Personnalisation

Dans le fichier .env.exemple en .env , l’URI MongoDB utilisée est celle par défaut pour mes stagiaires :

```js
const MONGO_URI = "mongodb://localhost:27017/monProjetStagiaire";
// Changez cette URI selon votre propre environnement.
```

Vous pouvez modifier ce chemin ou le rendre configurable via une variable d’environnement.

---
# 🧰 Technologies incluses

Ce projet inclut les dépendances suivantes pour construire un backend Node.js moderne :

- **express**
- **mongoose**
- **jsonwebtoken**
- **bcryptjs**
- **dotenv**
- **cors** 

## 📖 Exemple d’utilisation

```bash
npx  api-users
cd api-users
npm start
```

---

## 🧑‍💻 Auteur

Développé par **Nizar Ben Younes – Ben Younes Web**  
🔗 [https://www.linkedin.com/in/nizar-ben-younes-803413111/](https://www.linkedin.com/in/nizar-ben-younes-803413111/)

Site Web www.benyounesweb.com
---

## 🪪 Licence

MIT