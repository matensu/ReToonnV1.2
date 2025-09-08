import {StyleSheet} from 'react-native';

const HomeStyle = StyleSheet.create({
    Headers: {
        backgroundColor: 'black',
    },

    Container :{
        backgroundColor:'black',
        flex: 1,
    },

    Text: {
        display: 'flex',
        marginTop: 200,
        marginLeft:100,
        color:'white',
        fontStyle:'italic',
        fontWeight:'bold',
        fontSize: 50,
    },
    
    button: {
        borderRadius: 50,
        backgroundColor: 'black',
        height: 60,
        width: 300,
        marginLeft: 30,
      },

      ButtonText: {
        display:'flex',
        marginTop: 20,
        marginBottom: 20,
        marginLeft:100,
        color:'black',
        fontStyle:'italic',
        fontWeight:'bold',
        fontSize: 16,
    },
});


export default HomeStyle;