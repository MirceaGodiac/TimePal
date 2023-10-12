import styles from '../../styles';
import React from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text} from 'react-native';
import textStyles from '../../textstyles';


export default function WelcomeScreen()
{
    
    return(
        <View style={styles.startupBody}>
            
            <View style={styles.imageContainer2}>
                <Image source={require('../../TPlogo.jpeg')} style={styles.imageStyle2} />
                <View style={styles.blankSpace1}></View>            
            </View>
            <View style={styles.startupBody}>
                <Text style={textStyles.startupPrimaryTextStyle}>
                    <Text style={textStyles.startupPrimaryTextStyle_accent}>TimePal</Text>, your time managing pal
                </Text>
                <View style = {styles.blankSpace1}></View>
                <Text style={textStyles.startupSecondaryTextStyle}>
                    Create, view and accomplish tasks so that you never forget your chores again
                </Text>
            </View>
        </View>
    );
}
