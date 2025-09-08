import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from '../screens/Connexion/login';
import RegisterScreen from '../screens/Connexion/Register';
import CoverDetail from '../screens/Home/CoverDetail';
import ChapterPages from '../screens/Home/ChapterPages';
import History from '../screens/Save/History';
import Save from '../screens/Save/save';
import Parameter from '../screens/Profile/parametre';
import BottomTabs from '../screens/tabs';
import NotificationScreen from '../screens/Home/notif';
import Personal from '../screens/Profile/Personal';
import About from '../screens/Profile/About';
import Notification from '../screens/Profile/Notification';
import Language from '../screens/Profile/Language';
import More from '../screens/Profile/More';
import Subscription from '../screens/Profile/Subscription';
import Help from '../screens/Profile/Help';


export type RootStackParamList = {
  Login: undefined;
  Cover: undefined;
  Register: undefined;
  CoverDetail: { imageUrl: string; coverName: string };
  ChapterPages: { coverName: string; season: number; chapter: string };
  Save: undefined;
  Navigate: undefined;
  Popular: undefined;
  Update:undefined;
  History: undefined;
  Parameter:undefined;
  NotificationScreen: undefined;
  About: undefined;
  Personal: undefined;
  Notification: undefined;
  Language:undefined;
  More: undefined;
  Subscription: undefined;
  Help:undefined;

};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Routes: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFirstLogin, setIsFirstLogin] = useState(true);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const storedLoginStatus = await AsyncStorage.getItem('isLoggedIn');
        setIsLoggedIn(storedLoginStatus === 'true');
        setIsFirstLogin(storedLoginStatus === null);
      } catch (error) {
        console.log('Erreur lors de la récupération de l\'état de connexion', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  const handleLogin = async () => {
    try {
      await AsyncStorage.setItem('isLoggedIn', 'true');
      setIsLoggedIn(true);
      setIsFirstLogin(false);
    } catch (error) {
      console.log('Erreur lors de l\'enregistrement de l\'état de connexion', error);
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isFirstLogin ? 'Login' : isLoggedIn ? 'Cover' : 'Login'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
        </Stack.Screen>
        <Stack.Screen name="Cover" component={BottomTabs} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="CoverDetail" component={CoverDetail} />
        <Stack.Screen name="ChapterPages" component={ChapterPages} />
        <Stack.Screen name="Parameter" component={Parameter} />
        <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
        <Stack.Screen name="About" component={About} />
        <Stack.Screen name="Personal" component={Personal} />
        <Stack.Screen name="More" component={More} />
        <Stack.Screen name="Help" component={Help} />
        <Stack.Screen name="Notification" component={Notification} />
        <Stack.Screen name="Language" component={Language} />
        <Stack.Screen name="Subscription" component={Subscription} />
        <Stack.Screen name='History' component={History} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
