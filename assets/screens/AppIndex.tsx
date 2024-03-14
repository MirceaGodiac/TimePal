import { useContext, useEffect, useState } from 'react';
import HomeScreen from './HomeScreen';
import CalendarPage from './Calendar';
import Friends from './BackUpsScreen';
import SettingsPage from './Settings';
import NewTaskPage from './NewTaskPage';
import { View, TouchableWithoutFeedback, Text } from 'react-native';
import styles from '../styles';
import { AntDesign } from '@expo/vector-icons';

import colors from '../colors';
import React from 'react';
import { useGlobalUserDataContext, GlobalUserDataContext } from '../config/MyGlobalContext';
import * as Notifications from "expo-notifications";
import OpenedByNotificationScreen from './TaskDetails';
import { Ionicons } from "@expo/vector-icons";
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { CurrentTaskContainer } from '../taskContainers';
import { signal } from "@preact/signals-react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView, TouchableOpacity } from 'react-native-gesture-handler';
import theme from '../config/theme';
import themeContext from '../config/themeContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EventRegister } from 'react-native-event-listeners';

type RootStackParamList = {
  AppIndex: undefined;
  Welcome: undefined;
  EnterName: undefined;
  Loading: undefined;
  EditTask: { taskSubKey: number, taskKey: number, taskData: any };
  TaskDetails: { taskSubKey: number, isOpenedByNotification: boolean }
};

type RootTabNavigatorParamList = {
  Home: undefined;
  Calendar: undefined;
  NewTask: undefined;
  Backups: undefined;
  Settings: undefined;
}


type Props = NativeStackScreenProps<RootStackParamList, 'AppIndex'>;

const adUnitId = TestIds.BANNER;
let showAd = 1;

function AppIndex({ route, navigation }: Props) {
  const theme: any = useContext(themeContext);
  const { name, setName, setTasks, tasks, isLoggedIn, setIsLoggedIn } = useGlobalUserDataContext();
  const [currentScreen, setCurrentScreen] = useState(0);

  const [notificationDescription, setNotificationDescription] = useState({ title: 'Loading...', description: 'Loading...', time: 'Loading...' });

  const Tab = createBottomTabNavigator<RootTabNavigatorParamList>();

  const findIndexBySubKey = async (subKey: number) => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].subKey == subKey) {
        return i;
      }
    }
    return 0;
  }

  const checkForNotificationResponse = async () => {
    const subscription = Notifications.addNotificationResponseReceivedListener(async response => {
      navigation.navigate("TaskDetails", { taskSubKey: await findIndexBySubKey(response.notification.request.content.data.info.taskSubKey), isOpenedByNotification: true })
    });
    return () => subscription.remove();
  }
  
  if (currentScreen == 0) {
    if (showAd == 5) {
      showAd = 1;
    }
    else showAd++;
  }

  useEffect(() => {
    const eventListener = EventRegister.addEventListener('ShowEditTaskScreen', async (data) => {
      let stringifiedtasks = await AsyncStorage.getItem('@Tasks')
      let tasksJSON = JSON.parse(stringifiedtasks || '[]');
      console.log(tasksJSON)
      navigation.navigate('EditTask', { taskKey: data['taskKey'], taskSubKey: data['taskSubKey'], taskData: tasksJSON[data['taskSubKey']] })
    }) as string;

    const eventListener2 = EventRegister.addEventListener('ShowDetails', (data) => {
      navigation.navigate("TaskDetails", { taskSubKey: data['taskSubKey'], isOpenedByNotification: false })
    }) as string;
    
    checkForNotificationResponse();

    return () => {
      EventRegister.removeEventListener(eventListener);
      EventRegister.removeEventListener(eventListener2);
    };
  }, []);

  return (
    <GlobalUserDataContext.Provider value={{ tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, setCurrentScreen, currentScreen, notificationDescription, setNotificationDescription }}>
      <View style={styles.backGround}>
        <Tab.Navigator initialRouteName='Home' screenOptions={{
          tabBarStyle: {
            backgroundColor: theme.bottomNavigationBar,
            position: 'absolute',
            bottom: 20,
            marginHorizontal: 10,
            // Max Height...  
            height: 60,
            borderRadius: 10,
            borderTopWidth: 0,
          },

        }} >
          <Tab.Screen name="Home" component={HomeScreen} options={{
            headerShown: false,
            tabBarShowLabel: false,
            unmountOnBlur: true,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={{ height: 30, width: 30 }}>
                  <AntDesign name="home" size={24} color={(focused) ? theme.accent : colors.white} />
                </View>

              );
            }
          }} />
          <Tab.Screen name="Calendar" component={CalendarPage} options={{
            headerShown: false,
            tabBarShowLabel: false,
            unmountOnBlur: true,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={{ height: 30, width: 30 }}>
                  <AntDesign name="calendar" size={24} color={(focused) ? theme.accent : colors.white} />
                </View>
              );
            }
          }} />
          <Tab.Screen name="NewTask" component={NewTaskPage} options={{
            headerShown: false,
            tabBarShowLabel: false,
            unmountOnBlur: true,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={{
                  width: 70,
                  height: 70,
                  backgroundColor: theme.bottomNavigationBar,
                  borderRadius: 35,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 50,
                }}>
                  <AntDesign name="pluscircleo" size={52} color={(focused) ? theme.accent : colors.white} />
                </View>
              );
            }
          }} />
          <Tab.Screen name="Backups" component={Friends} options={{
            headerShown: false,
            tabBarShowLabel: false,
            unmountOnBlur: true,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={{ height: 30, width: 30 }}>
                  <MaterialIcons name="backup" size={24} color={(focused) ? theme.accent : colors.white} />
                </View>
              );
            }
          }} />
          <Tab.Screen name="Settings" component={SettingsPage} options={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarIcon: ({ focused }) => {
              return (
                <View style={{ height: 30, width: 30 }}>
                  <Ionicons name="settings" size={24} color={(focused) ? theme.accent : colors.white} />
                </View>
              );
            }
          }} />
        </Tab.Navigator>
      </View>
    </GlobalUserDataContext.Provider>
  );
}


export default AppIndex;