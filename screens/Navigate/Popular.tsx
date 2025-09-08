import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import axios from 'axios';
import NavigateStyle from './style';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/routes';

type CoversNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CoverDetail'>;

interface Cover {
  imageUrl: string;
  name: string;
}

const Popular: React.FC = () => {
  const [covers, setCovers] = useState<Cover[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredCovers, setFilteredCovers] = useState<Cover[]>([]);
  const [textInputVisible, setTextInputVisible] = useState(false); // State to manage TextInput visibility
  const navigation = useNavigation<CoversNavigationProp>();
 const [activeButton, setActiveButton] = useState<string>('button2');

  const handlePress2 = (button: string) => {
    setActiveButton(button);
  };

  useEffect(() => {
    const fetchCovers = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8081/get/all/covers');
        if (response.data && Array.isArray(response.data)) {
          const coverUrls = response.data;
          const coverData = coverUrls.map((url: string) => {
            const nameMatch = url.match(/\/France\\([^\\]+)\\/);
            const name = nameMatch ? nameMatch[1] : 'Unknown';
            return {
              imageUrl: url,
              name: name,
            };
          });
          setCovers(coverData);
          setFilteredCovers(coverData); // Initialize filteredCovers with all covers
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

  useEffect(() => {
    const results = covers.filter(cover =>
      cover.name && cover.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCovers(results);
  }, [searchTerm, covers]);

  const toggleTextInput = () => {
    setTextInputVisible(!textInputVisible); // Toggle visibility state
  };

  const renderItem = ({ item }: { item: Cover }) => (
    <TouchableOpacity onPress={() => handlePress(item)}>
      <View style={styles.coverContainer}>
        <Text style={styles.coverText}>{item.name}</Text>
        <Image source={{ uri: item.imageUrl }} style={styles.coverImage} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={NavigateStyle.Headers}>
      <View style={{ flexDirection: 'row', alignItems: 'center',marginTop:44, }}>

        <Text style={styles.Text}>Explore</Text>
        <TouchableOpacity onPress={toggleTextInput}>
          <Image
            style={{ marginLeft: 220, marginTop: 10, justifyContent:'flex-end',alignItems:'flex-end' }}
            source={require('../../assets/navigation/loupe.png')}/>
        </TouchableOpacity>
        <TouchableOpacity>
        <Image
          style={{ marginLeft: 16, marginTop: 10 }}
          source={require('../../assets/navigation/planete.png')}
        />
        </TouchableOpacity>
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
     <View style={{ flexDirection: 'row',  marginTop:40, alignItems:'center',justifyContent:'center',}}>
          <TouchableOpacity   onPress={() => navigation.navigate('Navigate' as never)}
             style={styles.button}>
             <Text style={[styles.buttonText, activeButton === 'button1' && styles.activeButtonText]}>
               Popular
                 </Text>
                   {activeButton === 'button1' && <View style={styles.underline} />}
                 </TouchableOpacity>

      <TouchableOpacity
                     style={styles.button2}>
                     <Text style={[styles.buttonText, activeButton === 'button2' && styles.activeButtonText]}>
                      Update
                     </Text>
                     {activeButton === 'button2' && <View style={styles.underline} />}
                   </TouchableOpacity>


      <TouchableOpacity
             style={styles.button2}
             onPress={() => handlePress2('button3')}>
             <Text style={[styles.buttonText, activeButton === 'button3' && styles.activeButtonText]}>
              Directory
             </Text>
             {activeButton === 'button3' && <View style={styles.underline} />}
           </TouchableOpacity>
           
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', }}>
        <View style={styles.Bar} />
        <View style={styles.Bar} />
      </View>

      <FlatList
        data={filteredCovers}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.imageUrl}-${index}`} // Ensure each key is unique
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    height: 40,
    borderColor: 'transparent',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 95,
    marginTop: 43,
    color: 'white',
    fontSize: 16,
  },
  coverContainer: {
    marginBottom: 8,
    alignItems: 'center',
    flexDirection: 'row-reverse',
    textAlign: 'right',
  },
  coverImage: {
    width: 75,
    height: 117,
    marginHorizontal: 10,
    backgroundColor: 'rgba(19, 17, 26, 1)',
    marginTop: 20,
    borderRadius: 15,
    marginLeft: 20,
    justifyContent: 'flex-start',
    borderColor: '#FF4895',
    borderWidth: 1,
  },
  coverText: {
    flex: 1,
    marginLeft: 10,
    color: 'white',
    fontSize: 16,
    marginBottom: 70,
  },
  Text: {
    fontSize: 24,
    color: 'white',
    fontFamily: 'Roboto',
    marginLeft: 34,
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
    marginLeft:35,
    marginRight:35,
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
});

export default Popular;
