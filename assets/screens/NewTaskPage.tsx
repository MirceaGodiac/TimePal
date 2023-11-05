import { Text, View, ScrollView, Image, TextInput, TouchableWithoutFeedback, Dimensions } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import React from 'react';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import colors from '../colors';
import { useGlobalUserDataContext, GlobalUserDataContext } from './MyGlobalContext';
import * as SQLite from 'expo-sqlite';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list'

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as PushNotifications from '../pushnotifications'

import { MaterialIcons } from '@expo/vector-icons';

import { Entypo } from '@expo/vector-icons';

import { FontAwesome5 } from '@expo/vector-icons';

import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function NewTaskPage() {
  
  // a global hook for screens (to automatically go to home screen when task is submitted)
  const { currentScreen, setCurrentScreen } = useGlobalUserDataContext();

  // just the task title text controller
  const [text, onChangeText] = useState('');

  // the task description text controller
  const [descriptionText, setDescriptionText] = useState('');

  // a boolean to indicate wether the user wants to make a recurrent task or a non recurrent one
  const [repeat, changeRepeat] = useState(false);

  // reference to global tasks list
  const [ tasks, setTasks ] = useState();

  // for the select time for task thing
  const [time, setTime] = useState(new Date());

  // for the days selected list
  const [selectedDays, setSelectedDays] = useState([]);

  const [repeatEvery, setRepeatEvery] = useState(0);

  const [repeatFor, setRepeatFor] = useState(0);

  const [addDescription, setAddDescription] = useState(false);

  // i dont think i need to comment for this but i think its self explanatory by the title of the hook name
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onChangeTime = (e: any, selectedTime: any) =>
  {
    setTime(selectedTime);
    setShowTimePicker(false);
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
    {key: 0 , value:'Sunday'},
    {key: 1, value:'Monday'},
    {key: 2 , value:'Tuesday'},
    {key: 3 , value:'Wednesday'},
    {key: 4 , value:'Thursday'},
    {key: 5 , value:'Friday'},
    {key: 6 , value:'Saturday'},
  ]

  const repeat2 = [
    {key: 1 , value:'Every week'},
    {key: 2 , value:'Every other week'},
    {key: 3 , value:'Every three weeks'},
    {key: 4 , value:'Every four weeks'},
    {key: 5 , value:'Every five weeks'},
  ]

  const repeat3 = [
    {key:'1', value:'A week', nrOfWeeks: 1},
    {key:'2', value:'2 weeks', nrOfWeeks: 2},
    {key:'3', value:'3 weeks', nrOfWeeks: 3},
    {key:'4', value:'4 weeks', nrOfWeeks: 4},
    {key:'5', value:'A month', nrOfWeeks: 5},
    {key:'6', value:'2 months', nrOfWeeks: 10},
    {key:'7', value:'3 months', nrOfWeeks: 15},
    {key:'8', value:'6 months', nrOfWeeks: 28},
    {key:'9', value:'A year', nrOfWeeks: 52},
  ]

  const addTask = async (tasksList: Array<{taskName: string, taskTime: string, taskDescription: string, key: number}>) => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    
    tasksList.forEach((task) => {
      tasksJSON.push(
      {
        taskName: task.taskName,
        taskTime: task.taskTime,
        taskDescription: task.taskDescription,
        key: task.key
      }
    )
    });
    
    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON))
    console.log("Set tasks to: " + JSON.stringify(tasksJSON));
    setTasks(tasksJSON);
    
    setCurrentScreen(0);
  }

  
  

  const scheduleTasks = async () => {
    if(text == "") {
      alert('Please give a name for your task, it really wants one!');
      return;
    }
    if(selectedDays.length == 0)
    {
      alert('Please choose when this task will happen ;)');
      return;
    }
    let current_key = Number(await AsyncStorage.getItem('@CurrentKey'));
    // first, get today's date
    const today_date = new Date();
    const sunday_date = new Date(today_date);
    
    
    // get the date of the sunday in this week
    while(sunday_date.getDay() != 0)
    {
      sunday_date.setDate(sunday_date.getDate() - 1);
    }
    setSelectedDays(selectedDays.sort((n1,n2) => n1 - n2));

    // then, cycle weeks until we get to the desired end spot
    for(var i = 0; i < repeat3[repeatFor - 1].nrOfWeeks; i += repeat2[repeatEvery - 1].key)
    {
      const tasksList = new Array<{taskName: string, taskTime: string, taskDescription: string, key: number}>;
      // we already have a list of date values, so we'll just do a foreach and create a task for each one

      // set the day to next sunday (except if its the first week being scheduled) and skip weeks (if it is selected)

      for(var j = 0; j < repeat2[repeatEvery - 1].key; j++)
      {
        // cycle weekdays
        while(sunday_date.getDay() != 0 && i != 0)
        {
          sunday_date.setDate(sunday_date.getDate() + 1);
        }
        // set it to monday for the loop to continue
        sunday_date.setDate(sunday_date.getDate() + 1);
      }

      // set it back to sunday
      sunday_date.setDate(sunday_date.getDate() - 1);
      
      
      
      selectedDays.forEach(async day => {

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
        tasksList.push({ taskName: text, taskTime: sunday_date.toString(), taskDescription: descriptionText, key: current_key });

        // Oh and schedule a notification for the task
        // Please work...
        console.log(sunday_date);
        PushNotifications.schedulePushNotification("TimePal", "In 15 minutes: " + text, sunday_date);

        console.log(tasksList);
      });
      await addTask(tasksList);
      // DONNEEE!

      //Now, set the key +1 for next tasks
    }
    await AsyncStorage.setItem("@CurrentKey", (current_key + 1).toString());
  }
  return (
    <View>
      <ScrollView>
      <View style={styles.imageContainer}>
        <Image source={require('../logo.jpeg')} style={styles.imageStyle} />
        <View style={styles.blankSpace1}></View>
        
      </View>
      <View>
        {
          (repeat) ? 
            <View style = {styles.repeatButtonsContainer}>
              <TouchableWithoutFeedback onPress={_changeRepeat}>
                <View style = {[styles.repeatWidgetButtonStyle, {
                    backgroundColor: colors.bottomNavigationBar,
                    borderTopLeftRadius: 10,
                    borderBottomLeftRadius: 10,  
                  }]}>
                <Text style = {{fontSize: 15, fontWeight: '300', color: colors.white, alignSelf: 'center'}}>Non-Repeating Task</Text>
                </View>
              </TouchableWithoutFeedback>
              <TouchableWithoutFeedback onPress={_changeRepeat}>
                <View style = {[styles.repeatWidgetButtonStyle, {
                    backgroundColor: colors.accent,
                      
                  }]}>
                  <Text style = {{fontSize: 15, fontWeight: '500', color: 'black', alignSelf: 'center'}}>Repeating Task</Text>
              </View>
              </TouchableWithoutFeedback>
              
            </View> : 
          <View style = {styles.repeatButtonsContainer}>
            <TouchableWithoutFeedback onPress={_changeRepeat}>
              <View style = {[styles.repeatWidgetButtonStyle, {
                    backgroundColor: colors.accent,
                     
                  }]}>
                <Text style = {{fontSize: 15, fontWeight: '500', color: 'black', alignSelf: 'center'}}>Non-Repeating Task</Text>
            </View>
            </TouchableWithoutFeedback>
            <TouchableWithoutFeedback onPress={_changeRepeat}>
              <View style = {[styles.repeatWidgetButtonStyle, {
                    backgroundColor: colors.bottomNavigationBar,
                    borderTopRightRadius: 10,
                    borderBottomRightRadius: 10,  
                  }]}>
              <Text style = {{fontSize: 15, fontWeight: '300', color: colors.white, alignSelf: 'center'}}>Repeating Task</Text>
              </View>
            </TouchableWithoutFeedback>
            
          </View>

        }
      </View>
      <View style={styles.blankSpace10}></View>
      
      <View style={styles.blankSpace1} />

      <TextInput
        style={styles.newTaskInputStyle}
        cursorColor={colors.white}
        placeholder="Give this misson a name!"
        placeholderTextColor={colors.white}
        keyboardType="default"
        selectionColor={colors.white}
        value={text}
        onChangeText={onChangeText}
      
      />

      <View style={styles.blankSpace1} />
      <View style={styles.blankSpace1}/>
      <View style={styles.blankSpace1}/>

      <View style={{marginHorizontal: 15}}>
        {(repeat) ? <View style={styles.column}>
          <View style={styles.blankSpace1}/>
          
          <View style={{
            flexDirection: "row",
            justifyContent: 'space-between',
            
          }}>
            <Text style={textStyles._secondaryTextStyle}>Days</Text>
            <MultipleSelectList 
              setSelected={(val: any) => setSelectedDays(val)} 
              data={days} 
              save="key"
              boxStyles={styles.dropdownStyle}
              inputStyles={textStyles.dropdownTextStyle}
              dropdownStyles={styles.dropdownStyle}
              dropdownTextStyles={textStyles.dropdownTextStyle}
              closeicon={<MaterialIcons name="cancel" size={24} color="white" />}
              checkBoxStyles={{backgroundColor: 'white'}}
            />
          </View>
          <View style={styles.blankSpace1}/>
          
          <View style={{
            flexDirection: "row",
            justifyContent: 'space-between',
          }}>
            <Text style={textStyles._secondaryTextStyle}>Repeat</Text>
            <SelectList 
              setSelected={(val: any) => setRepeatEvery(val)} 
              data={repeat2} 
              save="key"
              boxStyles={styles.dropdownStyle}
              inputStyles={textStyles.dropdownTextStyle}
              dropdownStyles={styles.dropdownStyle}
              dropdownTextStyles={textStyles.dropdownTextStyle}
              defaultOption={{key:'1', value:'Every week'}}
              closeicon={<MaterialIcons name="cancel" size={24} color="white" />}
            />
          </View>

          <View style={styles.blankSpace1}/>
          <View style={styles.blankSpace1}/>
          
          <View style={{
            flexDirection: "row",
            justifyContent: 'space-between',
          }}>
            <Text style={textStyles._secondaryTextStyle}>Repeat for:</Text>
            <SelectList 
              setSelected={(val: any) => setRepeatFor(val)} 
              data={repeat3} 
              save="key"
              boxStyles={styles.dropdownStyle}
              inputStyles={textStyles.dropdownTextStyle}
              dropdownStyles={styles.dropdownStyle}
              dropdownTextStyles={textStyles.dropdownTextStyle}
              defaultOption={{key:'1', value:'A week'}}
              closeicon={<MaterialIcons name="cancel" size={24} color="white" />}
              
            />
          </View>

          {
            showTimePicker && <DateTimePicker mode='time' value={time} onChange={onChangeTime}/>
          }
          
          <View style={styles.blankSpace1}></View>
          <TouchableWithoutFeedback onPress={_showTimePicker}>
            <View style={styles.taskTimeBox}>
              
                <AntDesign name='clockcircle' size={35} color={colors.accent}/>
            <View style={styles.blankSpace10}/>
              <Text style={textStyles._secondaryTextStyle}>Pick a time for your task!</Text>
            </View>
          </TouchableWithoutFeedback>
          
        </View> : 
        <View style = {styles.column}>
        
        <TouchableWithoutFeedback onPress={_showTimePicker}>
            <View style={styles.taskTimeBox}>
              
                <AntDesign name='clockcircle' size={35} color={colors.accent}/>
            <View style={styles.blankSpace10}/>
              <Text style={textStyles._secondaryTextStyle}>Pick a time for your task!</Text>
            </View>
          </TouchableWithoutFeedback>

          {
            showTimePicker && <DateTimePicker mode='time' value={time} onChange={onChangeTime}/>
          }

          

          <View style={styles.blankSpace1}/>
          <View style={styles.blankSpace1}/>
          <TouchableWithoutFeedback>
            <View style={styles.taskTimeBox}>
              
                <AntDesign name='calendar' size={35} color={colors.accent}/>
            <View style={styles.blankSpace10}/>
              <Text style={textStyles._secondaryTextStyle}>Pick a date for your task!</Text>
            </View>
          </TouchableWithoutFeedback>
          </View>
        }
        
      </View>      
      <View style={styles.blankSpace1}/>
      <View style={styles.blankSpace1}/>
      
      <View style={styles.newTaskSelectTimeButton}>
      <TouchableWithoutFeedback onPress={_setAddDescription}>
        <View style={styles.taskDetailsBox}>
          <Feather name='edit' size={31} color={colors.accent} />
        </View>
      </TouchableWithoutFeedback>
        
        <View style={styles.taskDetailsBox}>
          <Ionicons name='ios-location-sharp' size={35} color={colors.accent} />
        </View>
      <View style={styles.taskDetailsBox}>
          <Ionicons name='person-add' size={30} color={colors.accent} />
      </View>
    </View>
      
      {
        (addDescription) ? <TextInput
          style={styles.newTaskInputStyle}
          cursorColor={colors.white}
          placeholder="Tell your future self some details (or don't)"
          placeholderTextColor={colors.white}
          keyboardType="default"
          selectionColor={colors.white}
          value={descriptionText}
          onChangeText={setDescriptionText}
        /> : <View />
      }


      <View style={styles.blankSpace10}></View>
      <TouchableWithoutFeedback onPress={scheduleTasks}>
        <View style={styles.newTaskButton}> 
          <Text style={textStyles.startupButtonTextStyle}>
            Create task
          </Text>  
        </View>
      </TouchableWithoutFeedback>
      

    
      </ScrollView>
    </View>  
  );
}

