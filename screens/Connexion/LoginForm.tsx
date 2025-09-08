import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import ConnexionStyles from './style';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Register from './Register';
import { ImageSourcePropType } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface LoginFormProps {
  onLogin: (username: string) => void;
}
const Stack = createStackNavigator();

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://146.59.146.133/auth/verif', {
        email: username,
        password,
      });
      if (response.status === 200) {
        // Store the email in AsyncStorage
        await AsyncStorage.setItem('userEmail', username);

        // Call the onLogin function with the email
        onLogin(username);
      } else {
        // Show an error message or handle login failure
        Alert.alert('Error', 'Failed to log in');
      }
    } catch (error) {
      console.error('Error logging in:', error);
      Alert.alert('Error', 'Failed to log in');
    }
  };

  const navigation = useNavigation();

  interface CustomButtonProps {
    title: string;
    onPress: () => void;
  }

  const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress }) => {
    return (
      <TouchableOpacity style={ConnexionStyles.button2} onPress={onPress}>
        <Text style={ConnexionStyles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  };

  interface CustomButtom2Props {
    title: string;
    onPress: () => void;
  }

  const CustomButtom2: React.FC<CustomButtom2Props> = ({ title, onPress }) => {
    return (
      <TouchableOpacity style={ConnexionStyles.link} onPress={onPress}>
        <Text style={ConnexionStyles.Text_Link}>{title}</Text>
      </TouchableOpacity>
    );
  };

  interface CustomButtom3Props {
    title: string;
    onPress: () => void;
  }

  const CustomButton3: React.FC<CustomButtom3Props> = ({ title, onPress }) => {
    return (
      <TouchableOpacity style={ConnexionStyles.footbutton} onPress={onPress}>
        <Text style={ConnexionStyles.foottext}>{title}</Text>
      </TouchableOpacity>
    );
  };

  interface SocialButtonProps {
    title: string;
    imageSource: ImageSourcePropType;
    onPress: () => void;
  }

  const SocialButton: React.FC<SocialButtonProps> = ({ title, imageSource, onPress }) => {
    return (
      <TouchableOpacity style={ConnexionStyles.link} onPress={onPress}>
        <Text style={ConnexionStyles.Text_Link}>{title}</Text>
        <Image source={imageSource} style={ConnexionStyles.SocialImage} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={ConnexionStyles.container}>
      <Text style={ConnexionStyles.Big_Text}>Welcome</Text>
      <Text style={ConnexionStyles.Text}>Login to your account</Text>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
          source={require('../../assets/connexion/email.png')}
          style={ConnexionStyles.Image} />
        <TextInput
          style={{ flex: 1, marginRight: 45, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', marginLeft: 10, color: "white" }} 
          placeholder="example@gmail.com"
          placeholderTextColor={'#D9D7E6'}
          value={username}
          onChangeText={setUsername} />
      </View>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
          source={require('../../assets/connexion/lock.png')}
          style={ConnexionStyles.Image2} />
        <TextInput
          style={[
            ConnexionStyles.textInput,
            isFocused || password ? ConnexionStyles.smallPlaceholder : ConnexionStyles.largePlaceholder,
            { color: 'white' }
          ]}
          placeholder='&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;'
          placeholderTextColor={'rgba(217,215,230,0.50)'}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>

      <CustomButtom2 title="Forgot Password?" onPress={() => {}} />

      <LinearGradient
        colors={['#6E4FE9', '#6E4FE9', '#FF4895', '#FF4895']}
        style={ConnexionStyles.linearGradient2}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
          
        <CustomButton title="Login" onPress={handleLogin} />
      </LinearGradient>

      <View style={{ flexDirection: 'row', alignItems: 'center', }}>
        <View style={ConnexionStyles.Bar} />
        <View>
          <Text style={{ fontSize: 22, fontFamily: 'Roboto', textAlign: 'center', color: 'rgba(217, 215, 230, 0.50)'}}>OR</Text>
        </View>
        <View style={ConnexionStyles.Bar} />
      </View>

      <View style={{ justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', }}>
        <SocialButton title="" imageSource={require('../../assets/images/google.png')} onPress={() => {}} />
        <SocialButton title="" imageSource={require('../../assets/images/facebook.png')} onPress={() => {}} />
        <SocialButton title="" imageSource={require('../../assets/images/twitter.png')} onPress={() => {}} />
        <SocialButton title="" imageSource={require('../../assets/images/instagram.png')} onPress={() => {}} />
        <SocialButton title="" imageSource={require('../../assets/images/fingerprint.png')} onPress={() => {}} />
      </View>
      <View  style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 60, marginTop: 10, justifyContent:'center' }}>
        <Text style={ConnexionStyles.RedText2}>Don’t have an account ?</Text>
        <CustomButton3 title="Register" onPress={() => navigation.navigate('Register' as never)}/>
      </View>
    </View>
  );
};

export default LoginForm;
