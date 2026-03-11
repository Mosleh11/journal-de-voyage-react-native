import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { photoService } from '../services/photoService';

export default function ProfileScreen() {
  // On prépare un objet d'état pour stocker nos trois statistiques
  const [stats, setStats] = useState({
    totalPhotos: 0,
    totalPlaces: 0,
    mostActiveDay: 'Aucun'
  });

  // On recalcule les statistiques à chaque fois qu'on ouvre l'onglet Profil
  useFocusEffect(
    useCallback(() => {
      const calculateStats = async () => {
        // On récupère toutes les données brutes
        const data = await photoService.getPhotos();

        if (data.length === 0) {
          return; // Si aucune photo, on garde les stats à zéro
        }

        // 1. Calcul du nombre total de photos
        const totalPhotos = data.length;

        // 2. Calcul du nombre de lieux visités
        // On utilise un "Set" Javascript. C'est comme un tableau, mais qui refuse les doublons.
        const uniqueLocations = new Set();
        data.forEach(photo => {
          if (photo.latitude && photo.longitude) {
            // On fusionne la latitude et la longitude pour créer un identifiant de lieu unique
            uniqueLocations.add(`${photo.latitude}-${photo.longitude}`);
          }
        });
        const totalPlaces = uniqueLocations.size;

        // 3. Calcul du jour le plus actif
        // On crée un dictionnaire pour compter combien de photos ont été prises chaque jour
        const dayCounts = {};
        let maxCount = 0;
        let activeDay = 'Aucun';

        data.forEach(photo => {
          if (photo.date) {
            // Si le jour existe déjà dans notre dictionnaire, on ajoute 1, sinon on commence à 1
            dayCounts[photo.date] = (dayCounts[photo.date] || 0) + 1;
            
            // On vérifie si ce jour bat le record actuel
            if (dayCounts[photo.date] > maxCount) {
              maxCount = dayCounts[photo.date];
              activeDay = photo.date;
            }
          }
        });

        // On met à jour l'état visuel avec nos calculs terminés
        setStats({
          totalPhotos,
          totalPlaces,
          mostActiveDay: activeDay
        });
      };

      calculateStats();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* En-tête du profil avec des informations fictives pour l'utilisateur */}
      <View style={styles.header}>
        <View style={styles.avatarPlaceholder} />
        <Text style={styles.userName}>Explorateur</Text>
        <Text style={styles.userBio}>Membre depuis 2026</Text>
      </View>

      <Text style={styles.sectionTitle}>Mes Statistiques de Voyage</Text>

      {/* Grille d'affichage des statistiques */}
      <View style={styles.statsContainer}>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalPhotos}</Text>
          <Text style={styles.statLabel}>Photos prises</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalPlaces}</Text>
          <Text style={styles.statLabel}>Lieux visités</Text>
        </View>

        <View style={styles.statCardLarge}>
          <Text style={styles.statValue}>{stats.mostActiveDay}</Text>
          <Text style={styles.statLabel}>Jour le plus actif</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#0284c7',
    marginBottom: 10,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  userBio: {
    fontSize: 14,
    color: '#64748B',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
    marginLeft: 20,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  statCardLarge: {
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0284c7',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
  }
});