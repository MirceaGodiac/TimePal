import { Text, View, ScrollView, Image, TextInput, TouchableWithoutFeedback, Dimensions, Switch, Alert } from 'react-native';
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

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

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

  const [timeMode, setTimeMode] = useState('Pick a time for your task');
  const [dateMode, setDateMode] = useState('Pick a date for your task');
  const [endTimeMode, setEndTimeMode] = useState('Pick an end time for your task!');

  const [hasEndDate, setHasEndDate] = useState(false);

  const [showDurationPicker, setShowDurationPicker] = useState(false);

  const [duration, setDuration] = useState({ hours: 0, minutes: 0 })

  const [selectedDuration, setSelectedDuration] = useState(0);

  const toggleSwitch = () => {
    setHasEndDate(previousState => !previousState);
    setSelectedDuration(0);
    let _endTime = new Date(time);
    _endTime.setMinutes(_endTime.getMinutes() + 10);
    setEndTime(_endTime);
  }

  const onChangeTime = (e: any, selectedTime: any) => {
    setTime(selectedTime);
    setShowTimePicker(false);
    setTimeMode(selectedTime.getHours().toString() + " : " + selectedTime.getMinutes().toString());
  }

  const onChangeDate = (e: any, selectedDate: any) => {
    setDate(selectedDate);
    setShowDatePicker(false);
    setDateMode(selectedDate.getFullYear().toString() + ' / ' + months[selectedDate.getMonth()] + ' / ' + selectedDate.getDate().toString());

  }

  const onChangeEndTime = (e: any, selectedTime: any) => {
    setEndTime(selectedTime);
    setShowEndTimePicker(false);
    setEndTimeMode(selectedTime.getHours().toString() + " : " + selectedTime.getMinutes().toString());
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

  const _showEndTimePicker = () => {
    setShowEndTimePicker(true);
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
    { key: 3, value: 'Every three weeks'},
    { key: 4, value: 'Monthly'}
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
    const sunday_date = new Date(today_date);


    // get the date of the sunday in this week
    while (sunday_date.getDay() != 0) {
      sunday_date.setDate(sunday_date.getDate() - 1);
    }
    setSelectedDays(selectedDays.sort((n1, n2) => n1 - n2));

    // then, cycle weeks until we get to the desired end spot
    for (var i = 0; i < repeat3[repeatFor - 1].nrOfWeeks; i += repeat2[repeatEvery - 1].key) {
      const tasksList = new Array<{ taskName: string; taskTime: string; taskEndTime: string, taskDescription: string; key: number; subKey: number; completed: boolean }>;
      // we already have a list of date values, so we'll just do a foreach and create a task for each one
      // set the day to next sunday (except if its the first week being scheduled) and skip weeks (if it is selected)
      for (var j = 0; j < repeat2[repeatEvery - 1].key; j++) {
        // cycle weekdays
        while (sunday_date.getDay() != 0 && i != 0) {
          sunday_date.setDate(sunday_date.getDate() + 1);
        }
        // set it to monday for the loop to continue
        sunday_date.setDate(sunday_date.getDate() + 1);
      }

      // set it back to sunday
      sunday_date.setDate(sunday_date.getDate() - 1);



      selectedDays.forEach(async (day) => {

        // get a Date() object for the given date of the week
        while (sunday_date.getDay() != day) {
          sunday_date.setDate(sunday_date.getDate() + 1);
        }
        // set the time to the selected one
        sunday_date.setHours(time.getHours());
        sunday_date.setMinutes(time.getMinutes());

        // Alright, we have a date for a task, yaay!
        // then, create the task!
        // ima log it for now cuz I gotta make sure it work
        console.log("added task: " + text + " on time: " + sunday_date.getFullYear() + " / " + sunday_date.getDate() + " / " + days[sunday_date.getDay()].value);
        // then, finally, add the task to the memory!!!!!
        let endTimeString = (hasEndDate) ? endTime.toString() : 'no_end_date';
        tasksList.push({ taskName: text, taskTime: sunday_date.toString(), taskEndTime: endTimeString, taskDescription: descriptionText, key: current_key, subKey: current_sub_key, completed: false });

        // Oh and schedule a notification for the task
        // Please work...
        console.log(sunday_date);
        let TimeText = time.getHours() + " " + time.getMinutes();
        if (descriptionText != '') {
          TimeText = TimeText + " to " + endTime.getHours() + endTime.getMinutes();
        }
        let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '0');
        PushNotifications.schedulePushNotification("TimePal", text, sunday_date, { taskSubKey: current_sub_key }, current_sub_key, notice);
        current_sub_key++;
        console.log(tasksList);
      });
      await addTask(tasksList);
      // DONNEEE!
      //Now, set the key +1 for next tasks
    }
    await AsyncStorage.setItem("@CurrentKey", (current_key + 1).toString());
    await AsyncStorage.setItem("@SubKey", (current_sub_key).toString());
    alert('Task Created Succesfully')
    navigation.navigate('Home');
  }

  async function ScheduleOneTimeTask() {
    let current_key = Number(await AsyncStorage.getItem('@CurrentKey') || '0');
    let current_sub_key = Number(await AsyncStorage.getItem('@SubKey') || '0');
    let complete_date = date;
    complete_date.setHours(time.getHours());
    complete_date.setMinutes(time.getMinutes());
    let endTimeString = (hasEndDate) ? endTime.toString() : 'no_end_date';
    let task = { taskName: text, taskTime: complete_date.toString(), taskEndTime: endTimeString, taskDescription: descriptionText, key: current_key, subKey: current_sub_key, completed: false };
    let TimeText = time.getHours() + " : " + time.getMinutes();
    if (descriptionText != '') {
      TimeText = TimeText + " to " + endTime.getHours() + endTime.getMinutes();
    }
    let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '0');
    schedulePushNotification("TimePal", "In 15 minutes: " + text, complete_date, { taskSubKey: current_sub_key }, current_sub_key, notice);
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
              <Image source={require('../logoWhite.png')} style={styles.imageStyle} />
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
              style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text }]}
              cursorColor={theme.text}
              placeholder="Give this mission a name"
              placeholderTextColor={theme.text}
              keyboardType="default"
              selectionColor={colors.white}
              value={text}
              onChangeText={onChangeText}

            />
            <View style={{ width: screenWidth * (0.7), backgroundColor: theme.accent, height: 1 }} />

          </View>
        </View>

        <Divider style={{ marginHorizontal: 20, backgroundColor: theme.accent, marginVertical: 20 }} />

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
                defaultOption={{ key: '1', value: 'Every week' }}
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

            <Divider style={{ marginHorizontal: 20, backgroundColor: theme.accent, marginVertical: 20 }} />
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
              <Divider style={{ marginHorizontal: 20, backgroundColor: theme.accent, marginVertical: 20 }} />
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
        <Divider style={{ marginHorizontal: 20, backgroundColor: theme.accent, marginVertical: 20 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
          <TouchableWithoutFeedback onPress={_setAddDescription}>
            <Feather name='edit' size={35} color={theme.accent} />
          </TouchableWithoutFeedback>
          <View style={{ height: '100%' }}>
            <TextInput
              style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text }]}
              cursorColor={theme.text}
              placeholder="Tell your future self some details"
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
                <View style={styles.newTaskSelectTimeButton}>
                    <TouchableWithoutFeedback onPress={() => {
                        setSelectedDuration(0);
                        setHasEndDate(false);
                    }}>
                        <View style={{ backgroundColor: (selectedDuration == 0) ? theme.accent : theme.bottomNavigationBar, padding: 15, borderRadius: 10 }}>
                            <Text style={{ color: colors.white, fontWeight: '600' }}>
                                None
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>

                    <TouchableWithoutFeedback onPress={() => {
                        setSelectedDuration(1);
                        let _endTime = new Date(time);
                        _endTime.setMinutes(_endTime.getMinutes() + 30);
                        setEndTime(_endTime);
                    }}>
                        <View style={{ backgroundColor: (selectedDuration == 1) ? theme.accent : theme.bottomNavigationBar, padding: 15, borderRadius: 10 }}>
                            <Text style={{ color: colors.white, fontWeight: '600' }}>
                                30 Min
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>
                    <TouchableWithoutFeedback onPress={() => {
                        setSelectedDuration(2);
                        let _endTime = new Date(time);
                        _endTime.setHours(_endTime.getHours() + 1);
                        setEndTime(_endTime);
                    }}>
                        <View style={{ backgroundColor: (selectedDuration == 2) ? theme.accent : theme.bottomNavigationBar, padding: 15, borderRadius: 10 }}>
                            <Text style={{ color: colors.white, fontWeight: '600' }}>
                                60 Min
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>
                    <TouchableWithoutFeedback onPress={() => {
                        setShowDurationPicker(!showDurationPicker);
                        setSelectedDuration(3);
                    }}>
                        <View style={{ backgroundColor: (selectedDuration == 3) ? theme.accent : theme.bottomNavigationBar, padding: 15, borderRadius: 10 }}>
                            <Text style={{ color: colors.white, fontWeight: '600' }}>
                                Custom
                            </Text>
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

