import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image , TextInput} from 'react-native';
import SaveStyle from './style';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { RootStackParamList } from '../../routes/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BottomTabs from '../tabs';

interface Cover {
  name: string;
  imageUrl: string;
}

type HistoryScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'History'>;

const History: React.FC = () => {
 const [covers, setCovers] = useState<Cover[]>([]);
  const navigation = useNavigation<HistoryScreenNavigationProp>();
  const [activeButton, setActiveButton] = useState<string>('button2');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredCovers, setFilteredCovers] = useState<Cover[]>([]);
  const [textInputVisible, setTextInputVisible] = useState(false);
  
  //
  const toggleTextInput = () => {
    setTextInputVisible(!textInputVisible); // Toggle visibility state
  };

  const hideTextInput = () => {
    setTextInputVisible(false);
  };
  useEffect(() => {
    const fetchLikedCovers = async () => {
      try {
        const email = await AsyncStorage.getItem('userEmail'); // Assuming you store the user email in AsyncStorage
        if (email) {
          const likedCoversResponse = await axios.get(`http://127.0.0.1:8081/get/all/like/${email}`);
          if (likedCoversResponse.data && Array.isArray(likedCoversResponse.data)) {
            const likedCoverNames = likedCoversResponse.data;

            const coverPromises = likedCoverNames.map(async (coverName: string) => {
              const coverResponse = await axios.get(`http://127.0.0.1:8081/get/cover/France/${coverName}`);
              if (coverResponse.data && coverResponse.data.value) {
                return { name: coverName, imageUrl: coverResponse.data.value };
              } else {
                console.error(`Invalid response for cover ${coverName}:`, coverResponse.data);
                return null;
              }
            });

            const coversData = await Promise.all(coverPromises);
            const validCovers = coversData.filter((cover): cover is Cover => cover !== null);

            setCovers(validCovers);
          } else {
            console.error('Invalid response format:', likedCoversResponse.data);
          }
        }
      } catch (error) {
        console.error('Error fetching liked covers:', error);
      }
    };

    fetchLikedCovers();
  }, []);

  const renderLikedCover = ({ item }: { item: Cover }) => (
    <TouchableOpacity
      style={styles.coverContainer}
      onPress={() => navigation.navigate('CoverDetail', { coverName: item.name, imageUrl: item.imageUrl })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.coverImage} />
      <Text style={styles.coverName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={SaveStyle.Container}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 42 }}>
  {!textInputVisible ? (
    <Text style={styles.Text}>Library</Text>
  ) : (
    <TouchableOpacity onPress={hideTextInput}>
    <Image
      style={styles.arrowIcon} // Style pour la flèche
      source={require('../../assets/navigation/goBack.png')} // Remplacez par le chemin de l'icône de flèche
    />
    </TouchableOpacity>
  )}
        {!textInputVisible && (
           <TouchableOpacity onPress={toggleTextInput}>
             <Image
               style={{ marginLeft: '67%', marginTop: 10, justifyContent: 'flex-end', alignItems: 'flex-end', height: 20, width: 20 }}
               source={require('../../assets/navigation/loupe.png')} // Icône de loupe
             />
           </TouchableOpacity>
         )}
            <Image
              style={styles.VectorIcon}
              source={require('../../assets/navigation/Trash2.png')}
            />
      </View>
      {textInputVisible && (
              <TextInput
                style={styles.searchInput}
                placeholder="Search title or author..."
                placeholderTextColor="#D9D7E6"
                value={searchTerm}
                onChangeText={setSearchTerm}
              />
            )}
     
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop:40, alignItems:'center',justifyContent:'center',}}>
        <TouchableOpacity   onPress={() => navigation.navigate('Save' as never)}
          style={styles.button}>
          <Text style={[styles.buttonText, activeButton === 'button1' && styles.activeButtonText]}>
            Following
          </Text>
          {activeButton === 'button1' && <View style={styles.underline} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button2}>
          <Text style={[styles.buttonText, activeButton === 'button2' && styles.activeButtonText]}>
           History
          </Text>
          {activeButton === 'button2' && <View style={styles.underline} />}
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', }}>
        <View style={styles.Bar} />
        <View>
        </View>
        <View style={styles.Bar} />
      </View>
      <FlatList
        data={covers}
        renderItem={renderLikedCover}
        keyExtractor={(item) => item.name}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  coverContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  coverImage: {
    width: 76,
    height: 121,
    marginLeft: 10,
    borderRadius:15,
    justifyContent:'flex-start',
    borderColor:'#FF4895',
    borderWidth:1,
  },
  coverName: {
    color: 'white',
    fontSize: 16,
    marginLeft:17,
    marginBottom:100,
  },
  flatList: {
    marginTop: 20,
  },

  Text:{
    fontSize:24,
    color:'white',
    fontFamily:'Roboto',
    marginLeft:34,
  },

  button: {
    padding: 10,
    margin: 0,
    marginRight:50,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    position: 'relative',
  },
  button2: {
    padding: 10,
    margin: 10,
    marginLeft:50,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    position: 'relative',
  },
  buttonText: {
    fontSize: 18,
    color:'white',
  },
  activeButtonText: {
    textDecorationLine: 'none',
    color: '#FF4895', // Optional: Change the text color when active
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  Bar:{
    flex: 1,
    height: 1, 
    width: '100%',
    backgroundColor: '#D9D7E680', 
    borderColor: ' rgba(217, 215, 230, 0.50) solid',
  },
  underline: {
    backgroundColor: '#FF4895', // Underline color
    height: 5, // Adjust thickness of underline
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  arrowIcon: {
    marginLeft: 34,
    marginTop: 10,
    height: 18,
    width: 22,
  },
  VectorIcon:{
    height: 16, 
    width: 16,
    position: 'absolute',
    top: '30%',
    left: '84%',
    padding: 10,
    zIndex: 1,
  },
  searchInput: {
    height: 40,
    borderColor: 'transparent',
    borderWidth: 1,
    paddingLeft: 35,
    color: 'white',
    fontSize: 16,
  },
});

export default History;
