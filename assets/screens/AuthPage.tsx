// so here we have the function taht checks if the user has made the setup
// and directs to either the setup screens or the home screen


import styles from '../styles';
import React, { Component, useEffect } from 'react';
import { useCallback, useState, createContext, useContext } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text, TouchableWithoutFeedback, BackHandler, ToastAndroid } from 'react-native';
import textStyles from '../textstyles';
import WelcomeScreen from './Startup/Welcome';
import Settings from './Settings';
import SetupScreen from './Startup/SetupScreen';
import HomeScreen from './HomeScreen';

import { useGlobalUserDataContext, GlobalUserDataContext } from '../config/MyGlobalContext';
import AppIndex from './AppIndex';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import EnterNameScreen from './Startup/EnterName';
import LoadingScreen from './Startup/LoadingScreen';
import colors from '../colors';
import themeContext from '../config/themeContext';
import { EventRegister } from 'react-native-event-listeners';
import EditTaskScreen from './EditTaskScreen';
import TaskDetails from './TaskDetails';
import EditTask from './EditTaskScreen';


type RootStackParamList = {
    AppIndex: undefined;
    Welcome: undefined;
    EnterName: undefined;
    Loading: undefined;
    EditTask: {taskSubKey: number, taskKey: number, taskData: any};
    TaskDetails: {taskSubKey: number, isOpenedByNotification: boolean};
};


function AuthPage() {
    const { name, setName, setTasks, tasks, currentScreen, setCurrentScreen, notificationDescription, setNotificationDescription } = useGlobalUserDataContext();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [tasksJSON, setTasksJSON] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [themeMode, setThemeMode] = useState(false);
    const Stack = createNativeStackNavigator<RootStackParamList>();
    const theme: any = useContext(themeContext);

    const checkLoggedIn = async () => {
        try {
            const value = await AsyncStorage.getItem('_isLoggedIn');
            if (value !== null) {
                //console.log("User data found. Values found: " + value);
                setIsLoggedIn(true);
                let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
                setTasksJSON(JSON.parse(stringifiedTasks || '[]'));
            }
            else {
                //console.log("No user data found. User is not logged in");
                setIsLoggedIn(false);

            }
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    }

    const checkForStoredTheme = async () => {
        const theme = await AsyncStorage.getItem('@Theme');
        if(theme === 'true')
        {
            EventRegister.emit('changeTheme', true)
        }
        if(theme === 'false')
        {
            EventRegister.emit('changeTheme', false)
        }
        
    }

    useEffect(() => {
        checkLoggedIn();
        checkForStoredTheme();
        console.log(isLoggedIn);
    }, []);

    useEffect(() => {
        const handleBackButton = () => {
            ToastAndroid.show('Back button is pressed', ToastAndroid.SHORT);
            return true;
        };

        BackHandler.addEventListener('hardwareBackPress', handleBackButton);

        return () => {
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        };
    }, []);


    return (
        <GlobalUserDataContext.Provider value={{ tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, setCurrentScreen, currentScreen, notificationDescription, setNotificationDescription }}>
            <View style = { styles.backGround }>
                {
                    (!loading) ?
                        (isLoggedIn) ?
                            <Stack.Navigator initialRouteName={'AppIndex'}>
                                <Stack.Screen name='AppIndex' component={AppIndex} options={{ headerShown: false }} />
                                <Stack.Screen name='EditTask' component={EditTask} options={{ headerShown: false }}/>
                                <Stack.Screen name='TaskDetails' component={TaskDetails} options={{ headerShown: false }} />
                            </Stack.Navigator> :
                            <Stack.Navigator initialRouteName={'Welcome'}>
                                <Stack.Screen name='Welcome' component={WelcomeScreen} options={{ headerShown: false }} />
                                <Stack.Screen name='EnterName' component={EnterNameScreen} options={{ headerShown: false }} />
                                <Stack.Screen name='Loading' component={LoadingScreen} options={{ headerShown: false }} />
                                <Stack.Screen name='AppIndex' component={AppIndex} options={{ headerShown: false }} />
                                <Stack.Screen name='EditTask' component={EditTask} options={{ headerShown: false }}/>
                                <Stack.Screen name='TaskDetails' component={TaskDetails} options={{ headerShown: false }} />
                            </Stack.Navigator>

                        : <View />
                }
            </View>
        </GlobalUserDataContext.Provider>
    );
}



export default AuthPage;