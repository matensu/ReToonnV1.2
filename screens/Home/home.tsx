import React, { useState, useEffect } from 'react';
import { View, Image, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/routes';




type CoversNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CoverDetail'>;

interface Cover {
  imageUrl: string;
  name: string; 
}
const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'Action',
    color:'#FF0800'
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Romance',
    color:'#F2889B'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Fantasy',
    color:'#32E2BC'
  },
  {
    id: '34145645456-5516541654-545468464-5646416846',
    title: 'Comics',
    color:'#EFF288'
  },
];
type ItemProps = { title: string, color: string };

const Item = ({ title, color }: ItemProps) => (
  <View style={[styles.Item, { backgroundColor: color }]}>
    <Text style={styles.Title}>{title}</Text>
  </View>
);

const Covers: React.FC = () => {
  const [covers, setCovers] = useState<Cover[]>([]);
  const navigation = useNavigation<CoversNavigationProp>();
  const [filteredCovers, setFilteredCovers] = useState([]);



  useEffect(() => {
    const fetchCovers = async () => {
        try {
            const response = await axios.get('http://146.59.146.133/mangas/all/covers');
            
            if (response.data && Array.isArray(response.data)) {
                const coverUrls = response.data;
                const coverData = coverUrls.map((url) => {
                  const nameMatch = url.match(/mangas\/([^/]+)/);
                  const name = nameMatch ? decodeURIComponent(nameMatch[1]) : 'Unknown';
              
                  // Remplace "localhost" par l'adresse IP du serveur
                  const fullUrl = url.replace("localhost:3000", "http://146.59.146.133/");
              
                  return { imageUrl: fullUrl, name: name };
              });
              
                
                setCovers(coverData);
                setFilteredCovers(coverData);
                console.log('Covers:', coverData);
            } else {
                console.error('Incorrect response format:', response.data);
            }
        } catch (error) {
            console.error('Error fetching manga names:', error);
        }
    };

    fetchCovers();
}, []);



  const handlePress = (cover: Cover) => {
    navigation.navigate('CoverDetail', { imageUrl: cover.imageUrl, coverName: cover.name });
  };

  const renderItem = ({ item }: { item: Cover }) => (
    <TouchableOpacity onPress={() => handlePress(item)}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
    </TouchableOpacity>
  );

  const renderItem2 = ({ item }: { item: Cover }) => (
    <TouchableOpacity onPress={() => handlePress(item)}>
      <Image source={{ uri: item.imageUrl }} style={styles.image2} />
    </TouchableOpacity>
  );

  const renderItem3 = ({ item }: { item: Cover }) => (
    <View style={styles.coverContainer}>
    <TouchableOpacity onPress={() => handlePress(item)}>
      <Image source={{ uri: item.imageUrl }} style={styles.coverImage} />
    </TouchableOpacity>
    <View style={styles.TextContainer}>
    <Text style={styles.coverText}>{item.name}</Text>
    </View>
    </View>
  );


  return (
    <ScrollView style={styles.container}>
      <View style={styles.View}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap'}}>
          <View>
            <Image
              style={{ marginTop: 10, justifyContent: 'flex-start', marginLeft: 33 }}
              source={require('../../assets/navigation/user.png')}
            />
          </View>
          <View>
            <Text style={styles.text2}>Welcome Back</Text>
            <Text style={styles.text3}>Good Morning, Khan</Text>
          </View>
          <View>
            <TouchableOpacity onPress={() => navigation.navigate('NotificationScreen' as never)}>
            <Image
              style={{ marginLeft: 105, marginTop: 10 }}
              source={require('../../assets/navigation/notif.png')}
            />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Text style={styles.text4}>See what’s new today</Text>
      <View>
        <FlatList
          data={covers}
          renderItem={renderItem2}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <View style={styles.View3}>
        <Text style={styles.text}>Popular</Text>
        <TouchableOpacity style={{ marginTop: 10 }}>
          <Text style={styles.Text5}>View all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.space}>
        {covers.length > 0 ? (
          <FlatList
            data={covers}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        ) : (
          <Text>Aucune image disponible</Text>
        )}
      </View>
      <View style={styles.View3}>
        <Text style={styles.text}>Categories</Text>
        <TouchableOpacity style={{ marginTop: 10 }}>
          <Text style={styles.Text6}>View all</Text>
        </TouchableOpacity>
        <View style={styles.space}>
        <FlatList
         data={DATA}
         renderItem={({ item }) => <Item title={item.title} color={item.color} />}
         keyExtractor={item => item.id}
         horizontal
         showsHorizontalScrollIndicator={false}
        />
        </View>
      </View>
      <View style={styles.View3}>
        <Text style={styles.text}>Update</Text>
        <TouchableOpacity style={{ marginTop: 10 }}>
          <Text style={styles.Text5}>View all</Text>
        </TouchableOpacity>
        <View>
        <FlatList
          data={covers}
          renderItem={renderItem3}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
        />
        
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
    backgroundColor: 'rgba(19, 17, 26, 1)',
  },
  image: {
    width: 96,
    height: 130,
    marginHorizontal: 10,
    backgroundColor: 'rgba(19, 17, 26, 1)',
    marginTop: 23,
    borderRadius: 15,
    marginLeft: 10,
    borderColor:'#F5F4FA',
    borderWidth:1,
  },

  image2: {
    width: 286,
    height: 162,
    marginHorizontal: 10,
    backgroundColor: 'white',
    marginTop: 23,
    borderRadius:15,
    marginLeft: 33,
    borderColor:'#F5F4FA',
    borderWidth:1,
  },

  image3: {
    width: 96,
    height: 130,
    marginHorizontal: 10,
    backgroundColor: 'rgba(19, 17, 26, 1)',
    marginTop: 23,
    borderRadius: 15,
    marginLeft: 35,
    borderColor:'#F5F4FA',
    borderWidth:1,
  },

  text: {
    color: 'white',
    fontSize: 22,
    fontFamily: 'Roboto',
    marginTop: 23,
    marginLeft: 33,
  },

  text2: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'Roboto',
    marginTop: 7,
    marginLeft: 5,
  },
  text3: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'Roboto',
    marginLeft:5,
   
  },

  text4: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'Roboto',
    marginTop: 33,
    marginLeft: 33,
  },

  Text5:{
    marginTop:20,
    color:'white',
    marginLeft:215,
    justifyContent:'flex-end',
    textAlign:'right',
    textDecorationLine:'underline',
    fontSize: 16,
  },

  Text6:{
    marginTop:20,
    color:'white',
    marginLeft:180,
    textDecorationLine:'underline',
    fontSize: 16,
  },

  space: {
    marginLeft: 23,
  },

  View:{
    marginTop:30,
  },

  View2:{
    marginTop:30,
    marginRight:10,
  },

  View3:{
    flexDirection: 'row',
    flexWrap: 'wrap'
  },

  Item:{
    marginTop:16,
    marginLeft:6,
    backgroundColor: 'red',
    borderRadius:15,
    width:100,
    height:36,
    justifyContent:'center',
  },

  Title:{
    textAlign:'center',
    color:'black',
    fontSize:18,
    fontFamily:'Roboto',
  },
  
  coverText: {
    flex: 1, // Ensure the text takes the remaining space
    color:'white',
    fontSize:16,
    marginTop:0, // Add margin to the left of the text
  },
  TextContainer:{
  
  },

  coverContainer: {
    marginTop:20,
    marginBottom: 5,
    flexDirection: 'row',
    alignItems:'center',
    textAlign:'right',

  },
  coverImage: {
    width: 96,
    height: 130,
    marginHorizontal: 10,
    marginTop: 0,
    borderRadius: 15,
    marginLeft: 33,
    justifyContent:'flex-start',
  },

});

export default Covers;
