import styles from '../../styles';
import React from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text, TextInput} from 'react-native';
import textStyles from '../../textstyles';
import colors from '../../colors';

import { GlobalUserDataContext, useGlobalUserDataContext } from '../MyGlobalContext';



export default function EnterNameScreen()
{
    
    const {name, setName} = useGlobalUserDataContext();

    return(
        <View style={styles.startupBody}>
            
            <View style={styles.imageContainer2}>
                <Image source={require('../../TPlogo.jpeg')} style={styles.imageStyle2} />
                <View style={styles.blankSpace1}></View>            
            </View>
            <View style={styles.startupBody}>
                <Text style={textStyles.startupPrimaryTextStyle}>
                    To get started, we're just gonna need a username
                </Text>
                <View style = {styles.blankSpace1}></View>
                
                <View style={styles.blankSpace1}></View>
                
                
                <TextInput
                    style={styles.inputStyle}
                    cursorColor={colors.white}
                    placeholder="Enter your name"
                    placeholderTextColor={colors.white}
                    keyboardType="default"
                    selectionColor={colors.white}
                    onChangeText={setName}
                />

                <View style = {styles.blankSpace1}></View>
                
                <View style={styles.blankSpace1}></View>

                
                
            </View>
        </View>
    );
}
