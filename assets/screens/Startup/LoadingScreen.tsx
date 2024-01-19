import styles from '../../styles';
import React, { useContext, useEffect } from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text } from 'react-native';
import textStyles from '../../textstyles';

import { Waveform } from '@uiball/loaders';

import * as SQLite from 'expo-sqlite';

import { GlobalUserDataContext, useGlobalUserDataContext } from '../../config/MyGlobalContext';

import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthPage from '../AuthPage';

import { useNavigation, useRoute, NavigationAction } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import themeContext from '../../config/themeContext';

function wait(ms: any) {
  var start = new Date().getTime();
  var end = start;
  while (end < start + ms) {
    end = new Date().getTime();
  }
}

type RootStackParamList = {
  AppIndex: undefined;
  Welcome: undefined;
  EnterName: undefined;
  Loading: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Loading'>;


function LoadingScreen({ route, navigation }: Props) {
  const theme: any = useContext(themeContext);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>();
  const [currentScreen, setCurrentScreen] = useState(2);
  const [loading, setLoading] = useState(true);

  const setLoggedIn = async () => {
    try {
      await AsyncStorage.setItem('_isLoggedIn', "yes");
      setIsLoggedIn(true);
    } catch (error) {
      console.error(error);
    }
  }

  const loadTasks = async () => {
    try {
      // create a new JSON object for taskss

      // create a new number which will be the key for tasks
      // this is beneficial for deleting tasks fastar 💨

      // Additionally, add a counter on wether to show a cheeky ad on the home screen
      await AsyncStorage.setItem('@showAd', '1');

      await AsyncStorage.setItem('@tapTaskAction', '0');

      await AsyncStorage.setItem('@NotificationNotice', '15');
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadTasks();
    setLoggedIn();

    wait(500);
    if (loading) {
      navigation.navigate('AppIndex');
      setLoading(false);
    }
    setIsLoggedIn(true);
  });



  return (

    <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
      <View style={styles.imageContainer2}>
        {
          (theme.theme == 'dark') ? <Image source={require('../../logo.png')} style={styles.imageStyle3} /> :
            <Image source={require('../../logoWhite.png')} style={styles.imageStyle3} />
        }
        <View style={styles.blankSpace1}></View>
      </View>
      <View style={styles.startupBody}>

        <Text style={[textStyles.startupPrimaryTextStyle, {color: theme.text}]}>
          Creating a time assistant just for you, hang tight!
        </Text>

      </View>
      <View style={styles.quoteBox}>

      </View>
    </View>


  );
}


export default LoadingScreen;