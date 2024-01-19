import styles from '../../styles';
import React, { useContext } from 'react';
import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { View, Image, Text, TextInput, TouchableWithoutFeedback } from 'react-native';
import textStyles from '../../textstyles';
import colors from '../../colors';

import { GlobalUserDataContext, useGlobalUserDataContext } from '../../config/MyGlobalContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import themeContext from '../../config/themeContext';

type RootStackParamList = {
    AppIndex: undefined;
    Welcome: undefined;
    EnterName: undefined;
    Loading: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'EnterName'>;

export default function EnterNameScreen({ navigation, route }: Props) {


    const theme: any = useContext(themeContext);
    const { name, setName } = useGlobalUserDataContext();

    return (
        <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
            <View />
            <View style={styles.imageContainer2}>
                {
                    (theme.theme == 'dark') ? <Image source={require('../../logo2.png')} style={styles.imageStyle4} /> :
                        <Image source={require('../../logoWhite2.png')} style={styles.imageStyle4} />
                }
                <View style={styles.blankSpace1}></View>
            </View>
            <View style={styles.startupBody}>
                <Text style={[textStyles.startupPrimaryTextStyle, { color: theme.text, fontSize: 20 }]}>
                    To get started, we're just gonna need a username
                </Text>
                <View style={styles.blankSpace1}></View>
                
                <View style={styles.blankSpace1}></View>


                <TextInput
                    style={[styles.inputStyle, { backgroundColor: theme.bottomNavigationBar }]}
                    cursorColor={colors.white}
                    placeholder="Enter your name"
                    placeholderTextColor={colors.white}
                    keyboardType="default"
                    selectionColor={colors.white}
                    onChangeText={setName}
                />
                <View style={styles.blankSpace1}></View>
                <Text style={[textStyles.startupPrimaryTextStyle, { color: theme.text, fontSize: 10 }]}>
                    All user data is stored locally {'( except data from third-party services )'}
                </Text>
                <View style={styles.blankSpace1}></View>
            </View>

            <TouchableWithoutFeedback onPress={() => {
                navigation.navigate('Loading')
            }}>
                <View style={styles.getStartedButton}>
                    <Text style={textStyles.startupButtonTextStyle}>Ok, go!</Text>
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}
