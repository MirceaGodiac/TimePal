import { Text, View, ScrollView, Image } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useContext } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { CurrentTaskContainer, TaskContainer } from '../taskContainers';
import { BannerAd, TestIds } from 'react-native-google-mobile-ads';
import themeContext from '../config/themeContext';
const adUnitId = TestIds.BANNER;

export default function Friends() {
  const theme: any = useContext(themeContext);
  return (
    <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
      <ScrollView>
        <View style={styles.imageContainer}>
          {
            (theme.theme == 'dark') ? <Image source={require('../logo.png')} style={styles.imageStyle} /> :
              <Image source={require('../timepalLogoBlue.png')} style={styles.imageStyle} />
          }
          <View style={styles.blankSpace1}></View>
        </View>
        <View>
          <View style={styles.backupsImageContainer}>
          {
            (theme.theme == 'dark') ? <Image source={require('../upload_icon.png')} style={styles.backupsPhotoStyle} /> :
            <Image source={require('../uploadlighttheme.png')} style={styles.backupsPhotoStyle} />
          }
            
          </View>

          <View style={styles.backupsTextContainer}>
            <Text style={textStyles.startupPrimaryTextStyle}>
              <Text style={[textStyles.startupPrimaryTextStyle_accent, {color: theme.accent}]}>Timepal Backups</Text>
            </Text>
            <View style={styles.blankSpace1}></View>
            <Text style={[textStyles.startupSecondaryTextStyle, { color: theme.text }]}>
              You got us, we're still working on this one!
            </Text>
            <View style={styles.blankSpace1}></View>
            <Text style={[textStyles.startupSecondaryTextStyle, { color: theme.text }]}>
              Coming soon!
            </Text>
          </View>
        </View>
      </ScrollView>


      <View />

    </View>
  );
}

