import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, Platform } from 'react-native';
import ConnexionStyles from './style';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import DateTimePicker from '@react-native-community/datetimepicker';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={ConnexionStyles.button} onPress={onPress}>
      <Text style={ConnexionStyles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

interface CustomButton3Props {
  title: string;
  onPress: () => void;
}

const CustomButton3: React.FC<CustomButton3Props> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={ConnexionStyles.footbutton} onPress={onPress}>
      <Text style={ConnexionStyles.foottext}>{title}</Text>
    </TouchableOpacity>
  );
};

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleRegister = async () => {
  if (password !== password2) {
    Alert.alert('Error', 'Passwords do not match');
    return;
  }

  const formattedDate = date.toISOString().split("T")[0]; // YYYY-MM-DD

  try {
    const response = await axios.post('http://192.168.137.1:3000/auth/register', { // ⚡ Mets l’IP locale de ton PC ici
      username,        // <-- pas name
      email,
      password,
      date: formattedDate,
      profilePicture: "https://placehold.co/100x100" // tu peux mettre un placeholder si tu veux
    });

    if (response.status === 200) {
      Alert.alert('Success', 'Account created successfully');
      navigation.navigate('Login' as never);
    } else {
      Alert.alert('Error', 'Failed to create account');
    }
  } catch (error) {
    console.error('Error creating account:', error);
    Alert.alert('Error', 'Failed to create account');
  }
};


  const onChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  const navigation = useNavigation();

  return (
    <View style={ConnexionStyles.container}>
      <Text style={ConnexionStyles.title}>Register</Text>
      <Text style={ConnexionStyles.Text}>Create your account now</Text>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
          source={require('../../assets/connexion/at.png')}
          style={ConnexionStyles.Image}
        />
        <TextInput
          style={{ flex: 1, marginRight: 45, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', color: '#D9D7E6' }}
          placeholder="Username"
          placeholderTextColor="rgba(217,215,230,0.50)"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
           source={require('../../assets/connexion/email.png')}
          style={ConnexionStyles.Image}
        />
        <TextInput
          style={{ flex: 1, marginRight: 45, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', color: '#D9D7E6' }}
          placeholder="Email"
          placeholderTextColor="rgba(217,215,230,0.50)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </View>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
          source={require('../../assets/connexion/lock.png')}
          style={ConnexionStyles.Image2}
        />
        <TextInput
          style={{ flex: 1, marginRight: 45, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', color: '#D9D7E6' }}
          placeholder="Password"
          placeholderTextColor="rgba(217,215,230,0.50)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
           source={require('../../assets/connexion/lock.png')}
          style={ConnexionStyles.Image2}
        />
        <TextInput
          style={{ flex: 1, marginRight: 45, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', color: '#D9D7E6' }}
          placeholder="Confirm Password"
          placeholderTextColor="rgba(217,215,230,0.50)"
          value={password2}
          onChangeText={setPassword2}
          secureTextEntry
        />
      </View>

      <View style={ConnexionStyles.sectionstyle}>
        <Image
          source={require('../../assets/connexion/calendar.png')}
          style={ConnexionStyles.Image}
        />
        <TouchableOpacity onPress={showDatepicker} style={{ flex: 1 }}>
          <Text style={{ flex:1, fontSize: 16, fontFamily: 'Roboto', fontWeight: '400', color: '#D9D7E6', marginRight:45, }}>
            {date.toISOString().split('T')[0].replace(/-/g, '/')} {/* YYYY/MM/DD */}
          </Text>
        </TouchableOpacity>
      </View>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      <LinearGradient
        colors={['#6E4FE9', '#6E4FE9', '#FF4895', '#FF4895']}
        style={ConnexionStyles.linearGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <CustomButton title="Next" onPress={handleRegister} />
      </LinearGradient>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 20 }}>
        <Text style={ConnexionStyles.RedText}>Already have an account ?</Text>
        <CustomButton3 title="Login" onPress={() => navigation.navigate('Login' as never)} />
      </View>
    </View>
  );
};

export default Register;
