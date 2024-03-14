import { PermissionsAndroid, Platform, View } from 'react-native';
import styles from './assets/styles';
import React, { useEffect, useRef, useState } from 'react';
import AuthPage from './assets/screens/AuthPage';
import { useGlobalUserDataContext, GlobalUserDataContext } from './assets/config/MyGlobalContext';
import mobileAds, { MaxAdContentRating } from 'react-native-google-mobile-ads';
import 'expo-dev-client';
import { NavigationContainer } from '@react-navigation/native';
import { EventRegister } from 'react-native-event-listeners';
import themeContext from './assets/config/themeContext';
import theme from './assets/config/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import * as Device from "expo-device";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});


export default function App() {
  // Uncomment this ONLY when you want to change the whole storage architecture. IT ERASES ALL STORAGE ON DEVICE
  //AsyncStorage.clear();
  mobileAds()
    .setRequestConfiguration({
      // Update all future requests suitable for parental guidance
      maxAdContentRating: MaxAdContentRating.G,

      // Indicates that you want your content treated as child-directed for purposes of COPPA.
      tagForChildDirectedTreatment: false,

      // Indicates that you want the ad request to be handled in a
      // manner suitable for users under the age of consent.
      tagForUnderAgeOfConsent: false,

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

  const [expoPushToken, setExpoPushToken] = useState('');

  useEffect(() => {
    registerForPushNotificationsAsync().then((token: any) => setExpoPushToken(token));
  }, []);

  useEffect(() => {
    
    const eventListener = EventRegister.addEventListener('changeTheme', (data: boolean) => {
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
          <View style={styles.backGround}>
            <AuthPage />
          </View>
        </themeContext.Provider>
      </GlobalUserDataContext.Provider>
    </NavigationContainer>
  );
}

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert("If you want timepal to post notifications, enable the permission from the settings.");
      return;
    }
    // Learn more about projectId:
    // https://docs.expo.dev/push-notifications/push-notifications-setup/#configure-projectid
    token = (await Notifications.getExpoPushTokenAsync({ projectId: 'bf64f3da-bf61-4a9c-9314-9421d3ed752a' })).data;
    console.log(token);
  } else {
    alert('Must use physical device for Push Notifications');
  }

  return token;
}
