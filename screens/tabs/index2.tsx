/*import * as React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';  // Pour les icônes
import { RouteProp } from '@react-navigation/native';

// Importer tes écrans
import Covers from '../Home/home';
import Save from '../Save/save';
import Navigate from '../Navigate/navigate';
import Profiles from '../Profile/profile';

const Tab = createBottomTabNavigator();

export default function BottomTabs2() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }: { route: RouteProp<Record<string, object | undefined>, string> }) => ({
          tabBarIcon: ({ color, size }: { color: string; size: number }) => {
            let iconName;

            // Attribution d'icônes en fonction de la route
            if (route.name === 'Home') {
              iconName = 'home-outline';
            } else if (route.name === 'Navigation') {
              iconName = 'navigate-outline';
            } else if (route.name === 'Like') {
              iconName = 'heart-outline';
            } else if (route.name === 'Profile') {
              iconName = 'person-outline';
            }

            // Retourner l'icône à afficher dans la Tab Bar
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',   // Couleur des icônes actives
          tabBarInactiveTintColor: 'gray',   // Couleur des icônes inactives
        })}
      >
        <Tab.Screen name="Home" component={Covers} />
        <Tab.Screen name="Navigation" component={Navigate} />
        <Tab.Screen name="Like" component={Save} />
        <Tab.Screen name="Profile" component={Profiles} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}*/
