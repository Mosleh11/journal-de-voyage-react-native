import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
// On importe le composant de carte et les marqueurs
import MapView, { Marker, Callout } from 'react-native-maps';
import { useFocusEffect } from '@react-navigation/native';
import { photoService } from '../services/photoService';

export default function MapScreen({ navigation }) {
  const [photos, setPhotos] = useState([]);

  // On rafraîchit les données à chaque fois qu'on arrive sur l'onglet Carte
  useFocusEffect(
    useCallback(() => {
      const loadMarkers = async () => {
        const data = await photoService.getPhotos();
        // On ne garde que les photos qui ont des coordonnées GPS valides
        const photosWithLocation = data.filter(p => p.latitude && p.longitude);
        setPhotos(photosWithLocation);
      };
      loadMarkers();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* MapView est le composant principal qui affiche le fond de carte */}
      <MapView
        style={styles.map}
        // On définit la zone de départ (ici centrée par défaut sur la France)
        initialRegion={{
  latitude: 34.0561,
  longitude: -5.0351,
  latitudeDelta: 5,
  longitudeDelta: 5,
}}
      >
        {/* On parcourt notre liste de photos pour créer un marqueur pour chacune */}
        {photos.map((photo) => (
          <Marker
            key={photo.id}
            coordinate={{
              latitude: photo.latitude,
              longitude: photo.longitude,
            }}
            pinColor="#0284c7" // Couleur personnalisée pour nos pins
          >
            {/* Le Callout est la petite bulle qui s'ouvre quand on clique sur le marqueur */}
            <Callout onPress={() => navigation.navigate('PhotoDetail', { photo })}>
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>Photo du {photo.date}</Text>
                <Text style={styles.calloutLink}>Voir les détails</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  callout: {
    padding: 10,
    minWidth: 150,
  },
  calloutTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 5,
  },
  calloutLink: {
    color: '#0284c7',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});