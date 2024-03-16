import { Text, View, ScrollView, Image, TextInput, TouchableWithoutFeedback, Dimensions, Switch, Alert } from 'react-native';
import { StyleSheet } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import React from 'react';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import colors from '../colors';
import { useGlobalUserDataContext, GlobalUserDataContext } from '../config/MyGlobalContext';
import * as SQLite from 'expo-sqlite';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TimerPickerModal } from "react-native-timer-picker";

import * as PushNotifications from '../pushnotifications'
import { schedulePushNotification } from '../pushnotifications';

import { MaterialIcons } from '@expo/vector-icons';

import { Entypo } from '@expo/vector-icons';

import { FontAwesome5 } from '@expo/vector-icons';

import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";

import themeContext from '../config/themeContext';

import MultiSelect from 'react-native-multiple-select';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { selectContactPhone } from 'react-native-select-contact';
import { PermissionsAndroid, Platform } from 'react-native';
import { Divider } from 'react-native-paper';
import moment from 'moment';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const requestNotificationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      {
        title: 'Allow Timepal to post notifications?',
        message:
          'We need this permition to be able to' +
          'remind you when your tasks are due!',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
  } catch (err) {
    console.warn(err);
  }
};


type RootStackParamList = {
  Home: undefined;
  Calendar: undefined;
  NewTask: undefined;
  Backups: undefined;
  Settings: undefined;
}

type Props = NativeStackScreenProps<RootStackParamList, 'NewTask'>;

