import { Text, View, ScrollView, Image, TextInput, TouchableWithoutFeedback, PushNotificationIOS } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {CurrentTaskContainer, TaskContainer } from '../taskContainers'
import CircularWeekdayContainer from './CircularWeekdayContaier';
import * as SQLite from 'expo-sqlite';
import { useGlobalUserDataContext } from './MyGlobalContext';
import colors from '../colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import OpenedByNotificationScreen from './OpenedNotificationScreen';
import EditTaskScreen from './EditTask';

const d = new Date();

// for displaying the month cuz js returns 0-11 as month so
const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let month: string = months[d.getMonth()];
let _date: number = d.getDate();

export default function HomeScreen() {
  const [ date, setDate ] = useState(new Date().toString());
  const [ tasks, setTasks ] = useState<any[]>([]);
  const [ isLoading, setIsLoading] = useState(true);

  const [ showDetails, setShowDetails ] = useState(false);
  
  const _setShowDetails = () =>  {
    setShowDetails(!showDetails);
  }  

  let date_temp = new Date();
  let currentWeekday = date_temp.getDay();

  let weekdays = [];

  for(let i = currentWeekday; i >= 0; i--)
  {
    weekdays[i] = date_temp.getDate();
    date_temp.setDate(date_temp.getDate() - 1);
  }

  date_temp = new Date();

  for(let i = currentWeekday; i < 7; i++)
  {
    weekdays[i] = date_temp.getDate();
    date_temp.setDate(date_temp.getDate() + 1);
  }

  const extractTasks = async () => {

    const today_date = new Date(date)
    const _tasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = JSON.parse(_tasks || "[]");
    let today_tasks : {taskDate: string, taskTime: Date}[] = [];
    //console.log("identified tasks in home screen: " + _tasks);

    tasksJSON.forEach((task: any) => {
      const task_date = new Date(task.taskTime);
     
      if(task_date.getFullYear() == today_date.getFullYear())
      {
        if(task_date.getMonth() == today_date.getMonth())
        {
          if(task_date.getDate() == today_date.getDate())
          {
            today_tasks.push(task);
          }
        }
      }
      
    });
    today_tasks.sort((a, b) => (new Date(a.taskTime).getHours() - new Date(b.taskTime).getHours()) && new Date(a.taskTime).getMinutes() - new Date(b.taskTime).getMinutes());
    
    setTasks(today_tasks);
    
    setIsLoading(false);
  }
  useEffect(() => {
    extractTasks();
  })

  const ShowTasks = () => {
    
    return tasks.map( (task: any, index: any) => {
      if(isLoading)
      {
        return (
          <View>
            <Text style={textStyles.primaryTextStyle}>Loading...</Text>
          </View>
        );
      }
      else
      {
        return (
          <GestureHandlerRootView>
            <View key={index} style = {styles.column}>
              <TaskContainer message={tasks[index].taskName} info={tasks[index].taskDescription} status= {-1} timeInterval={tasks[index].taskTime} taskKey={tasks[index].key} />
            </View>
          </GestureHandlerRootView>
          
        )
      }
      
    }
    )
  }


  return (
    
    <View>

      <View style={styles.imageContainer}>
        <Image source={require('../logo.jpeg')} style={styles.imageStyle} />
        <View style={styles.blankSpace1}></View>
        
      </View>

      <View style={styles.weekdaysContainer}>
        <CircularWeekdayContainer weekdayID={0} weekdayText={"Sun"} weekdayDate={weekdays[0]} onTap={(() => {
          
        })}/>
        <CircularWeekdayContainer weekdayID={1} weekdayText={"Mon"}  weekdayDate={weekdays[1]} onTap={(() => {
          
        })}/>
        <CircularWeekdayContainer weekdayID={2} weekdayText={"Tue"} weekdayDate={weekdays[2]} onTap={(() => {
          
        })}/>
        <CircularWeekdayContainer weekdayID={3} weekdayText={"Wed"} weekdayDate={weekdays[3]} onTap={(() => {
          
        })}/>
        <CircularWeekdayContainer weekdayID={4} weekdayText={"Thu"} weekdayDate={weekdays[4]} onTap={(() => {
          
        })}/>
        <CircularWeekdayContainer weekdayID={5} weekdayText={"Fri"} weekdayDate={weekdays[5]} onTap={(() => {
          
        })}/>
        
        <CircularWeekdayContainer weekdayID={6} weekdayText={"Sat"} weekdayDate={weekdays[6]} onTap={(() => {
          
        })}/>
        
      </View>

      <Text style={textStyles.homeScreenSecondaryTextStyle}>Today, {month} {_date}</Text>

      <ScrollView>
        {ShowTasks()}
      </ScrollView>
    </View>
    
  );
}

