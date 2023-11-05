import { Text, View, ScrollView, Image } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { Component, ReactNode, useCallback } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {CurrentTaskContainer, TaskContainer } from '../taskContainers'
import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";
import colors from '../colors';

interface notificationScreenProps {
  Title: string,
  Description: string,
  Time: string,
}

export default function OpenedByNotificationScreen () {
  let currentTime = new Date() 
  return (
    <View style={styles.backGround}>
      <View style={styles.taskDetailsBody}>
        <Text style={textStyles.primaryTextStyle}>In 15 Minutes:</Text>
        <View style={styles.blankSpace10} />
        <View style={styles.taskDetailsTitleContainer}>
          <Text style={textStyles.primaryTextStyle}>Do HomeWork</Text>
        </View>

        <View style={styles.taskDetailContainer}>
          <Feather name='edit' size={31} color={colors.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>Don't forget chemistry</Text>
        </View>
        <View style={styles.blankSpace10}/>
        <View style={styles.taskDetailContainer}>
          <Ionicons name='person' size={30} color={colors.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>+40751205445</Text>
        </View>
        <View style={styles.blankSpace10}/>
        <View style={styles.taskDetailContainer}>
          <Ionicons name='ios-location-sharp' size={35} color={colors.accent} />
          <View style={styles.blankSpace10}/>
          <Text style={textStyles._secondaryTextStyle}>Str Fagului 23</Text>
        </View>
        <View style={styles.blankSpace10}/>
      </View>
    </View>
  );
}

