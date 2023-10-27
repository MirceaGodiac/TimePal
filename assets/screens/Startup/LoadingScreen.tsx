import styles from '../../styles';
import React, { useEffect } from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text} from 'react-native';
import textStyles from '../../textstyles';

import { Waveform } from '@uiball/loaders';

import * as SQLite from 'expo-sqlite';

import { GlobalUserDataContext, useGlobalUserDataContext } from '../MyGlobalContext';

import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthPage from '../AuthPage';

function wait(ms: any){
  var start = new Date().getTime();
  var end = start;
  while(end < start + ms) {
    end = new Date().getTime();
 }
}


export default function LoadingScreen()
{
  const { tasks, setTasks, setIsLoggedIn } = useGlobalUserDataContext();

  const setLoggedIn = async () => {
    try {
      await AsyncStorage.setItem('_isLoggedIn', "yes");
      console.log(await AsyncStorage.getItem('_isLoggedIn'))
      setIsLoggedIn(true);
    } catch(error)
    {
      console.error(error);
    }
  }

  // if the tasks dont load in the home screen, this below is guilty i think
  const compareDates = (taskDate: Date) => {
    const currentDate = new Date();
    // compare the given task date to today's date
    if(taskDate.getDay == currentDate.getDay)
    {
      if(taskDate.getMonth == currentDate.getMonth)
      {
        if(taskDate.getFullYear == currentDate.getFullYear)
        {
          return true;
          // hope it work, i don't really know how to test it now
        }
      }
    }
    return false;
  }
  

  
  const loadTasks = async () => {
    try{
        // create a new JSON object for tasks
        await AsyncStorage.setItem('@Tasks', '[]');

        // create a new number which will be the key for tasks
        // this is beneficial for deleting tasks fastar 💨
        await AsyncStorage.setItem('@CurrentKey', '0');     
    } catch(error)
    {
      console.error(error);
    }
  }

  useEffect(() =>{
    loadTasks();
    setLoggedIn();
    
    wait(500);
    setIsLoggedIn(true);
  }, []);

  
  
  return(
    <View style={styles.startupBody}> 
        <View style={styles.imageContainer2}>
            <Image source={require('../../TPlogo.jpeg')} style={styles.imageStyle2} />
            <View style={styles.blankSpace1}></View>            
        </View>
        <View style={styles.startupBody}>

            <Text style={textStyles.startupPrimaryTextStyle}>
                Creating a time assistant just for you, hang tight!
            </Text>

        </View>
    </View>
  );
}
