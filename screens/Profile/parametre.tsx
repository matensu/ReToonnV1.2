import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert,ImageBackground, Image, StyleSheet, Settings, Switch } from 'react-native';
import ProfileStyle from './style';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { RootStackParamList } from '../../routes/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type ParameterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Parameter'>;

const Parameter: React.FC = () => {
  const navigation = useNavigation();
  const [isOn, setIsOn] = useState(true);
  const [isOn2, setIsOn2] = useState(true);
  function toggleSwitch() {
    setIsOn(isOn => !isOn);
  }
  function toggleSwitch2() {
    setIsOn(isOn2 => !isOn2);
  }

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
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <View style={styles.container}>
      <View style={ProfileStyle.Headers}>
        <Image source={require('../../assets/navigation/MangaBg.png')} style={{width:'100%', marginBottom:50,}}/>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image source={require('../../assets/navigation/goBack.png')} style={styles.backButtonImage} tintColor={"white"}/>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton2} onPress={() => navigation.goBack()}>
        <Image source={require('../../assets/navigation/photo.png')} style={styles.backButtonImage} tintColor={"black"}/>
      </TouchableOpacity>
      <Image source={require('../../assets/navigation/user2.png')} style={styles.User} />
      <TouchableOpacity style={styles.Photo} onPress={() => navigation.goBack()}>
      <Image source={require('../../assets/navigation/Photo2.png')} style={styles.backButtonImage2} tintColor={"black"}/>
      </TouchableOpacity>
      <Text style={styles.NameText}>Hamdkhan127</Text>
        <View>

          <Text style={styles.Settings}>Settings</Text>
          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Personal' as never)}>
            <Image source={require('../../assets/parametre/personal.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Personal Information</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Notification' as never)}>
            <Image source={require('../../assets/parametre/notification.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Notification</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Image source={require('../../assets/parametre/language.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Change language</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Subscription' as never)}>
            <Image source={require('../../assets/parametre/subscription.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Subscription</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('More' as never)}>
            <Image source={require('../../assets/parametre/point.png')}style={styles.Icon}/>
            <Text style={styles.Text}> More </Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <View style={styles.info}>
            <Image source={require('../../assets/parametre/message.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Message </Text>
            <TouchableOpacity style={[styles.outter, 
            isOn
            ? {justifyContent:'flex-end', borderColor:'#FF4895', }
            : {justifyContent:'flex-start', },
           ]} 
          activeOpacity={1}
          onPress={toggleSwitch}>
              <View style={[styles.inner, 
            isOn
            ? {justifyContent:'flex-end', backgroundColor:'#FF4895', }
            : {justifyContent:'flex-start', },
           ]} />
            </TouchableOpacity>
          </View>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <View style={styles.info}>
            <Image source={require('../../assets/parametre/color.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Color Mode </Text>
            <TouchableOpacity style={[styles.outter, 
            isOn
            ? {justifyContent:'flex-end', borderColor:'#FF4895', }
            : {justifyContent:'flex-start', },
           ]} 
          activeOpacity={1}
          onPress={toggleSwitch2}>
              <View style={[styles.inner, 
            isOn
            ? {justifyContent:'flex-end', backgroundColor:'#FF4895', }
            : {justifyContent:'flex-start', },
           ]} />
            </TouchableOpacity>
          </View>
          <View>
  
      </View>
          <View style={styles.Bar}> 
            <View style={styles.Bar2}></View>
          </View>

          <Text style={styles.Settings2}>Support</Text>
        </View>

        <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('About' as never)}>
            <Image source={require('../../assets/parametre/About.png')}style={styles.Icon}/>
            <Text style={styles.Text}> About</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>
          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Help' as never)}>
            <Image source={require('../../assets/parametre/Help.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Help</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.fleche}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>
      </View>
      
      </View>
      </ScrollView>

  );
};

export default Parameter;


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
    color:'#D9D7E6',
    backgroundColor:'#13111A70',
  },
  backButtonImage: {
    width: 23.33,
    height: 20,
    marginLeft: -5,
  },

  backButtonImage2: {
    width: 25,
    height: 25,
    marginLeft: 1,
    marginTop:9,
  },

  backButton2: {
    position: 'absolute',
    top: 240,
    left: 20,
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
    color:'white',
    backgroundColor:'#D9D9D970',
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

  Photo: {
    display:'flex',
    position: 'absolute',
    top: 275,
    left: 4,
    padding: 10,
    zIndex: 1,
    borderRadius:50,
    borderWidth:1,
    borderColor:'#FF4895',
    width:25,
    height:25,
    justifyContent:'center',
    alignItems:'center',
    marginLeft:95,
    marginRight:33,
    color:'white',
    backgroundColor:'#D9D9D970',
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

  Settings:{
    fontSize:16,
    color:'#B7B4C7',
    fontFamily:'Roboto',
    marginLeft:44,
    fontWeight:'bold'
  },

  Settings2:{
    fontSize:16,
    color:'#B7B4C7',
    fontFamily:'Roboto',
    marginLeft:44,
    fontWeight:'bold',
    marginTop:25,
  },

   Bar2:{
    flex: 1,
    height: 2, 
    width: 30,
    backgroundColor: '#D9D7E615', 
    borderColor: 'white',
    marginTop:6,
  },

  Bar:{
    flexDirection: 'row',
     alignItems: 'center',
     width:320,
     marginLeft:90,
  },

  info:{
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:14,
  },

  Text:{
    fontSize:16,
    color:'#D9D7E6',
    fontFamily:'Roboto',
    marginLeft:23,
    fontWeight:'normal'
  },

  fleche:{
    marginLeft:120,
    position: 'absolute',
    top:10,
    left:250,
  },

  Icon:{
    marginLeft:45,
    marginTop:4,
  },

  outter:{
    width:38,
    height:18,
    borderRadius:15,
    alignContent:'center',
    flexDirection:'row',
    paddingVertical:-3,
    borderColor:'#D9D7E6',
    borderWidth:2,
    marginLeft:100,
    position: 'absolute',
    top:4,
    left:250,
  },
  inner:{
    width:15,
    height:15,
    borderRadius:15,
    backgroundColor:'#D9D7E6',
    elevation:0,
    shadowOffset:{width:0,height:0,},
    shadowOpacity:0.1,
    shadowRadius:2,
    marginBottom:1,
  }


})