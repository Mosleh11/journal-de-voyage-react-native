import React from 'react';

// Import des moteurs de navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// IMPORTATION DES ÉCRANS 
import CameraScreen from './screens/CameraScreen.jsx';
import MapScreen from './screens/MapScreen.jsx';
import CalendarScreen from './screens/CalendarScreen.jsx';
import PhotosListScreen from './screens/PhotosListScreen.jsx';
import PhotoDetailScreen from './screens/PhotoDetailScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// LE STACK POUR LES PHOTOS
function PhotoStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="PhotosList" 
        component={PhotosListScreen} 
        options={{ title: 'Ma Galerie' }} 
      />
      <Stack.Screen 
        name="PhotoDetail" 
        component={PhotoDetailScreen} 
        options={{ title: 'Détail de la photo' }} 
      />
    </Stack.Navigator>
  );
}

// LE MOTEUR PRINCIPAL (C'est le "export default" ici qui est indispensable)
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Caméra" component={CameraScreen} />
        <Tab.Screen name="Carte" component={MapScreen} />
        <Tab.Screen name="Calendrier" component={CalendarScreen} />
        <Tab.Screen name="Photos" component={PhotoStack} />
        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}