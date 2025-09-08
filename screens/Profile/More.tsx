// screens/NotificationScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';




const More = () => {

  const navigation = useNavigation();
  const [isOn, setIsOn] = useState(true);
  const [isOn2, setIsOn2] = useState(true);
  function toggleSwitch() {
    setIsOn(isOn => !isOn);
  }
  function toggleSwitch2() {
    setIsOn2(isOn2 => !isOn2);
  }
 

  return (
    <View style={styles.container}>

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginLeft:'4%'}}>
      <Image source={require('../../assets/navigation/goBack.png')} style={{marginTop:'20%'}} />
        </TouchableOpacity>
        <Text style={styles.H1}>More</Text>

      </View>
      <View style={{marginTop:'8%'}}>
      <View style={styles.info} >
            <Text style={styles.Text}> Latest Update</Text>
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

          <View style={styles.info} >
            <Text style={styles.Text}> Following Update</Text>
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

          <View style={styles.info} >
            <Text style={styles.Text}> Reccomendation</Text>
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
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>
          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Text style={styles.Text}> Clear Cache</Text>
            <Text style={styles.Text2}>50.0 MB</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.Edit}/>
          </TouchableOpacity>
          <View style={styles.Bar}>
            <View style={styles.Bar2}></View>
          </View>

          <TouchableOpacity style={styles.info} onPress={() => navigation.navigate('Language' as never)}>
            <Text style={styles.Text}> App Language</Text>
            <Text style={styles.Text2}>English</Text>
            <Image source={require('../../assets/parametre/fleche.png')} style={styles.Edit}/>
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
     width:'90%',
     marginLeft:'5%',
  },
  info:{
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '6%',
  },


  info2:{
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop:'14%',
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
    fontWeight:'normal',
    position: 'absolute',
    top:'10%',
    left:'70%',
  },

  Password:{
    fontSize:14,
    color:'#D9D7E660',
    fontFamily:'Roboto',
    marginLeft:'12%',
    fontWeight:'normal'
  },

  Edit:{
    position: 'absolute',
    top:'10%',
    left:'90%',
  },
  Icon:{
    marginLeft:'5%',
    marginTop:'1%',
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
    top:'5%',
    left:'55%',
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



});

export default More;
