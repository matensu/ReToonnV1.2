// screens/NotificationScreen.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'jp', name: 'Japanese'},
  {code:  'ch', name: 'Chinese' },
  {code:  'es', name: 'Spanish' },
  {code:  'fr', name: 'French'  },
  {code:  'pe', name: 'Persian' },
  {code:  'de', name: 'German'  },
  {code:  'ru', name: 'Russian' },
  {code:  'it', name: 'Italian' },
  {code:  'tu', name:'Turkish'  },
  {code:  'ur', name:'Urdu'     },
  {code:  'Kr', name:'Korean'   },
  {code:  'pa', name:'Pashto'   },
  {code:  'in', name:'Hindi'    },
  {code:  'ar', name:'Arabic'   },
  
];

const Language = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const navigation = useNavigation();

  const handleLanguagePress = (code: string) => {
    setSelectedLanguage(code);
  };

  const renderLanguageItem = ({ item }: { item: { code: string, name: string } }) => {
    const isSelected = item.code === selectedLanguage;

    return (
      <TouchableOpacity style={styles.languageItem} onPress={() => handleLanguagePress(item.code)}>
        <Text style={styles.languageText}>{item.name}</Text>
        <View
          style={[
            styles.outerCircle,
            { borderColor: isSelected ? '#FF4895' : '#D9D7E6' }, // Change de couleur si sélectionné
          ]}
        >
          <View
            style={[
              styles.innerCircle,
              { backgroundColor: isSelected ? '#FF4895' : '#D9D7E6' }, // Change de couleur si sélectionné
            ]}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginLeft: '4%' }}>
          <Image source={require('../../assets/navigation/goBack.png')} style={{ marginTop: '20%' }} />
        </TouchableOpacity>
        <Text style={styles.H1}>Languages</Text>
      </View>

      {/* Liste des langues */}
      <FlatList
        data={LANGUAGES}
        renderItem={renderLanguageItem}
        keyExtractor={(item) => item.code}
        extraData={selectedLanguage} // Pour mettre à jour l'affichage quand une langue est sélectionnée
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
    color: 'white',
    marginLeft: '8%',
  },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  languageItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1%',
    marginTop:'2%',
    borderBottomWidth: 1,
    width:'96%',
    borderBottomColor: '#D9D7E630',
    marginLeft:'4%',
  },
  languageText: {
    fontSize: 18,
    color: 'white',
    marginRight:'18%',
    marginTop:'2%',
  },
  outerCircle: {
    width: 20, // Taille du cercle extérieur
    height: 20,
    borderRadius: 17,
    borderWidth: 2, // Epaisseur du bord
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#D9D7E6', // Couleur du cercle extérieur
  },
  innerCircle: {
    width: 12, // Taille du cercle intérieur (légèrement plus petit que l'extérieur)
    height: 12,
    borderRadius: 15,
    backgroundColor: 'gray', // Couleur par défaut du cercle intérieur
  },
});

export default Language;
