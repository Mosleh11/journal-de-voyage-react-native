import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';

// Importation des outils natifs du téléphone
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';

// Importation de notre service local pour sauvegarder la photo
import { photoService } from '../services/photoService';

export default function CameraScreen({ navigation }) {
  // 1. GESTION DES PERMISSIONS
  // Le hook d'Expo pour la caméra
  const [permission, requestPermission] = useCameraPermissions();
  // Un état simple pour savoir si on a le droit d'utiliser le GPS
  const [locationPermission, setLocationPermission] = useState(null);

  // 2. RÉFÉRENCE À LA CAMÉRA
  // useRef nous permet de donner des ordres directs au composant caméra (ex: "prends la photo")
  const cameraRef = useRef(null);

  // 3. DEMANDE DU GPS AU DÉMARRAGE
  // useEffect s'exécute une seule fois quand on arrive sur cet écran
  useEffect(() => {
    (async () => {
      // On demande l'autorisation d'accéder à la position pendant l'utilisation de l'appli
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');
    })();
  }, []);

  // 4. VÉRIFICATION DES PERMISSIONS CAMÉRA
  // L'écran reste vide le temps que le système réponde
  if (!permission) {
    return <View style={styles.container} />;
  }

  // Si l'utilisateur a refusé, on lui explique pourquoi on en a besoin et on met un bouton
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>L'application a besoin de la caméra pour votre journal.</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Autoriser la caméra</Text>
        </Pressable>
      </View>
    );
  }

  // 5. FONCTION PRINCIPALE : CAPTURE ET SAUVEGARDE
  const takePicture = async () => {
    // On s'assure que la caméra est bien chargée et prête
    if (cameraRef.current) {
      try {
        // A. On prend la photo physiquement
        const photo = await cameraRef.current.takePictureAsync();
        
        // B. On cherche la position GPS (si l'utilisateur a dit oui au GPS)
        let currentLocation = null;
        if (locationPermission) {
          currentLocation = await Location.getCurrentPositionAsync({});
        }

        // C. On prépare le "paquet" de données à sauvegarder
        const newPhotoData = {
          id: Date.now().toString(), // Un identifiant unique basé sur l'heure
          uri: photo.uri, // Le chemin de l'image sur le téléphone
          date: new Date().toISOString().split('T')[0], // La date lisible
          // On enregistre les coordonnées, ou null si le GPS n'a pas marché
          latitude: currentLocation ? currentLocation.coords.latitude : null,
          longitude: currentLocation ? currentLocation.coords.longitude : null,
        };

        // D. On sauvegarde définitivement via notre service
        await photoService.savePhoto(newPhotoData);
        
        // E. On prévient l'utilisateur et on le renvoie vers la galerie
        Alert.alert("Succès", "Photo et position enregistrées dans votre journal !");
        navigation.navigate('Photos');

      } catch (error) {
        console.error(error);
        Alert.alert("Erreur", "Un problème est survenu lors de la capture.");
      }
    }
  };

  // 6. L'AFFICHAGE DE L'ÉCRAN
  return (
    <View style={styles.container}>
      {/* C'est ici qu'on affiche le flux vidéo de la caméra. On y attache notre référence. */}
      <CameraView style={styles.camera} ref={cameraRef}>
        
        {/* Un conteneur transparent pour placer le bouton tout en bas */}
        <View style={styles.buttonContainer}>
          <Pressable style={styles.captureButton} onPress={takePicture}>
            <View style={styles.captureInner} />
          </Pressable>
        </View>
        
      </CameraView>
    </View>
  );
}

// 7. LE DESIGN DE LA PAGE
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#0284c7',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent', // Important pour voir à travers les boutons
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: 40,
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  }
});