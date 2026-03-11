# Journal de Voyage Interactif

## 1. Pitch & User Stories

Application mobile permettant aux utilisateurs de documenter leurs voyages. L'application permet de prendre des photos, de géolocaliser et de dater chaque prise, puis de les afficher sur une carte interactive. Elle offre également un calendrier pour retrouver visuellement les jours d'activité et filtrer les souvenirs, ainsi qu'un profil affichant les statistiques de voyage de l'utilisateur.

## 2. Stack & Pré-requis

* **Framework :** React Native avec Expo.
* **Navigation :** React Navigation (Bottom Tabs & Native Stack).
* **Composants Natifs :** `expo-camera` (capture photo), `expo-location` (coordonnées GPS).
* **Stockage :** `@react-native-async-storage/async-storage` pour le cache local hors-ligne.
* **UI & Cartographie :** `react-native-maps` (carte), `react-native-calendars` (calendrier).

## 3. Installation & Run

1. Cloner le dépôt GitHub.
2. Installer les dépendances : `npm install`.
3. Lancer le serveur de développement : `npx expo start`.
4. Scanner le QR code avec l'application Expo Go sur un smartphone physique.

## 4. Architecture

Le code est organisé pour séparer la logique des données de l'interface graphique.

* `/screens` : Contient les vues de l'application (CameraScreen, MapScreen, etc.).
* `/services` : Contient la logique d'accès aux données (photoService.js).

## 5. Modèle de données

L'entité principale est l'objet `Photo`, stocké au format JSON dans AsyncStorage.

* `id` : Identifiant unique (timestamp).
* `uri` : Chemin local de l'image.
* `date` : Date au format ISO 8601 (YYYY-MM-DD).
* `latitude / longitude` : Coordonnées géographiques.

## 6. Fonctionnalités livrées

* [x] Caméra : Capturer, prévisualiser et sauvegarder l'image.
* [x] Localisation : Récupérer et lier la position GPS à la photo.
* [x] Carte interactive : Affichage des marqueurs par photo.
* [x] Calendrier : Marquage des jours d'activité et filtrage dynamique.
* [x] Galerie & Liste : Affichage performant via FlatList.
* [x] Détail & CRUD : Visualisation et suppression des photos.
* [x] Profil & Stats : Calcul du nombre de photos, lieux et jour actif.
* [x] Offline : Stockage local persistant.

## 7. Sécurité & Confidentialité

* Gestion rigoureuse des permissions caméra et localisation au démarrage.
* Données stockées localement sur l'appareil (confidentialité totale).

## 8. Répartition des tâches

| Fonctionnalités & Tâches | Responsable | État |
| --- | --- | --- |
| Initialisation du projet et GitHub | Groupe | Terminé |
| Architecture de navigation (Tabs & Stack) | Mohammed MOSLEH | Terminé |
| Intégration de la Caméra et du GPS natifs | Chaimae IMRANI | Terminé |
| Service AsyncStorage (CRUD Data) | Mohammed MOSLEH | Terminé |
| Écran Galerie et Détails de photo | Chaimae IMRANI | Terminé |
| Carte interactive et marqueurs | Mohammed MOSLEH | Terminé |
| Calendrier interactif et filtrage | Chaimae IMRANI | Terminé |
| Calcul des statistiques du Profil | Mohammed MOSLEH | Terminé |
| Rédaction du README et des schémas | Groupe | Terminé |
| Préparation des slides de présentation | Groupe | Terminé |

Voici la section finale à ajouter à la fin de votre fichier **README.md**. J'ai organisé les captures d'écran sous forme de galerie pour que le rendu soit clair et professionnel sur GitHub.

---

## 9. Captures d'écran

| Caméra (Capture) | Carte Interactive | Calendrier & Filtres |
| :---: | :---: | :---: |
| ![Caméra](./screen%201.jpeg) | ![Carte](./screen%202.jpeg) | ![Calendrier](./screen%203.jpeg) |

| Galerie Photos | Détail & Suppression | Profil & Statistiques |
| :---: | :---: | :---: |
| ![Galerie](./screen%204.jpeg) | ![Détails](./screen%205.jpeg) | ![Profil](./screen%206.jpeg) ||
