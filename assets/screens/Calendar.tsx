import { Text, View, Image, TouchableWithoutFeedback } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { useState } from 'react';
import React from 'react';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import colors from '../colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TaskContainer } from '../taskContainers';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];


export default function CalendarPage() {

  const [ date, setDate ] = useState('');
  
  const [ isLoading, setIsLoading] = useState(true);
  const [showTasks, setShowTasks] = useState(false);

  

  function CalendarScreen () {
    return (
      <View>
        <View>
          <View style={styles.imageContainer}>
          <Image source={require('../logo.jpeg')} style={styles.imageStyle} />
          <View style={styles.blankSpace1}></View>

        </View>
          <Calendar
          // Customize the appearance of the calendar
          style={{
            height: 375,
            marginTop: 60,
          }}
          theme={{
            backgroundColor: colors.primary,
            calendarBackground: colors.primary,
            dayTextColor: colors.white,
            todayTextColor: colors.accent,
            arrowColor: colors.accent,
            selectedDayBackgroundColor: colors.accent,
            dotColor: colors.accent,
          }}

          // Callback that gets called when the user selects a day
          onDayPress={day => {
            setDate(new Date(day.timestamp).toString());
            setShowTasks(true);
          }}
          
          hideExtraDays={true} />
      </View>
      </View>
    );
  }

  

  function TasksScreen () {
    
    const [ tasks, setTasks ] = useState<any[]>([]);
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
      
      
      setTasks(today_tasks);
      
      setIsLoading(false);
    }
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
              <TaskContainer message={tasks[index].taskName} info={tasks[index].taskDescription} status= {-1} timeInterval={tasks[index].taskTime} taskKey={tasks[index].key}/>
            </View>
            </GestureHandlerRootView>
          )
        }

      }
      )
    }
    const hideTasks = () => {
      setShowTasks(false)
    }


    extractTasks();
    return (
      <View>
        <View style={styles.imageContainer}>
          <Image source={require('../logo.jpeg')} style={styles.imageStyle} />
          <View style={styles.blankSpace1}></View>
        </View>
        <View style={styles.blankSpace10}></View>
      <TouchableWithoutFeedback onPress={hideTasks}>
        <View style={styles.newTaskButton}> 
          <Text style={textStyles.startupButtonTextStyle}>
            back
          </Text>  
        </View>
      </TouchableWithoutFeedback>
        <Text style={textStyles.secondaryTextStyle}>{months[new Date(date).getMonth()]} {new Date(date).getDate().toString()}</Text>
        {ShowTasks()}
      </View>
    );
  }

  
  return (
    <View>
      {
        (!showTasks) ? <CalendarScreen /> : <TasksScreen />
      }
    </View>
    
    
  );
}

;