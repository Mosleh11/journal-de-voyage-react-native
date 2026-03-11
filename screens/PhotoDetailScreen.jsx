import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert } from 'react-native';

// On importe notre service pour pouvoir utiliser la fonction de suppression
import { photoService } from '../services/photoService';

export default function PhotoDetailScreen({ route, navigation }) {
  const { photo } = route.params;

  // La vraie fonction de suppression connectée à la base de données
  const handleDelete = () => {
    Alert.alert(
      "Supprimer",
      "Voulez-vous vraiment supprimer cette photo de votre journal ?",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Supprimer", 
          style: "destructive", 
          onPress: async () => {
            // 1. On supprime la photo du stockage local
            await photoService.deletePhoto(photo.id);
            // 2. On retourne à la galerie (la FlatList se mettra à jour toute seule grâce au useFocusEffect)
            navigation.goBack();
          } 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: photo.uri }} style={styles.fullImage} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title}>Photo du {photo.date}</Text>
        <Text style={styles.subtitle}>
          Lieu : {photo.latitude ? `${photo.latitude.toFixed(4)}, ${photo.longitude.toFixed(4)}` : 'Inconnu'}
        </Text>
      </View>

      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>Supprimer cette photo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  fullImage: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20, 
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 5,
  },
  deleteButton: {
    margin: 20,
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});