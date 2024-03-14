import { Text, View, Image, TouchableWithoutFeedback, ScrollView, Dimensions, BackHandler } from 'react-native';
import { useEffect, useState, useContext, useRef } from 'react';
import React from 'react';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { Ionicons } from "@expo/vector-icons";
import moment from 'moment';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import themeContext from '../config/themeContext';
import styles from '../styles';
import textStyles from '../textstyles';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TaskContainer } from '../taskContainers';
import colors from '../colors';

const Stack = createStackNavigator();


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const adUnitId = __DEV__ ? TestIds.BANNER : "ca-app-pub-3850174496442778/2032788858";
const tasksScreenAdUnitId = __DEV__ ? TestIds.BANNER : "ca-app-pub-3850174496442778/1267907063";

interface Task {
  taskName: string;
  taskDescription: string;
  taskTime: Date;
  key: string;
  subKey: string;
  completed: boolean;
  taskEndTime: string;
}

export default function CalendarPage({ navigation }: { navigation: any }) {

  const [date, setDate] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [calendarLoading, setCalendarLoading] = useState(true);
  const [highlightedDates, setHighlightedDates] = useState<{ [date: string]: { marked: boolean; disableTouchEvent: boolean; selectedDotColor: string } }>({});

  const fetchTasks = async () => {
    try {
      let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON: Task[] = JSON.parse(stringifiedTasks || '[]');

      let newHighlightedDates: { [date: string]: { marked: boolean; disableTouchEvent: boolean; selectedDotColor: string } } = {};
      tasksJSON.forEach(task => {
        const dateKey = moment(task.taskTime).format('YYYY-MM-DD');
        newHighlightedDates = {
          ...newHighlightedDates,
          [dateKey]: { marked: true, disableTouchEvent: false, selectedDotColor: 'orange' },
        };
      });

      setHighlightedDates(newHighlightedDates);
      setCalendarLoading(false);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const CalendarScreen = () => {
    const theme: any = useContext(themeContext);
    return (
      <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
        <View style={styles.imageContainer}>
          {
            (theme.theme == 'dark') ? <Image source={require('../logo.png')} style={styles.imageStyle} /> :
              <Image source={require('../timepalLogoBlue.png')} style={styles.imageStyle} />
          }
          <View style={styles.blankSpace1}></View>
        </View>
        {!calendarLoading && (
          <Calendar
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
            onDayPress={day => {
              setDate(new Date(day.timestamp).toString());
              navigation.navigate('TasksScreen');
            }}
            markedDates={highlightedDates}
            hideExtraDays={true}
          />
        )}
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
    const theme: any = useContext(themeContext);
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

      for (let i = 0; i < today_tasks.length - 1; i++) {
        for (let j = i + 1; j < today_tasks.length; j++) {
          if (new Date(today_tasks[i].taskTime) > new Date(today_tasks[j].taskTime)) {
            let aux = today_tasks[i];
            today_tasks[i] = today_tasks[j];
            today_tasks[j] = aux;
          }
        }
      }
      setTasks(today_tasks);

      setIsLoading(false);
    }

    const ScrollRef = useRef(null);

    const ShowTasks = () => {

      return tasks.map((task: any, index: any) => {
        if (isLoading) {
          return (
            <View key={index}>
              <Text key={index} style={textStyles.primaryTextStyle}>Loading...</Text>
            </View>
          );
        }
        else {
          return (
            <View key={index} style={styles.column}>
              <TaskContainer
                key={index}
                message={task.taskName}
                info={task.taskDescription}
                status={-1}
                timeInterval={task.taskTime}
                taskKey={task.key}
                endTimeString={task.taskEndTime}
                taskSubKey={task.subKey}
                completed={task.completed}
              />
            </View>
          )
        }

      }
      )
    }
    const hideTasks = () => {
      navigation.navigate('CalendarScreen');
    }

    const useFocusEffect = (isSelectionModeEnabled: () => boolean, disableSelectionMode: () => void) => {
      useEffect(() => {
        const onBackPress = () => {
          if (isSelectionModeEnabled()) {
            disableSelectionMode();
            return true;
          } else {
            return false;
          }
        };
    
        const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    
        return () => subscription.remove();
      }, [isSelectionModeEnabled, disableSelectionMode]);
    };


    extractTasks();
    return (
      <View style={[styles.backGround, { backgroundColor: theme.primary }]}>
        <GestureHandlerRootView>

          <ScrollView ref={ScrollRef} style={{ height: '100%', width: '100%' }}>

            <View style={styles.blankSpace10}></View>

            <View>
              <TouchableWithoutFeedback onPress={() => {
                hideTasks();
                fetchTasks();
              }}>
                <View style={styles.taskDetailsHeader}>
                  <Ionicons name='chevron-back' size={30} color={theme.accent} />
                </View>
              </TouchableWithoutFeedback><View style={{ justifyContent: "center", alignItems: "center" }}><View style={styles.blankSpace10} />
                <BannerAd
                  unitId={tasksScreenAdUnitId}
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






          </ScrollView>

        </GestureHandlerRootView>
      </View>
    );


  }

  return (

    <Stack.Navigator initialRouteName="CalendarScreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CalendarScreen" component={CalendarScreen} />
      <Stack.Screen name="TasksScreen" component={TasksScreen} />
    </Stack.Navigator>

  );
}
