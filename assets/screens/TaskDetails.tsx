import { Text, View, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { Component, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { CurrentTaskContainer, TaskContainer } from '../taskContainers'
import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";
import colors from '../colors';
import { DateTime, Duration, Interval } from "luxon";

import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import themeContext from '../config/themeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
const TaskDetailsScreenAdId = __DEV__ ? TestIds.BANNER : "ca-app-pub-3850174496442778/9152730971";
import moment from 'moment';

const screenHeight = Dimensions.get('window').height;

type RootStackParamList = {
  AppIndex: undefined;
  Welcome: undefined;
  EnterName: undefined;
  Loading: undefined;
  EditTask: { taskSubKey: number, taskKey: number, taskData: any };
  TaskDetails: { taskSubKey: number, isOpenedByNotification: boolean }
};


type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

const TaskDetails = ({ route, navigation }: Props) => {
  const { taskSubKey, isOpenedByNotification } = route.params;

  console.log(taskSubKey);

  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState<any[]>([]);
  const [timeText, setTimeText] = useState('loading...');

  const formatDurationFuture = (currentDate: Date, taskDate: Date): string => {
    if (currentDate.getFullYear() === taskDate.getFullYear() && currentDate.getMonth() === taskDate.getMonth() && currentDate.getDate() === taskDate.getDate() && currentDate.getHours() === taskDate.getHours() && currentDate.getMinutes() === taskDate.getMinutes()) {
      return 'Now';
    }
    const duration = moment.duration(moment(taskDate).diff(moment(currentDate)));

    const days = Math.floor(duration.asDays());
    const hours = duration.hours();
    const minutes = duration.minutes();

    let formattedDuration = 'In:';

    if (days > 0) {
      formattedDuration += ` ${days} day${days !== 1 ? 's' : ''}`;
    }

    if (hours > 0) {
      formattedDuration += ` ${hours} hour${hours !== 1 ? 's' : ''}`;
    }

    if (minutes > 0) {
      formattedDuration += ` ${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }

    return formattedDuration.trim(); // Trim any leading space before returning the string
  };

  const formatDurationPast = (currentDate: Date, taskDate: Date): string => {
    if (currentDate.getFullYear() === taskDate.getFullYear() && currentDate.getMonth() === taskDate.getMonth() && currentDate.getDate() === taskDate.getDate() && currentDate.getHours() === taskDate.getHours() && currentDate.getMinutes() === taskDate.getMinutes()) {
      return 'Now';
    }
    const duration = moment.duration(moment(currentDate).diff(moment(taskDate)));

    const days = Math.floor(duration.asDays());
    const hours = duration.hours();
    const minutes = duration.minutes();

    let formattedDuration = '';

    if (days > 0) {
      formattedDuration += ` ${days} day${days !== 1 ? 's' : ''}`;
    }

    if (hours > 0) {
      formattedDuration += ` ${hours} hour${hours !== 1 ? 's' : ''}`;
    }

    if (minutes > 0) {
      formattedDuration += ` ${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }

    formattedDuration = formattedDuration + " ago";

    return formattedDuration.trim(); // Trim any leading space before returning the string
  };


  useState(async () => {
    let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
    let tasksJSON = JSON.parse(stringifiedTasks || '[]');
    setTasks(tasksJSON);
    let currentDate = new Date();
    let taskDate = new Date(tasksJSON[taskSubKey].taskTime);


    if (currentDate < taskDate) {
      let timeString = formatDurationFuture(currentDate, taskDate);
      setTimeText(timeString);
    }
    else {
      let timeString = formatDurationPast(currentDate, taskDate);
      setTimeText(timeString);
    }
    setIsLoading(false);
  })



  const theme: any = useContext(themeContext);
  return (
    <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
      <View style={styles.taskDetailsBody}>
        <View style={{ height: screenHeight / 10, alignSelf: 'flex-start' }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View style={styles.taskDetailsHeader}>
              <Ionicons name='chevron-back' size={30} color={theme.accent} />
            </View>
          </TouchableOpacity>
          <View style={styles.blankSpace10} />
        </View>

        <View style={styles.blankSpace10} />
        <View style={styles.taskDetailsTitleContainer}>
          {
            (!isLoading) ? <Text style={[textStyles.primaryTextStyle, { color: theme.text }]}>{tasks[taskSubKey].taskName}</Text> : <View />
          }
        </View>
        <View style={{ alignSelf: 'flex-start', marginBottom: 20, marginLeft: 10 }}>
          <Text style={[textStyles.primaryTextStyle, { color: theme.text, fontSize: 20 }]}>{timeText}</Text>
        </View>

        <View style={styles.taskDetailContainer}>
          <Feather name='edit' size={31} color={theme.accent} />
          <View style={styles.blankSpace10} />
          {
            (!isLoading && tasks[taskSubKey].taskDescription != '') ? <ScrollView style={{ height: 'auto', maxHeight: screenHeight / 6 + 10 }}>
              <Text style={[textStyles._secondaryTextStyle, { color: theme.text, alignSelf: 'flex-start' }]}>{tasks[taskSubKey].taskDescription}</Text>
            </ScrollView> : <View />
          }
        </View>
        <View style={styles.blankSpace1} />
        <View style={styles.blankSpace1} />

        <View style={[styles.taskDetailContainer]}>
          <AntDesign name='clockcircle' size={30} color={theme.accent} />
          <View style={styles.blankSpace10} />
          {
            (!isLoading) ? <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>{moment(new Date(tasks[taskSubKey].taskTime)).format('HH:mm')} {tasks[taskSubKey].taskEndTime != 'no_end_date' && 'to ' + moment(new Date(tasks[taskSubKey].taskEndTime)).format('HH:mm')}</Text> : <View />
          }
        </View>
        <View style={styles.blankSpace10} />
        <View style={styles.blankSpace10} />

        {/* Centering the ad */}
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <BannerAd
            unitId={TaskDetailsScreenAdId}
            size={'320x200'}
          />
        </View>
      </View>
    </View>

  );
}
export default TaskDetails;
