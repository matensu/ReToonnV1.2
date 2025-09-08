import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, TouchableOpacity, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import LoginForm from './LoginForm';
import BottomTabs from '../tabs';
import RegisterScreen from './Register';
import Connexionstyles from './style';
import { CommonActions } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();

interface Route {
  name: string;
}

type LoginScreenProps = {
    onLogin: () => Promise<void>;
  };

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const storedLoginStatus = await AsyncStorage.getItem('isLoggedIn');
        setIsLoggedIn(false);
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
      await AsyncStorage.setItem('isLoggedIn', 'false');
      setIsLoggedIn(false);

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        })
      );
    } catch (error) {
      console.log('Erreur lors de l\'enregistrement de l\'état de connexion', error);
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={Connexionstyles.container}>
      {isLoggedIn ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={BottomTabs} />
        </Stack.Navigator>
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoginForm onLogin={handleLogin} />
        </View>
      )}
    </View>
  );
};

export default LoginScreen;
