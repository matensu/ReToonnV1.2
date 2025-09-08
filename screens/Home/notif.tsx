// screens/NotificationScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const notifications = [
  { id: '1', title: 'Today', message: '' },
  { id: '2', title: 'Yesterday', message: '' },
];


const NotificationScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginLeft:'4%',}}>
        <Image source={require('../../assets/navigation/goBack.png')} style={{marginTop:'8%'}} />
        </TouchableOpacity>
        <Text style={styles.H1}>Notifications</Text>
      </View>
   
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.notificationItem}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.message}>{item.message}</Text>
          </View>
        )}
      />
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
    marginLeft:'6%'
  },
  notificationItem: {

  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color:'white',
    marginLeft:'5%'
  },
  message: {
    fontSize: 16,
    color:'white',
  },
   header:{
    flexDirection: 'row', 
        flexWrap: 'wrap',
   }
});

export default NotificationScreen;
