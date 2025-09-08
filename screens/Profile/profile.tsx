import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert,ImageBackground, Image, StyleSheet } from 'react-native';
import ProfileStyle from './style';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profiles: React.FC = () => {
  const navigation = useNavigation();

  interface LogoutButtonProps {
    title: string;
    onPress: () => void;
  }

  const image = {uri: 'https://cdn.discordapp.com/attachments/836544073426141194/1256970978186231860/Rectangle_62.png?ex=6682b4f2&is=66816372&hm=7360b2b0c17165b1ee8626ced2e8a95c79a53497a8acf09f3b4ec5c50e41b579&'};

  const LogoutButton: React.FC<LogoutButtonProps> = ({ title, onPress }) => {
    return (
      <TouchableOpacity style={ProfileStyle.button} onPress={onPress}>
        <Text style={ProfileStyle.ButtonText}>{title}</Text>
      </TouchableOpacity>
    );
  };

  const handleLogout = async () => {
    try {
      console.log('Attempting to log out');
      await AsyncStorage.removeItem('isLoggedIn');
      console.log('Logged out successfully');
      Alert.alert('Déconnexion réussie');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      console.log('Erreur lors de la déconnexion', error);
      Alert.alert('Erreur lors de la déconnexion', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={ProfileStyle.Headers}>
        <Image source={require('../../assets/navigation/MangaBg.png')} style={{width:'100%', marginBottom:50,}}/>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image source={require('../../assets/navigation/goBack.png')} style={styles.backButtonImage} tintColor={"white"}/>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton2} onPress={() => navigation.navigate('Parameter' as never)}>
        <Image source={require('../../assets/navigation/parametre.png')} style={styles.backButtonImage} tintColor={"white"}/>
      </TouchableOpacity>
      <Image source={require('../../assets/navigation/user2.png')} style={styles.User} />
      <Image source={require('../../assets/navigation/level.png')} style={styles.Level} />
      <Text style={styles.LevelText}>Lvl 920</Text>
      <Text style={styles.NameText}>Hamdkhan127</Text>
      <Image source={require('../../assets/navigation/ChangeName.png')} style={styles.Name} />
      <View style={styles.View3}>
        <Text style={styles.text}>Downloaded</Text>
        <TouchableOpacity style={{ marginTop: 10 }}>
          <Text style={styles.Text5}>View all</Text>
        </TouchableOpacity>
      </View>
        <View style={{marginTop:60,}}>
          <LogoutButton title="Déconnexion" onPress={handleLogout} />
          </View>
      </View>
      </View>

  );
};

export default Profiles;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(19, 17, 26, 1)',
    width:'auto',
    height:'auto',

  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    padding: 10,
    zIndex: 1,
    borderRadius:50,
    borderWidth:1,
    borderColor:'#FF4895',
    width:35,
    height:35,
    justifyContent:'center',
    marginLeft:33,
    backgroundColor:'#13111A70',
  },
  backButtonImage: {
    width: 23.33,
    height: 20,
    marginLeft: -5,
  },

  backButton2: {
    position: 'absolute',
    top: 10,
    left: 10,
    padding: 10,
    zIndex: 1,
    borderRadius:50,
    borderWidth:1,
    borderColor:'#FF4895',
    width:35,
    height:35,
    justifyContent:'center',
    marginLeft:330,
    marginRight:33,
    backgroundColor:'#13111A70',
  },

  User: {
    position: 'absolute',
    top: 235,
    left: 10,
    padding: 10,
    zIndex: 1,
    borderRadius:50,
    borderWidth:2,
    borderColor:'#13111A',
    justifyContent:'center',
    marginLeft:33,
    backgroundColor:'#13111A70',
  },
  text: {
    color: 'white',
    fontSize: 22,
    fontFamily: 'Roboto',
    marginTop: 23,
    marginLeft: 33,
  },

  Text5:{
    marginTop:'8%',
    color:'white',
    marginLeft:'44%',
    justifyContent:'flex-end',
    textAlign:'right',
    textDecorationLine:'underline',
    fontSize: 16,
  },

  View3:{
    flexDirection: 'row',
    flexWrap: 'wrap'
  },

  Level: {
    position: 'absolute',
    top: 296,
    left: 10,
    padding: 10,
    zIndex: 1,
    justifyContent:'center',
    marginLeft:32,
  },

  LevelText: {
    position: 'absolute',
    top: 290,
    left: 22,
    padding: 10,
    zIndex: 1,
    justifyContent:'center',
    marginLeft:32,
    fontSize:12,
    color:'white',
    fontFamily:'Roboto',
  },

  NameText: {
    position: 'absolute',
    top: 270,
    left: 135,
    padding: 10,
    zIndex: 1,
    justifyContent:'center',
    marginLeft:32,
    fontSize:18,
    color:'white',
    fontFamily:'Roboto',
  },

  Name: {
    position: 'absolute',
    top: 284,
    left: 330,
    padding: 5,
    zIndex: 1,
    justifyContent:'center',
    marginLeft:32,

  },
})