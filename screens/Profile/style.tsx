import {StyleSheet} from 'react-native';

const ProfileStyle = StyleSheet.create({
    Headers: {
        backgroundColor: 'rgba(19, 17, 26, 1)',
        flexDirection: 'row', 
        flexWrap: 'wrap',
    },
    
    button: {
        borderRadius: 50,
        backgroundColor: 'white',
        height: 60,
        width: 300,
        marginLeft: 30,
 
      },

    
    Text: {
        display:'flex',
        marginTop: 200,
        marginLeft:100,
        color:'white',
        fontStyle:'italic',
        fontWeight:'bold',
        fontSize: 50,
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


export default ProfileStyle;