import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
// On importe le composant de calendrier
import { Calendar } from 'react-native-calendars';
import { useFocusEffect } from '@react-navigation/native';
import { photoService } from '../services/photoService';

export default function CalendarScreen({ navigation }) {
  // Toutes les photos de la base de données
  const [allPhotos, setAllPhotos] = useState([]);
  
  // Le jour cliqué par l'utilisateur
  const [selectedDate, setSelectedDate] = useState('');
  
  // L'objet qui dit au calendrier quels jours mettre en surbrillance
  const [markedDates, setMarkedDates] = useState({});

  // 1. CHARGEMENT ET PRÉPARATION DES DONNÉES
  useFocusEffect(
    useCallback(() => {
      const loadPhotos = async () => {
        const data = await photoService.getPhotos();
        setAllPhotos(data);

        // On crée un objet vide pour stocker les jours marqués
        let marks = {};
        
        // On parcourt chaque photo
        data.forEach(photo => {
          if (photo.date) {
            // On dit au calendrier : "Ce jour-là, mets un point bleu"
            marks[photo.date] = { marked: true, dotColor: '#0284c7' };
          }
        });
        
        setMarkedDates(marks);
      };
      loadPhotos();
    }, [])
  );

  // 2. FILTRAGE DES PHOTOS
  // On ne garde que les photos dont la date correspond au jour sélectionné
  const filteredPhotos = allPhotos.filter(photo => photo.date === selectedDate);

  // 3. ACTION QUAND ON CLIQUE SUR UN JOUR
  const onDayPress = (day) => {
    setSelectedDate(day.dateString); // day.dateString est au format "YYYY-MM-DD"
  };

  // 4. DESSIN D'UNE CARTE PHOTO SOUS LE CALENDRIER
  const renderPhotoItem = ({ item }) => (
    <Pressable 
      style={styles.card}
      onPress={() => navigation.navigate('Photos', { screen: 'PhotoDetail', params: { photo: item } })}
    >
      <Image source={{ uri: item.uri }} style={styles.image} />
      <Text style={styles.cardTitle}>Voir les détails</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Le calendrier en haut de l'écran */}
      <Calendar
        onDayPress={onDayPress}
        markedDates={{
          ...markedDates,
          // On ajoute un style spécial pour le jour qu'on vient de sélectionner
          [selectedDate]: { ...markedDates[selectedDate], selected: true, selectedColor: '#0284c7' }
        }}
        theme={{
          todayTextColor: '#0284c7',
          arrowColor: '#0284c7',
        }}
      />

      {/* Titre dynamique sous le calendrier */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {selectedDate ? `Photos du ${selectedDate}` : "Sélectionnez une date"}
        </Text>
      </View>

      {/* La liste des photos filtrées */}
      <FlatList
        data={filteredPhotos}
        keyExtractor={(item) => item.id}
        renderItem={renderPhotoItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          selectedDate ? <Text style={styles.emptyText}>Aucune photo ce jour-là.</Text> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  headerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  list: {
    padding: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 4,
    marginRight: 15,
  },
  cardTitle: {
    fontSize: 16,
    color: '#0284c7',
    fontWeight: 'bold',
  }
});