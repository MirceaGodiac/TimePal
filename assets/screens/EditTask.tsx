import { Text, View, ScrollView, Image } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { Component, ReactNode, useCallback, useContext } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {CurrentTaskContainer, TaskContainer } from '../taskContainers'
import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";
import colors from '../colors';

import themeContext from '../config/themeContext';

type editScreenProps = {
  Title: string,
  Description: string,
  //Time: string,
}

const EditTaskScreen: React.FC<editScreenProps> = ({Title, Description}) => {
  const theme: any = useContext(themeContext);
  let currentTime = new Date() 
  return (
    <View style = {[ styles.backGround, {backgroundColor: theme.primary} ]}>
      <View style={styles.taskDetailsBody}>
        <View style={styles.blankSpace10} />
        <View style={styles.taskDetailsTitleContainer}>
          <Text style={textStyles.primaryTextStyle}>{Title}</Text>
        </View>

        <View style={styles.taskDetailContainer}>
          <Feather name='edit' size={31} color={theme.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>{Description}</Text>
        </View>
        <View style={styles.blankSpace10}/>
        <View style={styles.taskDetailContainer}>
          <Ionicons name='person' size={30} color={theme.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>+40751205445</Text>
        </View>
        <View style={styles.blankSpace10}/>
        <View style={styles.taskDetailContainer}>
          <Ionicons name='ios-location-sharp' size={35} color={theme.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>Str Fagului 23</Text>
        </View>
        <View style={styles.blankSpace10}/>
      </View>
    </View>
  );
}

export default EditTaskScreen;
