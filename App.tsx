import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Routes from './routes/routes';
import 'react-native-url-polyfill/auto';
import SplashScreen from './screens/Connexion/Splashscreen';


export default function App () {
  const [isShowSplash, setIsShowSplash] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsShowSplash(false);
    }, 3000);
});
  return (
    <View style={styles.container}>
    {isShowSplash ? <SplashScreen/> : <Routes /> }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 3,
  },
});


