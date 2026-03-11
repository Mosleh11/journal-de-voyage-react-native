import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';

// On importe useFocusEffect pour rafraîchir la page à chaque visite
import { useFocusEffect } from '@react-navigation/native';

// On importe notre service qui gère la base de données locale
import { photoService } from '../services/photoService';

export default function PhotosListScreen({ navigation }) {
  // On crée un "tiroir" vide pour stocker nos photos
  const [photos, setPhotos] = useState([]);

  // 1. CHARGEMENT DES DONNÉES
  // useFocusEffect se déclenche à chaque fois qu'on affiche cet onglet.
  // C'est super important car si on prend une photo dans l'onglet Caméra,
  // il faut que la liste se mette à jour toute seule quand on revient ici.
  useFocusEffect(
    useCallback(() => {
      // On crée une fonction asynchrone pour lire le disque dur du téléphone
      const loadPhotos = async () => {
        const data = await photoService.getPhotos();
        // On met les données récupérées dans notre "tiroir" (le state)
        setPhotos(data);
      };
      
      // On lance la fonction
      loadPhotos();
    }, [])
  );

  // 2. DESSIN D'UNE CARTE
  // La fonction qui dessine une seule carte photo
  const renderPhotoItem = ({ item }) => (
    // On rend la carte cliquable pour aller vers les détails
    <Pressable 
      style={styles.card}
      onPress={() => navigation.navigate('PhotoDetail', { photo: item })}
    >
      <Image source={{ uri: item.uri }} style={styles.image} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>Photo du {item.date}</Text>
        
        {/* On affiche les coordonnées si elles existent, sinon on met un texte par défaut */}
        <Text style={styles.cardSub}>
          {item.latitude ? `GPS: ${item.latitude.toFixed(4)}, ${item.longitude.toFixed(4)}` : 'Position inconnue'}
        </Text>
      </View>
    </Pressable>
  );

  // 3. MESSAGE SI LA LISTE EST VIDE
  // Ce qu'on affiche s'il n'y a aucune photo dans le journal
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Votre journal est vide.</Text>
      <Text style={styles.emptySubText}>Allez dans l'onglet Caméra pour prendre votre première photo !</Text>
    </View>
  );

  // 4. L'AFFICHAGE DE L'ÉCRAN
  return (
    <View style={styles.container}>
      {/* FlatList est très performant car il ne charge que ce qu'on voit à l'écran */}
      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        renderItem={renderPhotoItem}
        contentContainerStyle={styles.listContainer}
        // ListEmptyComponent permet d'afficher notre message quand le tableau est vide
        ListEmptyComponent={renderEmptyList}
      />
    </View>
  );
}

// 5. LE DESIGN DE LA PAGE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  listContainer: {
    padding: 15,
    // flexGrow: 1 permet de centrer le message vide si la liste n'a pas d'éléments
    flexGrow: 1, 
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
  },
  emptySubText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#E2E8F0', // Couleur de fond gris clair le temps que l'image charge
  },
  cardInfo: {
    padding: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  cardSub: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
  }
});