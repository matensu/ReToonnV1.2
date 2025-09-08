// screens/NotificationScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackParamList } from '../../routes/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type AboutScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'About'>;

const About = () => {
  const navigation = useNavigation();

  interface CustomButtonProps {
    title: string;
    onPress: () => void;
  }

  const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress }) => {
    return (
      <TouchableOpacity style={styles.button2} onPress={onPress}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginLeft:'4%'}}>
      <Image source={require('../../assets/navigation/goBack.png')} style={{marginTop:'20%'}} />
        </TouchableOpacity>
        <Text style={styles.H1}>About</Text>
      </View>
      <View style={styles.columm}>
        <Image source={require('../../assets/Logo/Logo-192px.png')} style={{width:253, height:261,}}/>
        <Text style={styles.Text}>ReToon</Text>
        <Text style={styles.Text2}>Current Version 1.0</Text>
        <TouchableOpacity style={styles.header}>
          <Image source={require('../../assets/navigation/iconlink.png')} style={{marginTop:'3%',}}/>
          <Text style={styles.Title}>Visit our website</Text>
        </TouchableOpacity>
      </View>
      <View style={{justifyContent:'center', alignContent:'center', alignItems:'center'}}>
      <LinearGradient
        colors={['#6E4FE9', '#6E4FE9', '#FF4895', '#FF4895']}
        style={styles.linearGradient2}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
           <CustomButton title="Check For Updates" onPress={() => navigation.navigate('Register' as never)} />
      </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#13111A',
  },
  H1: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color:'white',
    marginLeft:'8%'
  },  
  Text:{
    fontSize:22,
    fontWeight:'bold',
    fontFamily:'Roboto',
    color:'white',
    marginTop:'10%'
  },
  Text2:{
    fontSize:14,
    fontFamily:'Roboto',
    color:'#BDBDBD',
    marginTop:'2%'
  },
  Title:{
    fontSize:22,
    fontFamily:'Roboto',
    color:'#FF4895',
    marginLeft:'2%',
    marginRight:'6%',
    textDecorationLine:'underline',
    marginTop:'2%'
  },
   header:{
    flexDirection: 'row', 
        flexWrap: 'wrap',
   },

   columm:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:'8%'
   },
   
   linearGradient2: {
    width: '91%',
    height: '26%',
    borderRadius: 50,
    textAlign: 'center',
    marginBottom: '30%',
    justifyContent:'center',

  },

  buttonText: {
    color: '#F5F4FA',
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'Roboto',
    marginTop: 7,
  },

  button2: {
    backgroundColor: '#13111A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginBottom: 20,
    width:  '98%',
    height: '94%',
    textAlign: 'center',
    marginTop: '6%',
    marginLeft: '1%',
    justifyContent:'center',
  },

});

export default About;
