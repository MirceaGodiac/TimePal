// so here we have the function taht checks if the user has made the setup
// and directs to either the setup screens or the home screen


import styles from '../styles';
import React, { Component, useEffect } from 'react';
import { useCallback, useState, createContext, useContext } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text, TouchableWithoutFeedback} from 'react-native';
import textStyles from '../textstyles';
import WelcomeScreen from './Startup/Welcome';
import Settings from './Settings';
import SetupScreen from './Startup/SetupScreen';
import HomeScreen from './HomeScreen';

import { useGlobalUserDataContext, GlobalUserDataContext } from './MyGlobalContext';
import AppIndex from './AppIndex';
import AsyncStorage from '@react-native-async-storage/async-storage';

function AuthPage()
{
    const {name, setName, setTasks,tasks, currentScreen, setCurrentScreen, date, setDate,  } = useGlobalUserDataContext();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const checkLoggedIn = async () => {
        try {
            const value = await AsyncStorage.getItem('_isLoggedIn');
            if(value !== null)
            {
                //console.log("User data found. Values found: " + value);
                setIsLoggedIn(true);
            }
            else
            {
                //console.log("No user data found. User is not logged in");
                setIsLoggedIn(false);
                
            }
        } catch(error)
        {
            console.error(error);
        }
    }
    useEffect(() => {
      checkLoggedIn();

    });
    return (
        <GlobalUserDataContext.Provider value={{tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, setCurrentScreen, currentScreen, date, setDate}}>
            <View style={styles.backGround}>
                {
                    (isLoggedIn) ? <AppIndex /> : <SetupScreen />
                }
            </View>
        </GlobalUserDataContext.Provider>
        
        );
    }
    


export default AuthPage;