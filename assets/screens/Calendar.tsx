import { Text, View, Image, TouchableWithoutFeedback, SafeAreaView, Animated } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { useContext, useRef, useState } from 'react';
import React from 'react';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import colors from '../colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TaskContainer } from '../taskContainers';
import { GestureHandlerRootView, NativeViewGestureHandler, ScrollView } from 'react-native-gesture-handler';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { Ionicons } from "@expo/vector-icons";
const adUnitId = TestIds.BANNER;
import themeContext from '../config/themeContext';
const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];


export default function CalendarPage() {

  const [date, setDate] = useState('');
  const theme: any = useContext(themeContext);
  const [isLoading, setIsLoading] = useState(true);
  const [showTasks, setShowTasks] = useState(false);



  function CalendarScreen() {
    return (

      <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
        <View style={styles.imageContainer}>
          {
            (theme.theme == 'dark') ? <Image source={require('../logo.png')} style={styles.imageStyle} /> :
              <Image source={require('../logoWhite.png')} style={styles.imageStyle} />
          }
          <View style={styles.blankSpace1}></View>
        </View>
        <Calendar
          // Customize the appearance of the calendar
          style={{
            height: 375,
            marginTop: 60,
          }}
          theme={{
            backgroundColor: theme.primary,
            calendarBackground: theme.primary,
            dayTextColor: theme.text,
            todayTextColor: theme.accent,
            arrowColor: theme.accent,
            selectedDayBackgroundColor: theme.accent,
            dotColor: theme.accent,
          }}

          // Callback that gets called when the user selects a day
          onDayPress={day => {
            setDate(new Date(day.timestamp).toString());
            setShowTasks(true);
          }}

          hideExtraDays={true} />

        <View style={{ justifyContent: "center", alignItems: "center", marginBottom: 15 }}>
          <BannerAd
            unitId={adUnitId}
            size={'320x100'}
          />
        </View>
        <View style={styles.blankSpace10} />
        <View style={styles.blankSpace10} />
      </View>
    );
  }



  function TasksScreen() {

    const [tasks, setTasks] = useState<any[]>([]);
    const extractTasks = async () => {
      const today_date = new Date(date)
      const _tasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON = JSON.parse(_tasks || "[]");
      let today_tasks: { taskDate: string, taskTime: Date }[] = [];
      //console.log("identified tasks in home screen: " + _tasks);

      tasksJSON.forEach((task: any) => {
        const task_date = new Date(task.taskTime);

        if (task_date.getFullYear() == today_date.getFullYear()) {
          if (task_date.getMonth() == today_date.getMonth()) {
            if (task_date.getDate() == today_date.getDate()) {
              today_tasks.push(task);
            }
          }
        }

      });


      setTasks(today_tasks);

      setIsLoading(false);
    }

    const ScrollRef = useRef(null);

    const ShowTasks = () => {

      return tasks.map((task: any, index: any) => {
        if (isLoading) {
          return (
            <View>
              <Text style={textStyles.primaryTextStyle}>Loading...</Text>
            </View>
          );
        }
        else {
          return (


            <View key={task.index} style={styles.column}>
              <TaskContainer simultaneousHandlers={ScrollRef} message={task.taskName} info={task.taskDescription} endTimeString={task.taskEndTime} status={-1} timeInterval={task.taskTime} taskKey={task.key} taskSubKey={task.subKey} completed={task.completed} />
            </View>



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
      <GestureHandlerRootView>
      
          <ScrollView ref={ScrollRef}>
        <View>
          <View style={styles.blankSpace10}></View>

          <View>
            <TouchableWithoutFeedback onPress={hideTasks}>
              <View style={styles.taskDetailsHeader}>
                <Ionicons name='chevron-back' size={30} color={theme.accent} />
              </View>
            </TouchableWithoutFeedback><View style={{ justifyContent: "center", alignItems: "center" }}><View style={styles.blankSpace10} />
              <BannerAd
                unitId={adUnitId}
                size={'320x50'}
              />
            </View>
            <View style={styles.blankSpace10}></View>

            <Text style={[textStyles.secondaryTextStyle, { color: theme.text }]}>{months[new Date(date).getMonth()]} {new Date(date).getDate().toString()}</Text>
          </View>
          <View style={{ marginLeft: 20 }}>
            <Text style={[textStyles.dropdownTextStyle, { color: colors.grey }]}>
              Swipe on tasks for details
            </Text>
          </View>



          {
            ShowTasks()
          }
          <View style={styles.blankSpace10} />
          <View style={styles.blankSpace10} />
          <View style={styles.blankSpace10} />
          <View style={styles.blankSpace10} />





        </View>
      </ScrollView>
        
      </GestureHandlerRootView>
        
      );

    
  }


  return (
    <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
      
          {
            (!showTasks) ? <CalendarScreen /> : <TasksScreen />
          }
        

    </View>


  );
}

;