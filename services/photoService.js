import AsyncStorage from '@react-native-async-storage/async-storage';

// La clé qui servira d'identifiant pour notre base de données locale
const STORAGE_KEY = '@journal_de_voyage_photos';

export const photoService = {
  // Fonction pour récupérer toutes les photos enregistrées
  getPhotos: async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      // Si on trouve des données, on les transforme de texte vers objet Javascript
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error("Erreur lors de la lecture des photos", e);
      return [];
    }
  },

  // Fonction pour ajouter une nouvelle photo à la liste existante
  savePhoto: async (newPhoto) => {
    try {
      // 1. On récupère d'abord les photos déjà présentes
      const existingPhotos = await photoService.getPhotos();
      // 2. On ajoute la nouvelle photo au début du tableau
      const updatedPhotos = [newPhoto, ...existingPhotos];
      // 3. On enregistre le tout en transformant l'objet en texte (JSON)
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPhotos));
      return updatedPhotos;
    } catch (e) {
      console.error("Erreur lors de l'enregistrement", e);
    }
  },

  // Fonction pour supprimer une photo spécifique
  deletePhoto: async (idToRemove) => {
    try {
      // 1. On récupère toutes les photos
      const existingPhotos = await photoService.getPhotos();
      
      // 2. On utilise filter() pour garder toutes les photos SAUF celle qu'on veut supprimer
      const updatedPhotos = existingPhotos.filter(photo => photo.id !== idToRemove);
      
      // 3. On sauvegarde la nouvelle liste nettoyée
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPhotos));
      return updatedPhotos;
    } catch (e) {
      console.error("Erreur lors de la suppression", e);
    }
  }
};