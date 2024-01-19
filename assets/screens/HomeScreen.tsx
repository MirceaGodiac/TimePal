import { Text, View, Image, TouchableWithoutFeedback, Dimensions } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { useContext, useEffect, useRef, useState } from 'react';
import React from 'react';
import { CurrentTaskContainer, TaskContainer } from '../taskContainers'
import CircularWeekdayContainer, { CurrentCircularWeekdayContainer } from './CircularWeekdayContaier';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GestureHandlerRootView, ScrollView } from 'react-native-gesture-handler';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { SafeAreaView } from 'react-native-safe-area-context';
import themeContext from '../config/themeContext';
import { EventRegister } from 'react-native-event-listeners';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import colors from '../colors';



const d = new Date();

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;
const adUnitId = TestIds.BANNER;

// for displaying the month cuz js returns 0-11 as month so
const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function HomeScreen() {
  const theme: any = useContext(themeContext);
  const [date, setDate] = useState(new Date());
  const [tasks, setTasks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);



  let date_temp = new Date();
  let currentWeekday = date_temp.getDay();

  let weekdays = [];

  for (let i = currentWeekday; i >= 0; i--) {
    weekdays[i] = date_temp.getDate();
    date_temp.setDate(date_temp.getDate() - 1);
  }

  date_temp = new Date();

  for (let i = currentWeekday; i < 7; i++) {
    weekdays[i] = date_temp.getDate();
    date_temp.setDate(date_temp.getDate() + 1);
  }

  const extractTasks = async () => {

    let today_date = date

    const _tasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = JSON.parse(_tasks || "[]");

    let today_tasks: { task: { taskDate: string, taskTime: Date }, index: any }[] = [];
    //console.log("identified tasks in home screen: " + _tasks);
    let index: any = 0;
    tasksJSON.forEach((task: { taskDate: string, taskTime: Date }) => {
      const task_date = new Date(task.taskTime);

      if (task_date.getFullYear() == today_date.getFullYear()) {
        if (task_date.getMonth() == today_date.getMonth()) {
          if (task_date.getDate() == today_date.getDate()) {
            today_tasks.push({ task, index });
            index++;
          }
        }
      }

    });

    for (let i = 0; i < today_tasks.length - 1; i++) {
      for (let j = i + 1; j < today_tasks.length; j++) {
        if (new Date(today_tasks[i].task.taskTime) > new Date(today_tasks[j].task.taskTime)) {
          let aux = today_tasks[i];
          today_tasks[i] = today_tasks[j];
          today_tasks[j] = aux;
        }
      }
    }



    setTasks(today_tasks);

    setIsLoading(false);
  }

  const ShowTasks = () => {
    let current_date = new Date();
    if (!isLoading) {
      return tasks.map((task: any, index: any) => {
        //console.log(task.index + " " + index);

        return <View key={task.task.subKey}>
          <GestureHandlerRootView>
            {
              (task.index < tasks.length - 1) ?
                ((new Date(task.task.taskTime) < current_date) && (new Date(tasks[task.index + 1].task.taskTime) > current_date)) ?
                  <CurrentTaskContainer message={task.task.taskName} info={task.task.taskDescription} status={-1} timeInterval={task.task.taskTime} taskKey={task.task.key} endTimeString={task.task.taskEndTime} taskSubKey={task.task.subKey} completed={task.task.completed} /> :
                  <TaskContainer message={task.task.taskName} info={task.task.taskDescription} status={-1} timeInterval={task.task.taskTime} taskKey={task.task.key} endTimeString={task.task.taskEndTime} taskSubKey={task.task.subKey} completed={task.task.completed} /> :
                (new Date(task.task.taskTime) < current_date) ? <CurrentTaskContainer message={task.task.taskName} info={task.task.taskDescription} status={-1} timeInterval={task.task.taskTime} taskKey={task.task.key} endTimeString={task.task.taskEndTime} taskSubKey={task.task.subKey} completed={task.task.completed} /> :
                  <TaskContainer message={task.task.taskName} info={task.task.taskDescription} status={-1} timeInterval={task.task.taskTime} taskKey={task.task.key} endTimeString={task.task.taskEndTime} taskSubKey={task.task.subKey} completed={task.task.completed} />
            }

          </GestureHandlerRootView>
        </View>
      }
      )




    } else {
      return <Text style={textStyles._secondaryTextStyle}>Loading...</Text>
    }

  }

  const find_date = (weekday: number) => {
    const date_now = new Date();
    while (date_now.getDay() != weekday) {
      if (date_now.getDay() > weekday) {
        date_now.setDate(date_now.getDate() - 1);
      }
      if (date_now.getDay() < weekday) {
        date_now.setDate(date_now.getDate() + 1);
      }
    }
    return date_now;
  }

  useEffect(() => {
    extractTasks();
  })

  const ScrollRef = useRef(null);

  return (
    <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
      <View style={styles.imageContainer}>
        {
          (theme.theme == 'dark') ? <Image source={require('../logo.png')} style={styles.imageStyle} /> :
            <Image source={require('../logoWhite.png')} style={styles.imageStyle} />
        }
        <View style={styles.blankSpace1}></View>

      </View>

      <View style={styles.weekdaysContainer}>

        <View>
          {
            (date.getDate() != find_date(0).getDate()) ? <CircularWeekdayContainer weekdayText={"Sun"} weekdayDate={weekdays[0]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Sun"} weekdayDate={weekdays[0]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(0)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>

        <View>
          {
            (date.getDate() != find_date(1).getDate()) ? <CircularWeekdayContainer weekdayText={"Mon"} weekdayDate={weekdays[1]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Mon"} weekdayDate={weekdays[1]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(1)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>

        <View>
          {
            (date.getDate() != find_date(2).getDate()) ? <CircularWeekdayContainer weekdayText={"Tue"} weekdayDate={weekdays[2]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Tue"} weekdayDate={weekdays[2]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(2)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>

        <View>
          {
            (date.getDate() != find_date(3).getDate()) ? <CircularWeekdayContainer weekdayText={"Wed"} weekdayDate={weekdays[3]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Wed"} weekdayDate={weekdays[3]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(3)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>


        <View>
          {
            (date.getDate() != find_date(4).getDate()) ? <CircularWeekdayContainer weekdayText={"Thu"} weekdayDate={weekdays[4]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Thu"} weekdayDate={weekdays[4]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(4)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>

        <View>
          {
            (date.getDate() != find_date(5).getDate()) ? <CircularWeekdayContainer weekdayText={"Fri"} weekdayDate={weekdays[5]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Fri"} weekdayDate={weekdays[5]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(5)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>

        <View>
          {
            (date.getDate() != find_date(6).getDate()) ? <CircularWeekdayContainer weekdayText={"Sat"} weekdayDate={weekdays[6]} /> :
              <CurrentCircularWeekdayContainer weekdayText={"Sat"} weekdayDate={weekdays[6]} />
          }
          <TouchableWithoutFeedback onPress={() => { setDate(find_date(6)) }}>
            <View style={{ position: 'absolute', width: screenWidth / 8, height: screenWidth / 8, }} />
          </TouchableWithoutFeedback>
        </View>


      </View>
      <View>

        <View style={{ marginLeft: 20, marginTop: 20 }}>
          <Text style={[textStyles.homeScreenSecondaryTextStyle, { color: theme.text }]}>Today, {months[date.getMonth()]} {date.getDate()}</Text>
        </View>

        <View style={{ marginLeft: 20 }}>
          <Text style={[textStyles.dropdownTextStyle, { color: colors.grey }]}>
            Swipe on tasks for details
          </Text>
        </View>
        <GestureHandlerRootView>
          <SafeAreaView style={{ height: '80%', width: '100%' }}>
            <ScrollView ref={ScrollRef} style={{ flex: 1 }}>
              {
                ShowTasks()
              }
              <View style={styles.blankSpace10} />
              <View style={styles.blankSpace10} />
              <View style={styles.blankSpace10} />

            </ScrollView>
          </SafeAreaView>
        </GestureHandlerRootView>

      </View>




    </View>



  );
}

export default HomeScreen;