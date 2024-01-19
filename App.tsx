import { View } from 'react-native';
import styles from './assets/styles';
import React, { useEffect, useState } from 'react';
import AuthPage from './assets/screens/AuthPage';
import { useGlobalUserDataContext, GlobalUserDataContext } from './assets/config/MyGlobalContext';
import mobileAds, { MaxAdContentRating } from 'react-native-google-mobile-ads';
import 'expo-dev-client';
import { NavigationContainer } from '@react-navigation/native';
import { EventRegister } from 'react-native-event-listeners';
import themeContext from './assets/config/themeContext';
import theme from './assets/config/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Appearance} from 'react-native';


export default function App() {
  // Uncomment this ONLY when you want to change the whole storage architecture. IT ERASES ALL STORAGE ON DEVICE
  // AsyncStorage.clear();
  mobileAds()
    .setRequestConfiguration({
      // Update all future requests suitable for parental guidance
      maxAdContentRating: MaxAdContentRating.PG,

      // Indicates that you want your content treated as child-directed for purposes of COPPA.
      tagForChildDirectedTreatment: true,

      // Indicates that you want the ad request to be handled in a
      // manner suitable for users under the age of consent.
      tagForUnderAgeOfConsent: true,

      // An array of test device IDs to allow.
      testDeviceIdentifiers: ['EMULATOR', 'DEVICE'],
    })
    .then(() => {
      // Request config successfully set!
    });
  mobileAds()
    .initialize()
    .then(adapterStatuses => {
      // Initialization complete!
    });
  const { isLoggedIn, setIsLoggedIn, name, setName, setTasks, tasks, currentScreen, setCurrentScreen, notificationDescription, setNotificationDescription } = useGlobalUserDataContext();
  
  const [themeMode, setThemeMode] = useState(Appearance.getColorScheme() === 'dark');

  useEffect(() => {
    const eventListener = EventRegister.addEventListener('changeTheme', (data) => {
      setThemeMode(data);
    }) as string;
    
    return () => {
      EventRegister.removeEventListener(eventListener);
    };
  }, []);

  return (
    <NavigationContainer>
      <GlobalUserDataContext.Provider value={{ tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, currentScreen, setCurrentScreen, notificationDescription, setNotificationDescription }}>
        <themeContext.Provider value={themeMode === true ? theme.dark : theme.light}>
          <View style = {styles.backGround}>
            <AuthPage />
          </View>
        </themeContext.Provider>
      </GlobalUserDataContext.Provider>
    </NavigationContainer>
  );
}
