// screens/NotificationScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../routes/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type PersonalScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'About'>;

const Personal = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginLeft:'4%'}}>
      <Image source={require('../../assets/navigation/goBack.png')} style={{marginTop:'20%'}} />
        </TouchableOpacity>
        <Text style={styles.H1}>Personal Information</Text>
      </View>
      <View>
        <Text style={styles.title}>
          Here you can edit your personal information
        </Text>
      </View>
      <View style={{marginTop:'8%'}}>
      <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Image source={require('../../assets/Personal/personal.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Username</Text>
            <Text style={styles.Text2}>
            hamdkhan127
            </Text>
            <Image source={require('../../assets/Personal/Edit.png')} style={styles.Edit}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Image source={require('../../assets/Personal/Email.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Email</Text>
            <Text style={styles.Text2}>
            abcxyz@email.com
            </Text>
            <Image source={require('../../assets/Personal/Edit.png')} style={styles.Edit}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Image source={require('../../assets/Personal/Lock.png')}style={styles.Icon}/>
            <Text style={styles.Text}> Password</Text>
            <Image source={require('../../assets/Personal/Dot.png')} style={styles.Password}/>
            <Image source={require('../../assets/Personal/Edit.png')} style={styles.Edit}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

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
  
  notificationItem: {
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color:'#D9D7E670',
    marginLeft:'5%',
    marginTop:'8%'
  },
  message: {
    fontSize: 16,
    color:'white',
  },
   header:{
    flexDirection: 'row', 
        flexWrap: 'wrap',
   },
   Bar2:{
    flex: 1,
    height: 2, 
    width: 30,
    backgroundColor: '#D9D7E615', 
    borderColor: 'white',
    marginTop:'4%',
  },

  Bar:{
    flexDirection: 'row',
     alignItems: 'center',
     width:'100%',
     marginLeft:'12%',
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
    marginLeft:'4%',
    fontWeight:'normal'
  },

  Text2:{
    fontSize:14,
    color:'#D9D7E660',
    fontFamily:'Roboto',
    marginLeft:'20%',
    fontWeight:'normal'
  },

  Password:{
  marginLeft:'12%',
  },

  Edit:{
    position: 'absolute',
    top:'10%',
    left:'92%',
  },
  Icon:{
    marginLeft:'5%',
    marginTop:'1%',
  },

  


});

export default Personal;
