import { StyleSheet, View, Image } from "react-native";




export default function SplashScreen(){
    return(
        <View style={styles.container}>
            <View>
                <Image source={require('../../assets/images/Logo.png')} />
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#13111A',
    },

    Image:{
        width:100,
        height:100,
        resizeMode:'cover',


    },
});