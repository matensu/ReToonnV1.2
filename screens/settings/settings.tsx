import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import SettingStyle from './style';
import { useNavigation } from '@react-navigation/native';

const Settings: React.FC = () => {
const navigation = useNavigation();

interface LogoutButtonProps {
  title: string;
  onPress: () => void;
}

const LogoutButton: React.FC<LogoutButtonProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={SettingStyle.button} onPress={onPress}>
      <Text style={SettingStyle.text}>Déconnexion</Text>
    </TouchableOpacity>
  );
};


  return (
    <View>
      <Text>parametre</Text>
      <View style={SettingStyle.button}>
        <LogoutButton title='Logout' onPress={() => navigation.navigate('Register' as never)}/>
      </View>
    </View>

  );
};

export default Settings;
