import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions, ActivityIndicator, TouchableOpacity, Image, Animated, } from 'react-native';
import { TouchableWithoutFeedback } from 'react-native';
import FastImage from "@d11/react-native-fast-image";
import axios from 'axios';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/routes';
import { useNavigation } from '@react-navigation/native';

type Props = NativeStackScreenProps<RootStackParamList, 'ChapterPages'>;

const sortPages = (pages: string[]) => {
  return pages.sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || '0', 10);
    const numB = parseInt(b.match(/\d+/)?.[0] || '0', 10);
    return numA - numB;
  });
};

const ChapterPages: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation();
  const { coverName, season, chapter } = route.params;
  const [pages, setPages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isBarVisible, setBarVisible] = useState(true);

  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const url = `http://146.59.146.133/mangas/all/pages/France/${coverName}/${season}/${chapter}`;
        console.log("Request URL:", url);
        
        // Faire la requête avec axios
        const response = await axios.get(url);

        if (response.data && Array.isArray(response.data)) {
          // Formater correctement les URLs des images
          const pageData = response.data.map((page: string) => {
            // Remplacer "localhost" par l'adresse IP du serveur
            const fullUrl = page.replace("localhost:3000", "http://146.59.146.133/");
            return fullUrl;
          });

          const sortedPages = sortPages(pageData);
          setPages(sortedPages);
        } else {
          console.error('Incorrect response format for pages:', response.data);
        }
      } catch (error) {
        console.error('Error fetching pages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPages();
  }, [coverName, season, chapter]);

  const handleToggleBar = () => setBarVisible(!isBarVisible);

  const renderPage = ({ item }: { item: string }) => (
    <FastImage
      source={{ uri: item }}
      style={styles.page}
      resizeMode={FastImage.resizeMode.contain}
    />
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="black" />
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={() => setBarVisible(true)}>
      <View style={styles.container}>
        {isBarVisible && (
          <Animated.View style={[styles.topBar, { transform: [{ translateY: animatedValue }] }]}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginLeft: '4%' }}>
              <Image source={require('../../assets/Chapter/fleche.png')} style={{ marginLeft: '5%', marginTop: '25%' }} />
            </TouchableOpacity>
            <View style={{ flexWrap: 'wrap' }}>
              <Text style={styles.barText}>
                {`${coverName}`}
              </Text>
              <Text style={styles.barText2}>
                {`Saison ${season} - ${chapter}`}
              </Text>
            </View>
          </Animated.View>
        )}

        {pages.length > 0 ? (
          <>
            <FlatList
              data={pages}
              renderItem={renderPage}
              keyExtractor={(item, index) => index.toString()}
              horizontal={false}
              pagingEnabled={true}
              onScroll={() => setBarVisible(false)}
              scrollEventThrottle={16}
            />
          </>
        ) : (
          <Text style={styles.noPages}>Aucune page disponible</Text>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(19, 17, 26, 1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    width: '100%',
    backgroundColor: '#13111A',
    padding: 12,
    zIndex: 1,
    flexDirection: 'row',
  },
  barText: {
    color: '#D9D7E6',
    fontSize: 16,
    textAlign: 'left',
  },
  barText2: {
    color: '#D9D7E6',
    fontSize: 12,
    textAlign: 'left',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  page: {
    width: windowWidth,
    height: windowWidth * 20,
  },
  noPages: {
    color: 'black',
    fontSize: 18,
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

  
});

export default ChapterPages;