export default function NewTaskPage({ route, navigation }: Props) {
  const theme: any = useContext(themeContext);

  // just the task title text controller
  const [text, onChangeText] = useState('');

  // the task description text controller
  const [descriptionText, setDescriptionText] = useState('');

  // a boolean to indicate wether the user wants to make a recurrent task or a non recurrent one
  const [repeat, changeRepeat] = useState(false);

  // reference to global tasks list
  const [tasks, setTasks] = useState();

  // for the select time for task thing
  const [time, setTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());

  const [date, setDate] = useState(new Date());

  // for the days selected list
  const [selectedDays, setSelectedDays] = useState([]);

  const [repeatEvery, setRepeatEvery] = useState(0);

  const [repeatFor, setRepeatFor] = useState(0);

  const [addDescription, setAddDescription] = useState(false);

  // i dont think i need to comment for this but i think its self explanatory by the title of the hook name
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [timeMode, setTimeMode] = useState('Select a time');
  const [dateMode, setDateMode] = useState('Select a date');

  const [hasEndDate, setHasEndDate] = useState(false);

  const [showDurationPicker, setShowDurationPicker] = useState(false);

  const [selectedDuration, setSelectedDuration] = useState(0);

  const onChangeTime = (e: any, selectedTime: any) => {
    setTime(selectedTime);
    setShowTimePicker(false);
    setTimeMode(moment(selectedTime).format('HH:mm'));
  }

  const onChangeDate = (e: any, selectedDate: any) => {
    setDate(selectedDate);
    setShowDatePicker(false);
    setDateMode(selectedDate.getFullYear().toString() + ' / ' + months[selectedDate.getMonth()] + ' / ' + selectedDate.getDate().toString());
  }

  const onChangeEndTime = (e: any, selectedTime: any) => {
    setEndTime(selectedTime);
    setShowEndTimePicker(false);
  }

  const showDateMode = () => {
    setShowDatePicker(true);
  }

  const _changeRepeat = () => {
    changeRepeat(!repeat);
  }

  const _showTimePicker = () => {
    setShowTimePicker(true);
  }

  const _setAddDescription = () => {
    setAddDescription(!addDescription);
  }

  const days = [
    { key: 0, value: 'Sunday' },
    { key: 1, value: 'Monday' },
    { key: 2, value: 'Tuesday' },
    { key: 3, value: 'Wednesday' },
    { key: 4, value: 'Thursday' },
    { key: 5, value: 'Friday' },
    { key: 6, value: 'Saturday' },
  ]

  const repeat2 = [
    { key: 1, value: 'Weekly' },
    { key: 2, value: 'Every other week' },
    { key: 3, value: 'Every three weeks' },
    { key: 4, value: 'Monthly' }
  ]

  const repeat3 = [
    { key: '1', value: 'A week', nrOfWeeks: 1 },
    { key: '2', value: '2 weeks', nrOfWeeks: 2 },
    { key: '3', value: '3 weeks', nrOfWeeks: 3 },
    { key: '4', value: '4 weeks', nrOfWeeks: 4 },
    { key: '5', value: 'A month', nrOfWeeks: 5 },
    { key: '6', value: '2 months', nrOfWeeks: 10 },
    { key: '7', value: '3 months', nrOfWeeks: 15 },
    { key: '8', value: '6 months', nrOfWeeks: 28 },
    { key: '9', value: 'A year', nrOfWeeks: 52 },
  ]

  const addTask = async (tasksList: Array<{ taskName: string, taskTime: string, taskEndTime: string, taskDescription: string, key: number, subKey: number, completed: boolean }>) => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');

    tasksList.forEach((task) => {
      tasksJSON.push(
        {
          taskName: task.taskName,
          taskTime: task.taskTime,
          taskEndTime: task.taskEndTime,
          taskDescription: task.taskDescription,
          key: task.key,
          subKey: task.subKey,
          completed: task.completed
        }
      )
    });
    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON))
    console.log("Set tasks to: " + JSON.stringify(tasksJSON));
    setTasks(tasksJSON);
  }

  async function scheduleTasks() {
    let taskOverlapping = false;

    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');

    function dateRangeOverlaps(a_start: Date, a_end: Date, b_start: Date, b_end: Date): boolean {
      if (a_start <= b_start && b_start <= a_end)
        return true; // b starts in a
      if (a_start <= b_end && b_end <= a_end)
        return true; // b ends in a
      if (b_start < a_start && a_end < b_end)
        return true; // a in b

      return false;
    }

    // Function to check if a task overlaps with other tasks
    function isTaskOverlapping() {

      if (selectedDuration == 0) return false;/// TODO implement non duration tasks overlap detection

      let complete_date = date;
      complete_date.setHours(time.getHours());
      complete_date.setMinutes(time.getMinutes());
      endTime.setFullYear(date.getFullYear());
      endTime.setMonth(date.getMonth());
      endTime.setDate(date.getDate());
      console.log("Complete date: " + complete_date + " and complete end date: " + endTime);

      for (let task of tasksJSON) {
        if (task.taskEndTime != 'no_end_date') {
          /// we have an end date, so let's compare
          if (dateRangeOverlaps(complete_date, endTime, new Date(task.taskTime), new Date(task.taskEndTime))) {
            return true;
          }
        }
      }
      return false;
    }



    let scheduleNotification = await AsyncStorage.getItem('@ShowNotifications') || 'true';
    if (await AsyncStorage.getItem("@ShowNotifications") === 'true')
      await requestNotificationPermission();
    if (text == "") {
      alert('Please give a name for your task, it really wants one!');
      return;
    }
    if (selectedDays.length == 0) {
      alert('Please choose when this task will happen ;)');
      return;
    }
    let current_key = Number(await AsyncStorage.getItem('@CurrentKey') || '0');
    let current_sub_key = Number(await AsyncStorage.getItem('@SubKey') || '0');
    // first, get today's date
    const today_date = new Date();
    const sunday_date = new Date();


    // get the date of the sunday in this week
    while (sunday_date.getDay() != 0) {
      sunday_date.setDate(sunday_date.getDate() - 1);
    }
    setSelectedDays(selectedDays.sort((n1, n2) => n1 - n2));

    let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '15');


    // then, cycle weeks until we get to the desired end spot
    for (var i = 0; i < repeat3[repeatFor - 1].nrOfWeeks; i += repeat2[repeatEvery - 1].key) {
      const tasksList = new Array<{ taskName: string; taskTime: string; taskEndTime: string, taskDescription: string; key: number; subKey: number; completed: boolean }>;


      selectedDays.forEach(async (day) => {

        // get a Date() object for the given date of the week
        while (sunday_date.getDay() != day) {
          sunday_date.setDate(sunday_date.getDate() + 1);
        }

        // set the time to the selected one

        sunday_date.setHours(time.getHours());
        sunday_date.setMinutes(time.getMinutes());

        // Alright, we have a date for a task, yaay!

        /// check that the date does not overlap

        // then, create the task!
        // ima log it for now cuz I gotta make sure it work
        console.log("added task: " + text + " on time: " + sunday_date.getFullYear() + " / " + sunday_date.getDate() + " / " + days[sunday_date.getDay()].value);
        // then, finally, add the task to the memory!!!!!
        let endTimeString = (hasEndDate) ? endTime.toString() : 'no_end_date';

        /// check if task overlaps or anything
        /// check only if the user hasn't said that he wants to proceed


        tasksList.push({ taskName: text, taskTime: sunday_date.toString(), taskEndTime: endTimeString, taskDescription: descriptionText, key: current_key, subKey: current_sub_key, completed: false });

        // Oh and schedule a notification for the task
        // Please work...
        console.log(sunday_date);
        let TimeText = time.getHours() + " " + time.getMinutes();
        if (descriptionText != '') {
          TimeText = TimeText + " to " + endTime.getHours() + endTime.getMinutes();
        }

        if (scheduleNotification === 'true') {
          console.log('scheduled notification');
          let timeString = "At " + new Date(tasksJSON[i].taskTime).getHours().toString() + " : " + new Date(tasksJSON[i].taskTime).getMinutes().toString();
          let date = new Date(tasksJSON[i].taskTime);
          await PushNotifications.schedulePushNotification(tasksJSON[i].taskName, timeString, date, { taskSubKey: tasksJSON[i].subKey }, tasksJSON[i].subKey, notice)
        }
        current_sub_key++;
        console.log(tasksList);
      });
      await addTask(tasksList);
      // DONNEEE!

      // we already have a list of date values, so we'll just do a foreach and create a task for each one
      // set the day to next sunday (except if its the first week being scheduled) and skip weeks (if it is selected)

      if (repeat2[repeatEvery - 1].key == 0) {
        /// set it for next week's sunday
        if (sunday_date.getDay() == 0) sunday_date.setDate(sunday_date.getDate() + 1);
        while (sunday_date.getDay() != 0) {
          sunday_date.setDate(sunday_date.getDate() + 1);
        }
      }
      else {
        if (sunday_date.getDay() == 0) sunday_date.setDate(sunday_date.getDate() + 1);
        for (var j = 0; j < repeat2[repeatEvery - 1].key; j++) {
          // cycle weekdays
          while (sunday_date.getDay() != 0) {
            sunday_date.setDate(sunday_date.getDate() + 1);
          }
          // set it to monday for the loop to continue
          sunday_date.setDate(sunday_date.getDate() + 1);
        }
        // set it back to sunday
        sunday_date.setDate(sunday_date.getDate() - 1);
      }


    }
    //Now, set the key +1 for next tasks
    await AsyncStorage.setItem("@CurrentKey", (current_key + 1).toString());
    await AsyncStorage.setItem("@SubKey", (current_sub_key).toString());
    alert('Task Created Succesfully')
    navigation.navigate('Home');
  }

  async function ScheduleOneTimeTask() {
    if (text == "") {
      alert('Please give a name for your task, it really wants one!');
      return;
    }

    let scheduleNotification = await AsyncStorage.getItem('@ShowNotifications') || 'true';
    let current_key = Number(await AsyncStorage.getItem('@CurrentKey') || '0');
    let current_sub_key = Number(await AsyncStorage.getItem('@SubKey') || '0');
    let complete_date = date;
    complete_date.setHours(time.getHours());
    complete_date.setMinutes(time.getMinutes());

    let complete_end_date = date;
    complete_end_date.setHours(endTime.getHours());
    complete_end_date.setMinutes(endTime.getMinutes());
    let endTimeString = (hasEndDate) ? complete_end_date.toString() : 'no_end_date';

    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');

    function dateRangeOverlaps(a_start: Date, a_end: Date, b_start: Date, b_end: Date): boolean {
      if (a_start <= b_start && b_start <= a_end)
        return true; // b starts in a
      if (a_start <= b_end && b_end <= a_end)
        return true; // b ends in a
      if (b_start < a_start && a_end < b_end)
        return true; // a in b

      return false;
    }

    // Function to check if a task overlaps with other tasks
    function isTaskOverlapping() {
      let complete_date = date;

      complete_date.setHours(time.getHours());
      complete_date.setMinutes(time.getMinutes());
      if (selectedDuration == 0) return false;/// TODO implement non duration tasks overlap detection


      let complete_end_date = (selectedDuration != 0) ? new Date(endTime) : complete_date
      complete_end_date.setFullYear(date.getFullYear());
      complete_end_date.setMonth(date.getMonth());
      complete_end_date.setDate(date.getDate());
      console.log("Complete date: " + complete_date + " and complete end date: " + complete_end_date);

      for (let task of tasksJSON) {
        if (task.taskEndTime != 'no_end_date') {
          /// we have an end date, so let's compare
          if (dateRangeOverlaps(complete_date, complete_end_date, new Date(task.taskTime), new Date(task.taskEndTime))) {
            return true;
          }
        }

      }
      return false;
    }

    if (isTaskOverlapping()) {
      const userResponse = await new Promise((resolve) => {
        Alert.alert(
          'Oops!',
          'It seems that this task overlaps with another one, do you wish to proceed anyway?',
          [
            {
              text: 'Cancel',
              onPress: () => resolve(false), // Resolves with false if 'Cancel' is pressed
              style: 'cancel',
            },
            {
              text: 'Continue anyway',
              onPress: () => resolve(true), // Resolves with true if 'Continue anyway' is pressed
              style: 'destructive',
            },
          ],
        );
      });

      if (!userResponse) {
        return; // Return without further execution
      }
    }

    let task = { taskName: text, taskTime: complete_date.toString(), taskEndTime: endTimeString, taskDescription: descriptionText, key: current_key, subKey: current_sub_key, completed: false };
    let TimeText = time.getHours() + " : " + time.getMinutes();
    if (descriptionText != '') {
      TimeText = TimeText + " to " + endTime.getHours() + endTime.getMinutes();
    }



    if (scheduleNotification === 'true') {
      console.log('scheduled notification');
      let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '15');
      let timeString = "At " + new Date(tasksJSON[current_sub_key].taskTime).getHours().toString() + " : " + new Date(tasksJSON[current_sub_key].taskTime).getMinutes().toString();
      let date = new Date(tasksJSON[current_sub_key].taskTime);
      await PushNotifications.schedulePushNotification(tasksJSON[current_sub_key].taskName, timeString , date, { taskSubKey: tasksJSON[current_sub_key].subKey }, tasksJSON[current_sub_key].subKey, notice)
    }


    await addTask([task]);
    console.log("complete date: " + complete_date);
    await AsyncStorage.setItem("@CurrentKey", (current_key + 1).toString());
    await AsyncStorage.setItem("@SubKey", (current_sub_key + 1).toString());
    alert('Task Created Succesfully')
    navigation.navigate('Home');
  }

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
          {
            (repeat) ?
              <View style={[styles.repeatButtonsContainer, { backgroundColor: theme.bottomNavigationBar }]}>
                <TouchableWithoutFeedback onPress={_changeRepeat}>
                  <View style={[styles.repeatWidgetButtonStyle, {
                    backgroundColor: theme.bottomNavigationBar,
                    borderTopLeftRadius: 10,
                    borderBottomLeftRadius: 10,
                  }]}>
                    <Text style={{ fontSize: 15, fontWeight: '300', color: theme.text, alignSelf: 'center' }}>One Time Task</Text>
                  </View>
                </TouchableWithoutFeedback>
                <TouchableWithoutFeedback onPress={_changeRepeat}>
                  <View style={[styles.repeatWidgetButtonStyle, {
                    backgroundColor: theme.accent,

                  }]}>
                    <Text style={{ fontSize: 15, fontWeight: '500', color: 'black', alignSelf: 'center' }}>Repeating Task</Text>
                  </View>
                </TouchableWithoutFeedback>

              </View> :
              <View style={[styles.repeatButtonsContainer, { backgroundColor: theme.bottomNavigationBar }]}>
                <TouchableWithoutFeedback onPress={_changeRepeat}>
                  <View style={[styles.repeatWidgetButtonStyle, {
                    backgroundColor: theme.accent,

                  }]}>
                    <Text style={{ fontSize: 15, fontWeight: '500', color: 'black', alignSelf: 'center' }}>One Time Task</Text>
                  </View>
                </TouchableWithoutFeedback>
                <TouchableWithoutFeedback onPress={_changeRepeat}>
                  <View style={[styles.repeatWidgetButtonStyle, {
                    backgroundColor: theme.bottomNavigationBar,
                    borderTopRightRadius: 10,
                    borderBottomRightRadius: 10,
                  }]}>
                    <Text style={{ fontSize: 15, fontWeight: '300', color: theme.text, alignSelf: 'center' }}>Repeating Task</Text>
                  </View>
                </TouchableWithoutFeedback>

              </View>

          }
        </View>
        <View style={styles.blankSpace10}></View>

        <View style={styles.blankSpace1} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
          <MaterialIcons name="title" size={35} color={theme.accent} />
          <View style={{ height: '100%' }}>
            <TextInput
              style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text, width: screenWidth * (0.7) }]}
              cursorColor={theme.text}
              placeholder="Give this mission a name!"
              placeholderTextColor={theme.text}
              keyboardType="default"
              selectionColor={colors.white}
              value={text}
              onChangeText={onChangeText}
            />
            <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />
          </View>
        </View>

        <Divider style={{ marginHorizontal: 20, backgroundColor: theme.grey, marginVertical: 20 }} />

        <View >
          {(repeat) ? <View style={styles.column}>
            <View style={styles.blankSpace1} />

            <View style={{
              flexDirection: "row",
              justifyContent: 'space-between',
              marginHorizontal: 15
            }}>
              <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>Days:</Text>
              <MultipleSelectList
                setSelected={(val: any) => setSelectedDays(val)}
                data={days}
                save="key"
                boxStyles={styles.dropdownStyle}
                inputStyles={{ color: theme.text }}
                dropdownStyles={styles.dropdownStyle}
                dropdownTextStyles={{ color: theme.text }}
                checkBoxStyles={{ backgroundColor: 'white' }}
                search={false}
                arrowicon={<MaterialIcons name="keyboard-arrow-down" size={24} color={theme.text} />}
              />
            </View>
            <View style={styles.blankSpace1} />

            <View style={{
              flexDirection: "row",
              justifyContent: 'space-between',
              marginHorizontal: 15
            }}>
              <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>Repeat:</Text>
              <SelectList
                setSelected={(val: any) => setRepeatEvery(val)}
                data={repeat2}
                save="key"
                boxStyles={styles.dropdownStyle}
                inputStyles={{ color: theme.text }}
                dropdownStyles={styles.dropdownStyle}
                dropdownTextStyles={{ color: theme.text }}
                defaultOption={{ key: '1', value: 'Weekly' }}
                search={false}
                arrowicon={<MaterialIcons name="keyboard-arrow-down" size={24} color={theme.text} />}

              />
            </View>

            <View style={styles.blankSpace1} />
            <View style={styles.blankSpace1} />

            <View style={{
              flexDirection: "row",
              justifyContent: 'space-between',
              marginHorizontal: 15
            }}>
              <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>Ends in:</Text>
              <SelectList
                setSelected={(val: any) => setRepeatFor(val)}
                data={repeat3}
                save="key"
                boxStyles={styles.dropdownStyle}
                inputStyles={{ color: theme.text }}
                dropdownStyles={styles.dropdownStyle}
                dropdownTextStyles={{ color: theme.text }}
                defaultOption={{ key: '1', value: 'A week' }}
                search={false}
                arrowicon={<MaterialIcons name="keyboard-arrow-down" size={24} color={theme.text} />}

              />
            </View>

            {
              showTimePicker && <DateTimePicker mode='time' display='spinner' value={time} onChange={onChangeTime} />
            }

            {
              showEndTimePicker && <DateTimePicker mode='time' display='spinner' value={endTime} onChange={onChangeEndTime} />
            }

            <Divider style={{ marginHorizontal: 20, backgroundColor: theme.grey, marginVertical: 20 }} />
            <TouchableWithoutFeedback onPress={_showTimePicker}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                <AntDesign name='clockcircle' size={35} color={theme.accent} />
                <View style={{ height: '100%', flexDirection: 'column', }}>
                  <Text style={{ color: theme.text, alignSelf: 'flex-start', marginVertical: 5 }}>
                    {timeMode}
                  </Text>
                  <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />
                </View>
              </View>
            </TouchableWithoutFeedback>
            <View style={styles.blankSpace1}></View>

          </View> :
            <View>
              <TouchableWithoutFeedback onPress={_showTimePicker}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                  <AntDesign name='clockcircle' size={35} color={theme.accent} />
                  <View style={{ height: '100%', flexDirection: 'column', }}>
                    <Text style={{ color: theme.text, alignSelf: 'flex-start', marginVertical: 5 }}>
                      {timeMode}
                    </Text>
                    <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />
                  </View>
                </View>
              </TouchableWithoutFeedback>
              <Divider style={{ marginHorizontal: 20, backgroundColor: theme.grey, marginVertical: 20 }} />
              {
                showTimePicker && <DateTimePicker mode='time' display='spinner' value={time} onChange={onChangeTime} />
              }

              {
                showEndTimePicker && <DateTimePicker mode='time' display='spinner' value={endTime} onChange={onChangeEndTime} />
              }

              {
                showDatePicker && <DateTimePicker mode='date' display='calendar' value={date} onChange={onChangeDate} />
              }


              <TouchableWithoutFeedback onPress={showDateMode}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>

                  <AntDesign name='calendar' size={35} color={theme.accent} />
                  <View style={{ height: '100%', flexDirection: 'column' }}>
                    <Text style={{ color: theme.text, alignSelf: 'flex-start', marginVertical: 5 }}>
                      {dateMode}
                    </Text>

                    <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />

                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          }

        </View>
        <Divider style={{ marginHorizontal: 20, backgroundColor: theme.grey, marginVertical: 20 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
          <TouchableWithoutFeedback onPress={_setAddDescription}>
            <Feather name='edit' size={35} color={theme.accent} />
          </TouchableWithoutFeedback>
          <View style={{ height: '100%' }}>
            <TextInput
              style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text, width: screenWidth * (0.7) }]}
              cursorColor={theme.text}
              placeholder="Add Notes (or don't)"
              placeholderTextColor={theme.text}
              keyboardType="default"
              selectionColor={colors.white}
              value={descriptionText}
              onChangeText={setDescriptionText}

            />
            <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />

          </View>
        </View>


        <View style={{ flex: 1, padding: 10, flexDirection: 'row', justifyContent: 'flex-start', paddingTop: 20 }}>
          <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>Duration</Text>
        </View>
        <View style={styles2.newTaskSelectTimeButtonContainer}>
          <TouchableWithoutFeedback
            onPress={() => {
              setSelectedDuration(0);
              setHasEndDate(false);
            }}
            style={styles.newTaskSelectTimeButton}>
            <View
              style={[
                styles2.newTaskSelectTimeButtonInner,
                { backgroundColor: selectedDuration === 0 ? theme.accent : theme.bottomNavigationBar },
              ]}>
              <Text style={styles2.newTaskSelectTimeButtonText}>None</Text>
            </View>
          </TouchableWithoutFeedback>

          <TouchableWithoutFeedback
            onPress={() => {
              setSelectedDuration(1);
              let _endTime = new Date(time);
              _endTime.setMinutes(_endTime.getMinutes() + 30);
              setEndTime(_endTime);
              setHasEndDate(true);
            }}
            style={styles.newTaskSelectTimeButton}>
            <View
              style={[
                styles2.newTaskSelectTimeButtonInner,
                { backgroundColor: selectedDuration === 1 ? theme.accent : theme.bottomNavigationBar },
              ]}>
              <Text style={styles2.newTaskSelectTimeButtonText}>30 Min</Text>
            </View>
          </TouchableWithoutFeedback>

          <TouchableWithoutFeedback
            onPress={() => {
              setSelectedDuration(2);
              let _endTime = new Date(time);
              _endTime.setHours(_endTime.getHours() + 1);
              setEndTime(_endTime);
              setHasEndDate(true);
            }}
            style={styles.newTaskSelectTimeButton}>
            <View
              style={[
                styles2.newTaskSelectTimeButtonInner,
                { backgroundColor: selectedDuration === 2 ? theme.accent : theme.bottomNavigationBar },
              ]}>
              <Text style={styles2.newTaskSelectTimeButtonText}>60 Min</Text>
            </View>
          </TouchableWithoutFeedback>

          <TouchableWithoutFeedback
            onPress={() => {
              setShowDurationPicker(!showDurationPicker);
              setSelectedDuration(3);
              setHasEndDate(true);
            }}
            style={styles.newTaskSelectTimeButton}>
            <View
              style={[
                styles2.newTaskSelectTimeButtonInner,
                { backgroundColor: selectedDuration === 3 ? theme.accent : theme.bottomNavigationBar },
              ]}>
              <Text style={styles2.newTaskSelectTimeButtonText}>Custom</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>


        <TimerPickerModal
          visible={showDurationPicker}
          setIsVisible={setShowDurationPicker}
          onConfirm={(pickedDuration) => {
            let _endTime = new Date(time);
            _endTime.setHours(_endTime.getHours() + pickedDuration.hours);
            _endTime.setMinutes(_endTime.getMinutes() + pickedDuration.minutes);
            setEndTime(_endTime);
            setShowDurationPicker(false);
          }}
          modalTitle="Pick Duration"
          onCancel={() => setShowDurationPicker(false)}
          closeOnOverlayPress
          styles={{
            theme: theme.theme,
          }}
          hideSeconds={true}
        />



        <View style={styles.blankSpace1} />
        <View style={styles.blankSpace1} />
        <View style={styles.blankSpace1} />
        <TouchableWithoutFeedback onPress={(repeat) ? scheduleTasks : ScheduleOneTimeTask} >
          <View style={[styles.newTaskButton, { backgroundColor: theme.accent }]}>
            <Text style={textStyles.startupButtonTextStyle}>
              Create task
            </Text>
          </View>
        </TouchableWithoutFeedback>

        <View style={styles.blankSpace10} />
        <View style={styles.blankSpace10} />
        <View style={styles.blankSpace10} />
        <View style={styles.blankSpace10} />
      </ScrollView>
    </View>
  );
}

const styles2 = StyleSheet.create({
  newTaskSelectTimeButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10, // Adjust as needed
  },
  newTaskSelectTimeButton: {
    flex: 1,
    marginHorizontal: 5, // Adjust as needed
  },
  newTaskSelectTimeButtonInner: {
    padding: 15,
    borderRadius: 10,
  },
  newTaskSelectTimeButtonText: {
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center', // Centers text horizontally
  },
});
