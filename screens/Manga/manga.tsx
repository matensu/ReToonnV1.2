import React, { useState, useEffect } from 'react';
import { View, Image, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';

const Covers: React.FC = () => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8081/get/all/covers');
        setImageUrls(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des URL d\'images :', error);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({ item }: { item: string }) => (
    <Image
      source={{ uri: item }}
      style={styles.image}
    />
  );

  return (
    <View style={styles.container}>
        <Text style={styles.Text}>Popular</Text>
        <View style={styles.Space}>
      {imageUrls.length > 0 ? (
        <FlatList
          data={imageUrls}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <Text>Aucune image disponible</Text>
      )}
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
    backgroundColor:'black',
  },
  image: {
    width: 96,
    height: 130,
    marginHorizontal: 10,
    backgroundColor:'black',
    marginTop:60,
    borderRadius:15,
    marginLeft:10,

  },
  Text:{
    color:'white',
    fontSize:40,
    fontFamily:'Roboto',
    marginTop:20,
    marginLeft:33,
},

    Space:{
        marginLeft:23,
    }

});

export default Covers;
