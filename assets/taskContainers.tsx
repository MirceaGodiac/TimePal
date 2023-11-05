import { Text, View, ScrollView, Touchable, TouchableWithoutFeedback, Alert, Dimensions, } from 'react-native';
import styles from './styles';
import textStyles from './textstyles';
import colors from './colors';
import React, { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';
import { GestureHandlerRootView, PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

type taskContainerBoxProps = {
    timeInterval: string,
    message: string,
    info: string,
    status: number, // -1 -> due, 0 -> current, 1 -> past 
    taskKey: number,
    //onTap: Function
  }

  export const CurrentTaskContainer: React.FC<taskContainerBoxProps> = ({timeInterval, message, info, status}) => {
    let time = new Date(timeInterval);
    let a = '';
    if(time.getMinutes() < 10) a = "0";

    const [showOptions, setShowOptions] = useState(0); // 0 -> don't show, 1 -> show left, 2 -> show right

    return(
      <LinearGradient 
          colors={['#cfac11', '#f2e39d', '#f7f2dc']} 
          style={styles.curentTaskContainer} 
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 0 }}>
            <View style={styles.taskContainerTimeBox}>
            <Text style={textStyles.tertiaryTextStyle}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
          </View>
          <View style={styles.taskContainerTextBox}>
            <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
          </View>
          <View style={styles.taskContainerStatusBox}>
            {info != "" && <Feather name="info" size={24} color="gray" />}
            <Feather name="check-circle" size={24} color="gray" />
            {status == 1 && <AntDesign name="hourglass" size={24} color="gray" />}
          </View>
        </LinearGradient>
    );
  }
  
  export const TaskContainer: React.FC<taskContainerBoxProps> = ({timeInterval, message, info, status, taskKey}) => {
    let tasksJSON: any[] = [];

    const [tasksLoading, setTasksLoading] = useState(true);

    let time = new Date(timeInterval);
    let a = '';
    if(time.getMinutes() < 10) a = "0";

    const translateX = useSharedValue(0);

    const showOptions = useSharedValue(false);

    const panGesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
      onActive: (event) => {
        translateX.value = event.translationX
      },

      onEnd: () => {
        if(translateX.value <= screenWidth / 5 && translateX.value >= -screenWidth / 5)
        {
          showOptions.value = false;
          console.log('0');
          translateX.value = withTiming(0);
          
          
        } else if(translateX.value < screenWidth / 5)
        {
          showOptions.value = true;
          console.log('1');
          translateX.value = withTiming(-(screenWidth / 3))
          
        }
        else if(translateX.value > -(screenWidth / 5))
        {
          showOptions.value = true;
          console.log('1');
          translateX.value = withTiming((screenWidth / 3)); 
        }
      },
    });

    const cancelSwipeMovement = () => {
      showOptions.value = false;
      translateX.value = withTiming(0);
    };


    const deleteAllTasksOf = async (taskKey: number) => {
      console.log("task key: " + taskKey);
      let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
      console.log(tasksJSON);
      for(let i = 0; i < tasksJSON.length; i += 1)
      {
        if(tasksJSON[i].key == taskKey)
        {
          tasksJSON.splice(i, 1);
        }
      }
      console.log(tasksJSON);
      await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
    }

    const deleteSpecificTask = async (taskKey: number, taskDate: string) => { // to delete specific task we compare keys and date / time
      console.log("task key: " + taskKey);
      let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
      tasksJSON.forEach((task: any) => {
        
        if(task.key == taskKey && task.taskTime == taskDate)
        {
          let index : number = tasksJSON.indexOf(task, 1);
          tasksJSON.splice(index, 1);
        }
      });
      console.log(tasksJSON);
      await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
    }

    const showAlert = () =>
      Alert.alert(
        'Delete Task?',
        'Choose if you wish to delete this task only, or all upcoming tasks of this type',
        [
          {
            text: 'Cancel',
            onPress: () => Alert.alert('The task was not deleted cuz i didnt code this part yet'),
            style: 'cancel',
          },
          {
            text: 'Delete this task only',
            onPress: (() => 
              deleteSpecificTask(taskKey, timeInterval)
            ),
            style: 'destructive',
          },
          {
            text: 'Delete all tasks of this type',
            onPress: (async () => {
              deleteAllTasksOf(taskKey);
            }),
            style: 'destructive',
          },
        ],    
      );

    const rStyle = useAnimatedStyle(() => ({
      transform: [{
        translateX: translateX.value
      }]
    }))

    const showDetails = () => {
      if(info != '')
      {
        Alert.alert(
        'Task Details',
        info.toString(),
      );
      }
      
    }

    return(
        <View style={styles.pastTaskContainer}>
        <TouchableWithoutFeedback onPress={showAlert}>
          <View style={styles.leftRescheduleButtonStyle}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback>
          <View style={styles.rightRescheduleButtonStyle}>
            <Feather name="edit-3" size={24} color="black" />
          </View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback>
        <View style={styles.leftRescheduleButtonStyle2}>
          <Feather name="edit-3" size={24} color="black" />
        </View>
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback onPress={showAlert}>
        <View style={styles.rightRescheduleButtonStyle2}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
        </TouchableWithoutFeedback>
        
        
        
        <PanGestureHandler onGestureEvent={panGesture}>
          
          <Animated.View style={rStyle}>
            <TouchableWithoutFeedback onPress={(showOptions.value == true) ? cancelSwipeMovement : showDetails}>
            <View>
              
              <View style = {[styles.row, styles.pastTaskWidgetStyle]}>
                <View style={styles.taskContainerTimeBox}>
                  <Text style={textStyles.tertiaryTextStyle}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
                </View>

                <View style={styles.taskContainerTextBox}>
                  <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
                </View>

                <View style={styles.taskContainerStatusBox}>
                  {info != "" && <Feather name="info" size={24} color={colors.accent} />}
                  {info != "" && status == -1 && <View style={styles.blankSpace1} />}
                  {status == -1 && <Feather name="check-circle" size={24} color={colors.accent} />}
                  {status == 1 && <AntDesign name="hourglass" size={24} color={colors.accent} />}
                </View>
              </View>
            </View>
            </TouchableWithoutFeedback>
          </Animated.View>
          
      </PanGestureHandler>
      
      </View>
      
        
    );
  }
  
