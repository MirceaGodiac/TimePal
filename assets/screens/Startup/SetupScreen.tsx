// so basically this will be the background for all 3 welcome screens
// usin a setState to interchange them, and for simplicity 😎

import styles from '../../styles';
import React, { useState } from 'react';
import { View, Image, Text, TouchableWithoutFeedback} from 'react-native';
import textStyles from '../../textstyles';
import WelcomeScreen from './Welcome';
import EnterName from './EnterName';
import LoadingScreen from './LoadingScreen';
import { GlobalUserDataContext, useGlobalUserDataContext } from '../MyGlobalContext';

function SetupScreen()
{
        const [CurrentScreen, SetCurrentScreen] = useState(0);
        const { isLoggedIn, setIsLoggedIn, tasks, setTasks, name, setName, currentScreen, setCurrentScreen } = useGlobalUserDataContext();
        return(
            <View style={styles.backGround}>    
                <GlobalUserDataContext.Provider value={{isLoggedIn, setIsLoggedIn, tasks, setTasks, name, setName, currentScreen, setCurrentScreen}}>
                    <View>
                    {
                        (CurrentScreen == 0) ? <WelcomeScreen /> : (CurrentScreen == 1) ? <EnterName /> : <LoadingScreen />
                    }
                </View>
                </GlobalUserDataContext.Provider>          
                
                <View>
                    {
                        CurrentScreen < 1 ?
                        <TouchableWithoutFeedback onPress={() => {
                            SetCurrentScreen(CurrentScreen + 1);
                        }}>
                            <View style={styles.getStartedButton}>
                                <Text style={textStyles.startupButtonTextStyle}>Let's Get Started!</Text>
                            </View>
                        </TouchableWithoutFeedback> : (CurrentScreen == 1) ? 
                        <TouchableWithoutFeedback onPress={() => {
                            SetCurrentScreen(CurrentScreen + 1);
                        }}>
                            <View style={styles.getStartedButton}>
                                <Text style={textStyles.startupButtonTextStyle}>Ok, go!</Text>
                            </View>
                        </TouchableWithoutFeedback> : <View style={styles.quoteBox}>
                  <Text style={textStyles.tertiaryTextStyle}>
                    "Time is a created thing. Say ‘I don’t have enough time’ and you will, you won’t. If you want time, you must make it." - Charles Buxton
                  </Text>
                </View>
                        
                    }
                </View>
                
                
            </View>
        );
}

export default SetupScreen;
