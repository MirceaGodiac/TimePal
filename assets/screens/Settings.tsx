import { Text, View, ScrollView, Image } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {CurrentTaskContainer, TaskContainer } from '../taskContainers'

const userName = "Mircea";

const d = new Date();
let day = d.getDay();


type CircularWeekdayContainerProps = {
  weekdayID: number, // Sunday -> 0, Monday -> 1 ...
  weekdayText: String // The stuff to display on the Ui (M, T, W, T ...)
}



const CircularWeekdayContainer: React.FC<CircularWeekdayContainerProps> = ({ weekdayID, weekdayText}) => {
  if(day == weekdayID)
  {
    return(
      <View style={styles.currentWeekdayContainer}>
        <Text style = {textStyles.weekdayTextStyle}>{weekdayText}</Text>
      </View>
    )
  }
  else
  return (
    <View style={styles.weekdayContainer}>
      <Text style = {textStyles.weekdayTextStyle}>{weekdayText}</Text>
    </View>
  )
}

// for displaying the month cuz js returns 0-11 as month so
const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let month: string = months[d.getMonth()];
let date: number = d.getDate();

export default function Settings() {
  const [fontsLoaded, fontError] = useFonts({
    'Mont-light': require('../fonts/LGC-bold.ttf'),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }
  
  return (
    <View style={styles.backGround}>

      <View style={styles.imageContainer}>
        <Image source={require('../TPlogo.jpeg')} style={styles.imageStyle} />
        <View style={styles.blankSpace1}></View>
        <Text style={textStyles.primaryTextStyle}> TimePal - Settings</Text>
      </View>

      <View style={styles.weekdaysContainer}>
        <CircularWeekdayContainer weekdayID={1} weekdayText={"M"} />
        <CircularWeekdayContainer weekdayID={2} weekdayText={"T"} />
        <CircularWeekdayContainer weekdayID={3} weekdayText={"W"} />
        <CircularWeekdayContainer weekdayID={4} weekdayText={"T"} />
        <CircularWeekdayContainer weekdayID={5} weekdayText={"F"} />
        <CircularWeekdayContainer weekdayID={6} weekdayText={"S"} />
        <CircularWeekdayContainer weekdayID={0} weekdayText={"S"} />
      </View>

      <Text style={textStyles.secondaryTextStyle}>Today, {month} {date}</Text>

      <TaskContainer timeInterval={'6.50'} message={'Wake up and make breakfast'} status={-1} info={'there are 2 eggs in the fridge'} />
      <TaskContainer timeInterval={"7.30"} message={"Go to school"} status={-1} info={"Don't forget your project!"} />
      <TaskContainer timeInterval={"15.30"} message={"Go home and eat"} status={-1} info={""} />
      <CurrentTaskContainer timeInterval={"16.30"} message={"Do HomeWork"} status={0} info={""} />
      <TaskContainer timeInterval={"18.00"} message={"Go to Gym"} status={1} info={"there are 2 eggs in the fridge"} />
      <TaskContainer timeInterval={"19.30"} message={"Eat Supper"} status={1} info={""} />
      <TaskContainer timeInterval={"20.00"} message={"Free time!"} status={1} info={"there are 2 eggs in the fridge"} />
      
      
    </View>
  );
}

