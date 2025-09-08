/* import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/routes';

type Props = NativeStackScreenProps<RootStackParamList, 'ChapterList'>;

const ChapterList: React.FC<Props> = ({ route }) => {
  const { coverName } = route.params;
  const [chapters, setChapters] = useState<string[]>([]);
  const [seasons, setSeasons] = useState<number[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number | null>(null);

  useEffect(() => {
    const fetchSeasons = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8081/get/all/seasons/${coverName}`);
        if (response.data && Array.isArray(response.data)) {
          setSeasons(response.data);
        } else {
          console.error('Format de réponse incorrect pour les saisons:', response.data);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des saisons :', error);
      }
    };

    fetchSeasons();
  }, [coverName]);

  useEffect(() => {
    if (selectedSeason !== null) {
      const fetchChapters = async () => {
        try {
          const response = await axios.get(`http://127.0.0.1:8081/get/all/chapters/${coverName}/${selectedSeason}`);
          if (response.data && Array.isArray(response.data)) {
            setChapters(response.data);
          } else {
            console.error('Format de réponse incorrect pour les chapitres:', response.data);
          }
        } catch (error) {
          console.error('Erreur lors de la récupération des chapitres :', error);
        }
      };

      fetchChapters();
    }
  }, [coverName, selectedSeason]);

  const renderChapter = ({ item }: { item: string }) => (
    <Text style={styles.chapter}>{item}</Text>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chapters for {coverName}</Text>
      {seasons.length > 0 ? (
        <View>
          <Text style={styles.subtitle}>Select a season:</Text>
          {seasons.map((season) => (
            <Text
              key={season}
              style={styles.season}
              onPress={() => setSelectedSeason(season)}
            >
              Season {season}
            </Text>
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
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    marginBottom: 20,
  },
  subtitle: {
    color: 'white',
    fontSize: 20,
    marginBottom: 10,
  },
  season: {
    color: 'white',
    fontSize: 18,
    paddingVertical: 10,
    textDecorationLine: 'underline',
  },
  chapter: {
    color: 'white',
    fontSize: 18,
    paddingVertical: 10,
  },
  noSeasons: {
    color: 'white',
    fontSize: 18,
  },
});

export default ChapterList; */
