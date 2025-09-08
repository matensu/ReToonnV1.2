import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme, TouchableRipple } from 'react-native-paper';

// Import des différents écrans
import Cover from '../Home/home';
import Profiles from '../Profile/profile';
import Save from '../Save/save';
import Navigate from '../Navigate/navigate';
import History from '../Save/History';
import Popular from '../Navigate/Popular';
import Update from '../Navigate/Update';
import Personal from '../Profile/Personal';
import About from '../Profile/About';
import Notification from '../Profile/Notification';
import Language from '../Profile/Language';
import More from '../Profile/More';
import Subscription from '../Profile/Subscription';
import Help from '../Profile/Help';
import Parameter from '../Profile/parametre';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function SaveStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Save" component={Save} />
      <Stack.Screen name="History" component={History} />
    </Stack.Navigator>
  );
}

function NavigateStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Navigate" component={Navigate} />
      <Stack.Screen name="Popular" component={Popular} />
      <Stack.Screen name="Update" component={Update} />
    </Stack.Navigator>
  );
}

function ParamStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Profiles" component={Profiles} />
      <Stack.Screen name="Parameter" component={Parameter} />
      <Stack.Screen name="About" component={About} />
      <Stack.Screen name="Personal" component={Personal} />
      <Stack.Screen name="More" component={More} />
      <Stack.Screen name="Help" component={Help} />
      <Stack.Screen name="Notification" component={Notification} />
      <Stack.Screen name="Language" component={Language} />
      <Stack.Screen name="Subscription" component={Subscription} />
    </Stack.Navigator>
  );
}

// Composant personnalisé pour la barre d'onglets
function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.tabBarContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const getIconName = (routeName) => {
          switch (routeName) {
            case 'Cover': return 'home-outline';
            case 'Follow': return 'bookmark-outline';
            case 'Navigate': return 'compass-outline';
            case 'Paramstack': return 'account-circle-outline';
            default: return 'circle-outline';
          }
        };

        const iconName = getIconName(route.name);

        return (
          <TouchableRipple
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
            rippleColor="rgba(255, 72, 149, 0.2)"
          >
            <View style={styles.tabContent}>
              <MaterialCommunityIcons
                name={iconName}
                size={26}
                color={isFocused ? '#FF4895' : 'white'}
              />
            </View>
          </TouchableRipple>
        );
      })}
    </View>
  );
}

// Wrapper pour chaque écran avec padding bottom
const ScreenWrapper = ({ children }) => (
  <View style={styles.screenContainer}>
    {children}
  </View>
);

// Modifiez vos écrans pour utiliser le wrapper
const CoverWithPadding = () => (
  <ScreenWrapper>
    <Cover />
  </ScreenWrapper>
);

const SaveStackWithPadding = () => (
  <ScreenWrapper>
    <SaveStack />
  </ScreenWrapper>
);

const NavigateStackWithPadding = () => (
  <ScreenWrapper>
    <NavigateStack />
  </ScreenWrapper>
);

const ParamStackWithPadding = () => (
  <ScreenWrapper>
    <ParamStack />
  </ScreenWrapper>
);

const BottomTabs: React.FC = () => {
  return (
    <View style={styles.mainContainer}>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Cover"
      >
        <Tab.Screen name="Cover" component={CoverWithPadding} />
        <Tab.Screen name="Follow" component={SaveStackWithPadding} />
        <Tab.Screen name="Navigate" component={NavigateStackWithPadding} />
        <Tab.Screen name="Paramstack" component={ParamStackWithPadding} />
      </Tab.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#13111A',
  },
  screenContainer: {
    flex: 1,
  },
  tabBarContainer: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: '#13111A',
    borderTopWidth: 2,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopColor: '#FF4895',
    borderLeftColor: '#FF4895',
    borderRightColor: '#FF4895',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'space-around',
    overflow: 'hidden',
    // Position normale (pas absolute) pour réserver l'espace
    position: 'relative',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});


const safeStyles = StyleSheet.create({
  safeScreenContainer: {
    flex: 1,
    backgroundColor: '#13111A',
    paddingBottom: 70, // Éspace pour la TabBar
  },
});

export default BottomTabs;