import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity, Alert, Dimensions,ImageBackground,ScrollView } from 'react-native';
import axios from 'axios';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/routes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'CoverDetail'>;

const capitalizeWords = (str: string) => {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};
const { height } = Dimensions.get('window');

const sortChapters = (chapters: string[]) => {
  return chapters.sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || '0', 10);
    const numB = parseInt(b.match(/\d+/)?.[0] || '0', 10);
    return numA - numB;
  });
};

const CoverDetail: React.FC<Props> = ({ route, navigation }) => {
  const { imageUrl, coverName } = route.params;
  const [chapters, setChapters] = useState<string[]>([]);
  const [seasons, setSeasons] = useState<number[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number | null>(null);
  const [likes, setLikes] = useState(false);

  const [counters, setCounters] = useState({
    likes: 0,
    views: 0,
    downloads: 0,
    stars: 0,
  });
  
  // Fonction pour incrémenter un compteur spécifique
  const incrementCounter = (type: 'likes' | 'views' | 'downloads' | 'stars') => {
    setCounters((prev) => ({ ...prev, [type]: prev[type] + 1 }));
  };
  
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

  useEffect(() => {
    const loadLikedCovers = async () => {
      try {
        const likedCoversString = await AsyncStorage.getItem('likedCovers');
        if (likedCoversString) {
          const likedCovers = JSON.parse(likedCoversString);
          const isLiked = likedCovers.includes(coverName);
          if (isLiked) {
            setLikes(true); // Initialize likes state based on saved data
          }
        }
      } catch (error) {
        console.error('Error loading liked covers:', error);
      }
    };

    loadLikedCovers();
  }, [coverName]);

 // Mise à jour de fetchSeasons pour ne garder que les numéros de saisons sans "s"
const fetchSeasons = async (name: string) => {
  try {
    const response = await axios.get(`http://146.59.146.133/mangas/all/seasons/France/${name}`);
    console.log("API Response:", response.data); // Vérifier la réponse reçue

    if (response.data && Array.isArray(response.data)) {
      // Extraire le numéro de chaque saison en supprimant "s" et trier les saisons
      const validSeasons = response.data
        .filter(season => season.numero) // Assurez-vous que "numero" existe
        .map(season => parseInt(season.numero.replace(/\D/g, ''), 10)) // Convertir "s1" en 1
        .sort((a, b) => a - b); // Trier par numéro

      setSeasons(validSeasons); // Mettre à jour l'état avec les saisons sans "s"
      return validSeasons;
    } else {
      console.error('Invalid response format for seasons:', response.data);
      return [];
    }
  } catch (error) {
    console.error('Error fetching seasons:', error);
    return [];
  }
};

// Mise à jour de fetchChapters pour utiliser la saison sans "s"
const fetchChapters = async (name: string, season: number) => {
  try {
    // Construire l'URL en utilisant seulement le numéro de la saison
    const url = `http://146.59.146.133/mangas/all/chapters/France/${name}/${season}`;

    // Afficher l'URL dans les logs
    console.log("Request URL:", url);

    // Faire la requête avec axios
    const response = await axios.get(url);

    if (response.data && Array.isArray(response.data)) {
      // Extraction et tri des chapitres par numéro
      const sortedChapters = response.data
        .map(chapter => {
          const match = chapter.numero.match(/\d+/); // Extraire le numéro du chapitre
          if (match) {
            return { ...chapter, numero: parseInt(match[0], 10) }; // Assurez-vous que numero est un entier
          }
          return null;
        })
        .filter(Boolean) // Supprimer les chapitres invalides
        .sort((a, b) => a.numero - b.numero); // Trier par numéro de chapitre

      setChapters(sortedChapters.map(chapter => chapter.numero)); // Stocker seulement les numéros
    } else {
      console.error("Invalid response format for chapters:", response.data);
    }
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des chapitres :', error);
    Alert.alert('Error', 'Failed to fetch chapters');
  }
};






  const handleLike = async () => {
    try {
      const email = await AsyncStorage.getItem('userEmail'); // Assuming you store the user email in AsyncStorage
      if (email) {
        if (likes) {
          // Unlike
          const response = await axios.delete(`http://146.59.146.133/delete/like/${coverName}/${email}`);
          if (response.status === 200) {
            const likedCoversString = await AsyncStorage.getItem('likedCovers');
            let likedCovers = likedCoversString ? JSON.parse(likedCoversString) : [];
            likedCovers = likedCovers.filter((item: string) => item !== coverName);
            await AsyncStorage.setItem('likedCovers', JSON.stringify(likedCovers));
            setLikes(false);
          } else {
            console.error('Error unliking the cover:', response.data);
            Alert.alert('Error', 'Failed to unlike the cover');
          }
        } else {
          // Like
          const response = await axios.get(`http://146.59.146.133/add/like/${coverName}/${email}`);
          if (response.status === 200) {
            const likedCoversString = await AsyncStorage.getItem('likedCovers');
            let likedCovers = likedCoversString ? JSON.parse(likedCoversString) : [];
            likedCovers.push(coverName);
            await AsyncStorage.setItem('likedCovers', JSON.stringify(likedCovers));
            setLikes(true);
          } else {
            console.error('Error liking the cover:', response.data);
            Alert.alert('Error', 'Failed to like the cover');
          }
        }
      }
    } catch (error) {
      console.error('Error liking/unliking the cover:', error);
      Alert.alert('Error', 'Failed to like/unlike the cover');
    }
  };

  useEffect(() => {
    const loadSeasons = async () => {
      let seasonsData = await fetchSeasons(coverName);
      if (seasonsData.length === 0) {
        const capitalizedCoverName = capitalizeWords(coverName);
        seasonsData = await fetchSeasons(capitalizedCoverName);
        if (seasonsData.length > 0) {
          setSeasons(seasonsData);
        }
      }
    };

    loadSeasons();
  }, [coverName]);

  useEffect(() => {
    const loadChapters = async () => {
      if (selectedSeason !== null) {
        let chaptersData = await fetchChapters(coverName, selectedSeason);
        if (chaptersData.length === 0) {
          const capitalizedCoverName = capitalizeWords(coverName);
          chaptersData = await fetchChapters(capitalizedCoverName, selectedSeason);
          if (chaptersData.length > 0) {
            setChapters(sortChapters(chaptersData));
          }
        }
      }
    };

    loadChapters();
  }, [coverName, selectedSeason]);

  const renderChapter = ({ item }: { item: string }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('ChapterPages', { coverName, season: selectedSeason!, chapter: item })}
    >
      <Text style={styles.chapter}>Chapitre {item}</Text>
    </TouchableOpacity>
  );
  

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image source={require('../../assets/navigation/goBack.png')} style={styles.backButtonImage}/>
      </TouchableOpacity>
      
      <ImageBackground source={{ uri: imageUrl }} style={styles.coverImage}>
   
        <View style={styles.overlayContainer}>
        <View style={styles.iconRow}>
    <TouchableOpacity onPress={() => incrementCounter('likes')} style={styles.counter}>
      <Image source={require('../../assets/Chapter/like.png')} style={styles.icon} />
      <Text style={styles.counterText}>{counters.likes}</Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => incrementCounter('views')} style={styles.counter}>
      <Image source={require('../../assets/Chapter/view.png')} style={styles.icon} />
      <Text style={styles.counterText}>{counters.views}</Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => incrementCounter('downloads')} style={styles.counter}>
      <Image source={require('../../assets/Chapter/download.png')} style={styles.icon} />
      <Text style={styles.counterText}>{counters.downloads}</Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => incrementCounter('stars')} style={styles.counter}>
      <Image source={require('../../assets/Chapter/star.png')} style={styles.icon} />
      <Text style={styles.counterText}>{counters.stars}</Text>
    </TouchableOpacity>
  </View>

  <ScrollView contentContainerStyle={styles.overlay}>
    <Text style={styles.title}>{coverName}</Text>
            
        {seasons.length > 0 ? (
          <View style={styles.seasonContainer}>
            <Text style={styles.subtitle}>  Total Chapters: {chapters.length}</Text>
            {seasons.map((season, index) => (
  <View key={season}>
    <Text
      style={styles.season}
      onPress={() => {
        setSelectedSeason(season);
        setChapters([]); 
      }} > Season {season}
    </Text>
    {index < seasons.length - 1 && <View style={styles.separator} />}
  </View>
))}

  </View>
            ) : (
              <Text style={styles.noSeasons}>No seasons available</Text>
            )}
            
            {chapters.length > 0 && (
          <FlatList
          data={chapters}
            renderItem={renderChapter}
            keyExtractor={(item, index) => index.toString()}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
  />
)}
       
          </ScrollView>
        </View>
        <TouchableOpacity style={styles.likeButton} onPress={handleLike}>
        <Image source={require('../../assets/Chapter/plus.png')} style={styles.plus}/>
          <Text style={styles.likeText}>{likes ? 'Following' : 'Follow'}</Text>
      </TouchableOpacity>

          <View style={{justifyContent:'flex-end', alignContent:'center', alignItems:'center'}}>
            <LinearGradient
              colors={['#6E4FE9', '#6E4FE9', '#FF4895', '#FF4895']}
              style={styles.linearGradient2}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}>
                <CustomButton title="Read Now" onPress={() => navigation.navigate('Register' as never)} />
            </LinearGradient>
            </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 2, // Ensure it stays above the background image
  },
  backButtonImage: {
    width: 30,
    height: 30,
  },
  coverImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlayContainer: {
    position: 'absolute',
    top: height / 3, // Start the overlay from the middle of the screen
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#13111A',
    borderTopLeftRadius:25,
    borderTopRightRadius:25, // Black background with opacity
  },
  overlay: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'left',
    fontFamily:'Roboto',
    textDecorationLine:'underline',
    textDecorationStyle:"solid",
  },
  likeButton: {
    marginTop: 250,
    paddingVertical: 5, // Ajuste la hauteur interne
    backgroundColor: 'white',
    borderRadius: 50,
    marginLeft:'55%',
    alignSelf: 'center',
    height: 36,
    width: 113,
    borderColor: 'rgba(255, 72, 149, 1)',
    borderWidth: 1, 
    justifyContent: 'center', // Centre le texte verticalement
    alignItems: 'center', 
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  

  likeText: {
    color: 'rgba(255, 72, 149, 1)',
    fontSize: 16,
    textAlign:'center',
    fontWeight:'700',
  },
  seasonContainer: {
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    marginBottom: 10,
  },
  season: {
    fontSize: 16,
    color: 'white',
    marginVertical: 5,
  },
  noSeasons: {
    fontSize: 16,
    color: 'white',
    marginTop: 20,
  },
  chapter: {
    color: 'white',
    fontSize: 18,
    paddingVertical: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#D9D7E6', // Couleur de la barre
    width: '100%', 
    marginVertical: 8, // Espacement au-dessus et en dessous
    opacity: 0.5, // Légèrement transparent
  },

  plus:{
    width:25.021432876586914,
    height:25,
  },

  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginLeft:'4%',
    width: '100%',
    paddingVertical: 10,
  },
  
  icon: {
    width: 20,
    height: 16,
  },
  
  counterText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 14,
    marginTop: 5,
    marginLeft:'5%',
  },
  counter:{
    flexDirection:'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  linearGradient2: {
    width: '84%',
    height: 66,
    borderRadius: 50,
    textAlign: 'center',
    marginBottom: '30%',
    justifyContent:'center',
    position:"absolute",
    top:400,

  },  

  buttonText: {
    color: 'rgba(255, 255, 255, 1)',
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'Roboto',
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

export default CoverDetail;
