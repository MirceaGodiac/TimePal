import styles from '../../styles';
import React, { useContext, useEffect } from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text, TouchableWithoutFeedback, Dimensions } from 'react-native';
import textStyles from '../../textstyles';
import { useGlobalUserDataContext } from '../../config/MyGlobalContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import colors from '../../colors';

import themeContext from '../../config/themeContext';

function wait(ms: any) {
    var start = new Date().getTime();
    var end = start;
    while (end < start + ms) {
        end = new Date().getTime();
    }
}



type RootStackParamList = {
    AppIndex: undefined;
    Welcome: undefined;
    EnterName: undefined;
    Loading: undefined;
};

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation, route }: Props) {
    const { setCurrentScreen } = useGlobalUserDataContext();
    const theme: any = useContext(themeContext);
    console.log('a' + theme.primary)

    return (
        <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
            <TouchableWithoutFeedback onPress={() => {
                navigation.navigate('EnterName');
            }}>
                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                    <View></View>
                    <View>
                        <View style={styles.imageContainer2}>
                            {
                                (theme.theme == 'dark') ? <Image source={require('../../logo2.png')} style={styles.imageStyle4} /> :
                                    <Image source={require('../../logoWhite2.png')} style={styles.imageStyle4} />
                            }
                        </View>


                        <View style={styles.startupBody}>
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={textStyles.startupPrimaryTextStyle_accent}>TimePal</Text>
                            </View>

                            <Text style={[textStyles.startupPrimaryTextStyle, { color: theme.text, fontSize: 25 }]}>
                                Your time managing pal
                            </Text>
                            <View style={styles.blankSpace1}></View>
                        </View>
                    </View>
                    <View style={{ alignSelf: 'center', marginBottom: 20 }}>
                        <Text style={[textStyles.startupSecondaryTextStyle, { color: (theme.theme == 'dark') ? 'white' : 'grey' }]}>
                            Press anywhere to continue
                        </Text>
                    </View>
                </View>


            </TouchableWithoutFeedback>
        </View>



    );
}