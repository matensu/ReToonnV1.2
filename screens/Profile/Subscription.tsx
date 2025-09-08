// screens/NotificationScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Subscription = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        </TouchableOpacity>
        <Text style={styles.H1}>Notifications</Text>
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
  },
  notificationItem: {

  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color:'white',
    marginLeft:'8%'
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

export default Subscription;
