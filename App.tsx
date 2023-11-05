import { View, Text, SafeAreaView } from 'react-native';
import styles from './assets/styles';
import React, { useEffect, useState } from 'react';
import AuthPage from './assets/screens/AuthPage';
import * as SQLite from 'expo-sqlite';
import textStyles from './assets/textstyles';
import { useGlobalUserDataContext, GlobalUserDataContext } from './assets/screens/MyGlobalContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as PushNotifications from './assets/pushnotifications'

export default function App() {
  // Uncomment this ONLY when you want to change the whole storage architecture. IT ERASES ALL STORAGE ON DEVICE
  //AsyncStorage.clear();
  
  const { isLoggedIn, setIsLoggedIn,name, setName, setTasks,tasks, currentScreen, setCurrentScreen} = useGlobalUserDataContext();
  return(
    
      <GlobalUserDataContext.Provider value={{tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, currentScreen, setCurrentScreen}}>
      <View style ={styles.backGround}>
        <AuthPage />
      </View>
    </GlobalUserDataContext.Provider>
    
    
    
  );
}
