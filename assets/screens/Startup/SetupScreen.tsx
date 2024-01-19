//so basically this will be the background for all 3 welcome screens
// usin a setState to interchange them, and for simplicity 😎

import styles from '../../styles';
import React, { useContext, useState } from 'react';
import { View, Image, Text, TouchableWithoutFeedback } from 'react-native';
import textStyles from '../../textstyles';
import WelcomeScreen from './Welcome';
import EnterName from './EnterName';
import LoadingScreen from './LoadingScreen';
import { GlobalUserDataContext, useGlobalUserDataContext } from '../../config/MyGlobalContext';
import AuthPage from '../AuthPage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import themeContext from '../../config/themeContext';


function SetupScreen() {
    const theme: any = useContext(themeContext);
    const [currentScreen, setCurrentScreen] = useState(0);
    const { isLoggedIn, setIsLoggedIn, tasks, setTasks, name, setName, notificationDescription, setNotificationDescription } = useGlobalUserDataContext();
    return (
        <TouchableWithoutFeedback onPress={
            () => {
                if (currentScreen == 0) {
                    setCurrentScreen(1);
                }
            }
        }>
            <View style = {[ styles.backGround, {backgroundColor: theme.primary} ]}>
                <GlobalUserDataContext.Provider value={{ isLoggedIn, setIsLoggedIn, tasks, setTasks, name, setName, currentScreen, setCurrentScreen, notificationDescription, setNotificationDescription }}>
                    <View>
                        {
                            
                        }
                    </View>
                </GlobalUserDataContext.Provider>

                <View>
                    { 
                        currentScreen < 1 ?
                            <TouchableWithoutFeedback onPress={() => {
                                setCurrentScreen(currentScreen + 1);
                            }}>
                                <View style={{ alignSelf: 'center', marginBottom: 20 }}>
                                    <Text style={textStyles.startupSecondaryTextStyle}>
                                        Press anywhere to continue
                                    </Text>
                                </View>

                            </TouchableWithoutFeedback> : (currentScreen == 1) ?
                                <TouchableWithoutFeedback onPress={() => {
                                    setCurrentScreen(currentScreen + 1);
                                }}>
                                    <View style={styles.getStartedButton}>
                                        <Text style={textStyles.startupButtonTextStyle}>Ok, go!</Text>
                                    </View>
                                </TouchableWithoutFeedback> : <View />

                    }
                </View>


            </View>
        </TouchableWithoutFeedback>

    );
}

export default SetupScreen;
