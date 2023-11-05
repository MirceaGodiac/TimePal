import { useEffect, useState } from 'react';
import HomeScreen from './HomeScreen';
import CalendarPage from './Calendar';
import Friends from './FriendsScreen';
import Settings from './Settings';
import NewTaskPage from './NewTaskPage';
import { View, TouchableWithoutFeedback, Text} from 'react-native';
import styles from '../styles';
import { AntDesign } from '@expo/vector-icons';

import colors from '../colors';
import React from 'react';
import { useGlobalUserDataContext, GlobalUserDataContext } from './MyGlobalContext';
import * as Notifications from "expo-notifications";
import OpenedByNotificationScreen from './OpenedNotificationScreen';
import { Ionicons } from "@expo/vector-icons";

export default function AppIndex() {
  
  const {name, setName, setTasks,tasks, isLoggedIn, setIsLoggedIn} = useGlobalUserDataContext();
  const [currentScreen, setCurrentScreen] = useState(0);

  const [ openedByNotification, setOpenedByNotification ] = useState(false);

  const _setOpenedByNotification = () => {
    setOpenedByNotification(!openedByNotification)
  }

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
      setOpenedByNotification(true);
    });
    return () => subscription.remove();
  }, []);

  return((!openedByNotification) ? 
    <GlobalUserDataContext.Provider value={{tasks, setTasks, isLoggedIn, setIsLoggedIn, name, setName, setCurrentScreen, currentScreen}}>
      
      <View style={styles.backGround}>  
        <View style={styles.backGround}>
          <View>
            {
              (currentScreen == 0) ? <HomeScreen /> : (currentScreen == 1) ? <CalendarPage /> : (currentScreen == 2) ? <NewTaskPage /> : (currentScreen == 3) ? <Friends />: <Settings />
            }
          </View>  
        </View>
          
        <View style={styles.bottomNavigationBar}>
            <TouchableWithoutFeedback onPress={() => {setCurrentScreen(0)}}>
              <View>
                <AntDesign name="home" size={24} color="white" />
              </View>
              
            </TouchableWithoutFeedback>
              
            <TouchableWithoutFeedback onPress={() => {setCurrentScreen(1)}}>
              <View>                                  
                <AntDesign name="calendar" size={24} color="white" />
              </View>
              
            </TouchableWithoutFeedback >
            
            <TouchableWithoutFeedback onPress={() => {setCurrentScreen(2)}}>
              <View style={styles.plusCircle}>
                <AntDesign name="pluscircleo" size={52} color={colors.white} />
              </View>
            </TouchableWithoutFeedback>
              
              
            <TouchableWithoutFeedback onPress={() => {setCurrentScreen(3)}}>
              <View>
                <Ionicons name="person" size={24} color="white" />
              </View>              
            </TouchableWithoutFeedback>
      
            
            <TouchableWithoutFeedback onPress={() => {setCurrentScreen(4)}}>
              <View>
                <Ionicons name="settings" size={24} color="white" />
              </View>
              
          </TouchableWithoutFeedback>
          
        </View>
        

      </View>
    
    </GlobalUserDataContext.Provider> :
    <View style = {styles.backGround}>
      <TouchableWithoutFeedback onPress={_setOpenedByNotification}>
        <View style={styles.taskDetailsHeader}>
        <Ionicons name='chevron-back' size={30} color={colors.accent} />
      </View>
      </TouchableWithoutFeedback>
      
      <OpenedByNotificationScreen />
    </View> 
    
      
    
    
  );
}
