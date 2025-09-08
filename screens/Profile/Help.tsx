import React, { useState, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Help = () => {
  const navigation = useNavigation();
  
  // Tableau des questions et réponses
  const faqData = [
    { question: "Is the ReToon app free", answer: "Yes, ReToon is free to use, but there might be some premium content available for purchase." },
    { question: "Will there be an IOS version", answer: "Yes, ReToon is free to use, but there might be some premium content available for purchase." },
    { question: "Will ReToon ever be on the Google Play?", answer: "You can contact our support team via email or the support page in the app." },
    { question: "Can ReToon sync between Devices", answer: "Currently, ReToon does not support downloading manga for offline reading." },
    { question: "Can ReToon post the review", answer: "ReToon is available in English, French, Spanish, and many other languages." },
    { question: "How do I find a manga I am looking for", answer: "ReToon is available in English, French, Spanish, and many other languages." },
    // Ajoute plus de questions/réponses ici
  ];

  const [openStates, setOpenStates] = useState(Array(faqData.length).fill(false)); // Gérer l'état pour chaque fenêtre
  const animations = useRef(Array(faqData.length).fill(0).map(() => new Animated.Value(0))).current; // Créer une animation pour chaque fenêtre
  const rotateAnimations = useRef(Array(faqData.length).fill(0).map(() => new Animated.Value(0))).current;

  // État pour la nouvelle fenêtre
  const [isNewSectionOpen, setIsNewSectionOpen] = useState(false);
  const newSectionAnimation = useRef(new Animated.Value(0)).current;

  const toggleText = (index) => {
    const newState = [...openStates];
    newState[index] = !newState[index]; // Toggle l'état spécifique à cette fenêtre
    setOpenStates(newState);

    const finalValue = newState[index] ? 1 : 0;

    // Animation pour la hauteur
    Animated.timing(animations[index], {
      toValue: finalValue,
      duration: 300,
      useNativeDriver: false,
    }).start();

    // Animation pour la rotation de la flèche
    Animated.timing(rotateAnimations[index], {
      toValue: finalValue,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const toggleNewSection = () => {
    setIsNewSectionOpen(!isNewSectionOpen);
    const finalValue = isNewSectionOpen ? 0 : 1;

    Animated.timing(newSectionAnimation, {
      toValue: finalValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginLeft: '4%' }}>
          <Image source={require('../../assets/navigation/goBack.png')} style={{ marginTop: '20%' }} />
        </TouchableOpacity>
        <Text style={styles.H1}>Help & FAQ</Text>
      </View>

      <View>
        <TouchableOpacity style={styles.info2} onPress={() => navigation.navigate('Language' as never)}>
          <Text style={styles.Text}>Community Support</Text>
          <Text style={styles.Text2}>Get in touch with our support team</Text>
          <Image source={require('../../assets/help/frame.png')} style={styles.Edit} />
        </TouchableOpacity>
        <View style={styles.Bar}>
          <View style={styles.Bar2}></View>
        </View>
      </View>
       {/* Nouvelle fenêtre déroulante indépendante */}
       <View style={styles.expandableSection}>
        <TouchableOpacity onPress={toggleNewSection} style={styles.toggleButton}>
          <Text style={styles.buttonText2}>
          What is ReToon 
          </Text>
          <Animated.View style={{ transform: [{ rotate: newSectionAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '180deg'],
            }) }] }}>
            <Text style={styles.arrow}>▼</Text>
          </Animated.View>
        </TouchableOpacity>
       
        <View style={styles.Bar}>
          <View style={styles.Bar2}></View>
        </View>


        <Animated.View style={[styles.hiddenTextContainer, {
          height: newSectionAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 200], // Ajuste la hauteur selon le contenu
          }),
        }]} >
          <Text style={styles.hiddenText}>
          ReToon is an easy place to read manga, manhwa & manhua series from the big website. ReToon is a great online webcomics reader among all reading apps.
          </Text>
          <View>
            <Text style={styles.Text3}>What this page helpful?</Text>
              <View style={styles.header2}>
                <TouchableOpacity style={styles.Button}>
                  <Text style={styles.buttonText3}> Yes </Text>
                </TouchableOpacity>
                <View style={{marginLeft:'4%'}}>
                  <TouchableOpacity style={styles.Button}>
                    <Text style={styles.buttonText3}> No </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={styles.Bar4}>
              <View style={styles.Bar3}></View>
            </View>
        </Animated.View>
        
      </View>

      <Text style={styles.H2}>
        FAQ's
      </Text>

      {/* Ici tu peux générer dynamiquement les sections pour chaque question/réponse */}
      {faqData.map((item, index) => (
        <View key={index} style={styles.expandableSection}>
          <TouchableOpacity onPress={() => toggleText(index)} style={styles.toggleButton}>
            <Text style={[styles.buttonText, openStates[index] && styles.openedText]}>
              {item.question} {/* Affiche la question */}
            </Text>
            <Animated.View style={{ transform: [{ rotate: rotateAnimations[index].interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '180deg'],
              }) }] }}>
              <Text style={styles.arrow}>▼</Text>
            </Animated.View>
          </TouchableOpacity>
          <Animated.View style={[styles.hiddenTextContainer, {
            height: animations[index].interpolate({
              inputRange: [0, 1],
              outputRange: [0, 100],
            }),
          }]}>
            <Text style={styles.hiddenText}>
              {item.answer} {/* Affiche la réponse */}
            </Text>
          </Animated.View>
        </View>
      ))}

    </ScrollView>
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
    color: '#D9D7E6',
    marginLeft: '8%',
  },
  H2: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D9D7E6',
    marginLeft: '6%',
    marginTop: '8%',
    marginBottom: '4%',
  },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  expandableSection: {
    // Ajoute un espacement entre les sections
  },
  toggleButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#D9D7E6',
    fontSize: 14,
    marginLeft: '2%',
    marginRight:'0%',
  },
  buttonText2: {
    color: '#D9D7E6',
    fontSize: 16,
    marginLeft: '2%',
    marginTop:'5%',
    marginBottom:'1%',
  },
  openedText: {
    // Changer la couleur du texte si la fenêtre est ouverte
  },
  arrow: {
    fontSize: 18,
    color: '#fff',
  },
  Edit: {
    position: 'absolute',
    top: '10%',
    left: '90%',
  },
  hiddenTextContainer: {
    overflow: 'hidden',
    width: '100%',
    backgroundColor: 'transparent',
    marginTop: '1%',
    paddingHorizontal: 15,
  },
  hiddenText: {
    fontSize: 14,
    paddingVertical: 10,
    color: '#D9D7E660',
    marginRight:'12%',
    lineHeight: 22,
  },
  Bar2: {
    flex: 1,
    height: 2,
    width: 30,
    backgroundColor: '#D9D7E615',
    borderColor: 'white',
  },
  Bar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '92%',
    marginLeft: '5%',
  },
  Text: {
    fontSize: 16,
    color: '#D9D7E6',
    fontFamily: 'Roboto',
    marginLeft: '5%',
    fontWeight: 'normal',
  },
  Text2: {
    fontSize: 14,
    color: '#D9D7E660',
    fontFamily: 'Roboto',
    marginLeft: '5%',
    fontWeight: 'normal',
    marginBottom:'4%',
  },
  info2: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: '14%',
  },
  Bar3: {
    flex: 1,
    height: 2,
    width: 30,
    backgroundColor: '#D9D7E615',
    borderColor: 'white',
  },
  Bar4: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginTop: '6%',
  },
  Button: {
    borderRadius: 5,
    borderWidth: 1,
    width: 40,
    height: 26,
    borderColor: '#D9D7E6',
    marginTop: 10,
    justifyContent: 'center',
  },
  buttonText3: {
    color: '#D9D7E6',
    fontSize: 14,
    textAlign: 'center',
  },
  header2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  Text3: {
    color: '#D9D7E6',
    fontSize: 14,
    marginTop: '8%',
  },
});

export default Help;
