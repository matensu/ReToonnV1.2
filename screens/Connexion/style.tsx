import { StyleSheet,Dimensions } from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const width_proportion = '80%';
const height_proportion = '40%';
const width_full = '100%';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const ConnexionStyles = StyleSheet.create({
  Headers: {
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'center',
  },

  link: {
    alignSelf: 'flex-end',
  },

  Text_Link: {
    color: 'white',
    fontSize: 22,
    fontFamily: 'Roboto',
    fontWeight: '400',
    marginRight: 34,
  },

  Text: {
    display: 'flex',
    marginLeft: 28,
    alignContent: 'center',
    color: '#F5F4FA',
    fontSize: 22,
    fontFamily: 'Roboto',
    fontWeight: '400',
    marginBottom: 50,

  },

  Text2: {
    display: 'flex',
    color: 'white',
    fontStyle: 'italic',
    fontWeight: 'bold',
    alignSelf: 'center',
    fontSize: 20,
  },

  button: {
    backgroundColor: '#13111A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginBottom: 250,
    width: 330,
    height: 
    70,
    textAlign: 'center',
    marginTop: 2.5,
    marginLeft: 3.5,
  },

  button2: {
    backgroundColor: '#13111A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginBottom: 20,
    width:  330,
    height: 70,
    textAlign: 'center',
    marginTop: 2.5,
    marginLeft: 3.5,
  },

  footbutton: {
    backgroundColor: 'transparent',
  },

  foottext: {
    color: '#1766FF',
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '400',
    textDecorationLine: 'underline',
    marginBottom: 20,
    marginTop: 20,
  },

  RedText: {
    color: '#FF4895',
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '400',
    marginLeft: 71,
    marginTop: 20,
    marginRight: 6,
  },

  RedText2:{
    color: '#FF4895',
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '400',
    marginLeft: 10,
    marginTop: 20,
    marginRight: 6,
  },

  Login: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: 20,
  },

  linearGradient: {
    width: 336,
    height: 75,
    borderRadius: 50,
    textAlign: 'center',
    marginTop: 10,
    marginLeft: 28,
    marginRight: 28,
    paddingRight: 10,
  },

  linearGradient2: {
    width: 337,
    height: 75,
    borderRadius: 50,
    textAlign: 'center',
    marginTop: 55,
    marginBottom: 36,
    marginLeft: 27,
  },

  innerContainer: {
    borderRadius: 15, // <-- Inner Border Radius
    flex: 1,
    margin: 5, // <-- Border Width
    backgroundColor: '#fff',
    justifyContent: 'center',
  },

  buttonText2: {
    fontSize: 18,
    fontFamily: 'Gill Sans',
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    color: '#cc2b5e',
    backgroundColor: 'transparent',
  },

  Big_Text: {
    color: 'white',
    fontSize: 38,
    fontFamily: 'Roboto',
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginTop: 78,
    marginLeft: 27,
  },

  buttonText: {
    color: '#F5F4FA',
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'Roboto',
    marginTop: 7,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#13111A',
    alignSelf: 'center',
    alignContent: 'center',
    width: '100%',
  },

  ButtonContainer: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },

  Input: {
    borderRadius: 50,
    padding: 20,
    marginBottom: 16,
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '400',
    backgroundColor: '#302C3F',
    width: 337,
    height: 75,
    marginTop: 0,
  },

  Input2: {
    borderRadius: 50,
    padding: 20,
    marginBottom: 100,
    backgroundColor: '#302C3F',
    width: 337,
    height: 75,
  },

  Main_bouton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  Color_bouton: {
    width: 337,
    height: 75,
    backgroundColor: '#13111A',
    borderRadius: 50,
    borderColor: '#6E4FE9',
  },

  Image: {
    padding: 15,
    marginTop: 8,
    margin: 10,
    height: 30,
    width: 25,
    resizeMode: 'stretch',
    alignItems: 'center',
    marginRight: 10,
  },

  Image2: {
    padding: 15,
    marginTop: 5,
    margin: 10,
    height: 30,
    width: 25,
    resizeMode: 'stretch',
    alignItems: 'center',
    marginRight: 10,
  },

  SocialImage: {
    padding: 20,
    margin: 9,
    height: 35,
    width: 35,
    resizeMode: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 50,
  },

  sectionstyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: '#302C3F',
    borderRadius: 50,
    margin: 10,
    padding: 15,
    width: 340,
    height: 75,
    marginLeft: 28,
  },

  point_input: {
    flex: 1, 
    fontSize: 30, 
    fontWeight: 'bold', 
    letterSpacing: 3, 
    margin:1,
  },

  Bar:{
    flex: 1,
    height: 1, 
    width: 140,
    backgroundColor: '#D9D7E680', 
    borderColor: ' rgba(217, 215, 230, 0.50) solid',
    marginRight: 20,
    marginLeft: 20,
  },

  title: {
    fontSize: 38,
    alignSelf: 'flex-start',
    color: 'white',
    fontFamily: 'Roboto',
    fontWeight: '700',
    marginLeft: 28,
    marginTop: 20,
  },

  textInput: {
    flex: 1,
    marginRight: 45,
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    marginLeft: 10,
    padding: -10,
    letterSpacing: 5,
  },
  largePlaceholder: {
    fontSize: 40,
  },
  smallPlaceholder: {
    fontSize: 25,
  },


});

export default ConnexionStyles;
