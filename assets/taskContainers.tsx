import { Text, View, ScrollView, Touchable, TouchableWithoutFeedback, Alert, Dimensions, } from 'react-native';
import styles from './styles';
import textStyles from './textstyles';
import colors from './colors';
import React, { useContext, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GestureHandlerRootView, PanGestureHandler, PanGestureHandlerGestureEvent, PanGestureHandlerProps } from 'react-native-gesture-handler';
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EventRegister } from 'react-native-event-listeners';
import themeContext from './config/themeContext';
import theme from './config/theme';



const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

interface taskContainerBoxProps extends Pick<PanGestureHandlerProps, 'simultaneousHandlers'> {
  timeInterval: string,
  endTimeString: string,
  message: string,
  info: string,
  status: number, // -1 -> due, 0 -> current, 1 -> past 
  taskKey: number,
  taskSubKey: number,
  completed: boolean,
}

export const CurrentTaskContainer: React.FC<taskContainerBoxProps> = ({ timeInterval, endTimeString, message, info, status, taskKey, taskSubKey, completed, simultaneousHandlers }) => {
  let tasksJSON: any[] = [];

  const [tasksLoading, setTasksLoading] = useState(true);

  const [iscompleted, setCompleted] = useState(completed);

  let time = new Date(timeInterval);
  let endTime = new Date();
  let hasEndDate = false;
  if (endTimeString != "no_end_date") {
    hasEndDate = true;
    endTime = new Date(endTimeString)
  }
  let a = '';
  if (time.getMinutes() < 10) a = "0";

  const translateX = useSharedValue(0);

  const showOptions = useSharedValue(false);

  const theme: any = useContext(themeContext);

  const panGesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onActive: (event) => {
      translateX.value = event.translationX
    },

    onEnd: () => {
      if (translateX.value <= screenWidth / 5 && translateX.value >= -screenWidth / 5) {
        showOptions.value = false;
        console.log('0');
        translateX.value = withTiming(0);


      } else if (translateX.value < screenWidth / 10) {
        showOptions.value = true;
        console.log('1');
        translateX.value = withTiming(-(screenWidth / 5))

      }
      else if (translateX.value > -(screenWidth / 5)) {
        showOptions.value = true;
        console.log('1');
        translateX.value = withTiming((screenWidth / 3));
      }
    },
  });

  const updateTaskCompletion = async () => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    tasksJSON[taskSubKey].completed = !iscompleted;
    stringifiedTasks = JSON.stringify(tasksJSON);
    console.log(stringifiedTasks);
    await AsyncStorage.setItem('@Tasks', stringifiedTasks || '[]'); 
  }

  const cancelSwipeMovement = () => {
    showOptions.value = false;
    translateX.value = withTiming(0);
  };


  const deleteAllTasksOf = async (taskKey: number) => {
    console.log("task key: " + taskKey);
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    console.log(tasksJSON);
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].key == taskKey) {
        tasksJSON.splice(i - 1, 1);
        i--;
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

      if (task.key == taskKey && task.taskTime == taskDate) {
        let index: number = tasksJSON.indexOf(task, 1);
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
    EventRegister.emit('ShowDetails', {'taskKey': taskKey, 'taskSubKey': taskSubKey});
  }

  const ShowEditTaskScren = () => {
    EventRegister.emit('ShowEditTaskScreen', {'taskKey': taskKey, 'taskSubKey': taskSubKey});
  }

  const taskTapAction = async () => {
    let taskAction = await AsyncStorage.getItem('@taskTapAction');
    if(taskAction === '0') {
      ShowEditTaskScren();
    } else
    if(taskAction === '1') {
      setCompleted(!iscompleted);
      await updateTaskCompletion()
    } else 
    {
      showDetails()
    }
  }

  return (
    <View style={styles.pastTaskContainer}>
      <TouchableWithoutFeedback onPress={async () => {setCompleted(!iscompleted); await updateTaskCompletion()}}>
        <View style={[styles.leftRescheduleButtonStyle, {backgroundColor: theme.accent}]}>
          <Feather name="check-circle" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      
      <TouchableWithoutFeedback onPress={showAlert}>
        <View style={styles.rightRescheduleButtonStyle}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={() => {ShowEditTaskScren()}}>
        <View style={[styles.rightRescheduleButtonStyle2, {backgroundColor: theme.accent}]}>
          <Feather name="edit-3" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>


      <PanGestureHandler simultaneousHandlers={simultaneousHandlers} onGestureEvent={panGesture} activeOffsetX={[-5, 5]}>

        <Animated.View style={rStyle}>
          <TouchableWithoutFeedback onPress={(showOptions.value == true) ? cancelSwipeMovement : async () => await taskTapAction()}>

            <View style={[styles.curentTaskContainer, { backgroundColor: theme.accent }]} >
              {
                (hasEndDate) ? <View style={styles.taskContainerTimeBox}>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 10 }]}>to</Text>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{endTime.getHours() + ":" + a + endTime.getMinutes()}</Text>
                </View> : <View style={styles.taskContainerTimeBox}>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 17 }]}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
                </View>
              }

              <View style={styles.taskContainerTextBox}>
                <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
              </View>
              <View style={styles.taskContainerStatusBox}>
                <View style={styles.blankSpace1} />
                {info != "" && <Feather name="info" size={24} color={colors.grey} />}
                {info != "" && status == -1 && <View style={styles.blankSpace1} />}
                {
                  (iscompleted) ? <Feather name="check-circle" size={24} color={colors.grey} /> :
                    <AntDesign name="exclamationcircleo" size={24} color='red' />
                }

              </View>
            </View>

          </TouchableWithoutFeedback>
        </Animated.View>

      </PanGestureHandler>

    </View>


  );
}

export const TaskContainer: React.FC<taskContainerBoxProps> = ({ timeInterval, endTimeString, message, info, status, taskKey, taskSubKey, completed }) => {
  let tasksJSON: any[] = [];
  const theme: any = useContext(themeContext);
  
  const [iscompleted, setCompleted] = useState(completed);

  let time = new Date(timeInterval);

  let endTime = new Date();
  let hasEndDate = false;
  if (endTimeString != "no_end_date") {
    hasEndDate = true;
    endTime = new Date(endTimeString)
  }

  let a = '';
  if (time.getMinutes() < 10) a = "0";
  const translateX = useSharedValue(0);

  const showOptions = useSharedValue(false);

  const updateTaskCompletion = async () => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    tasksJSON[taskSubKey].completed = !iscompleted;
    stringifiedTasks = JSON.stringify(tasksJSON);
    console.log(stringifiedTasks);
    await AsyncStorage.setItem('@Tasks', stringifiedTasks || '[]'); 
  }

  const panGesture = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onActive: (event) => {
      if(event.translationX > 10 || event.translationX < -10)
      {
        translateX.value = event.translationX
      }
    },

    onEnd: () => {
      if (translateX.value <= screenWidth / 5 && translateX.value >= -screenWidth / 5) {
        showOptions.value = false;
        console.log('0');
        translateX.value = withTiming(0);
      } else if (translateX.value < screenWidth / 10) {
        showOptions.value = true;
        console.log('1');
        translateX.value = withTiming(-(screenWidth / 5))

      }
      else if (translateX.value > -(screenWidth / 5)) {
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
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].key == taskKey) {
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

      if (task.key == taskKey && task.taskTime == taskDate) {
        let index: number = tasksJSON.indexOf(task, 1);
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
          style: 'cancel',
        },
        {
          text: 'Delete this task only',
          onPress: (async () =>
            await deleteSpecificTask(taskKey, timeInterval)
          ),
          style: 'destructive',
        },
        {
          text: 'Delete all tasks of this type',
          onPress: (async () => {
            await deleteAllTasksOf(taskKey);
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

  const ShowEditTaskScren = () => {
    EventRegister.emit('ShowEditTaskScreen', {'taskKey': taskKey, 'taskSubKey': taskSubKey});
  }

  const ShowDetails = () => {
    EventRegister.emit('ShowDetails', {'taskSubKey' : taskSubKey});
  }

  const taskTapAction = async () => {
    let taskAction = await AsyncStorage.getItem('@taskTapAction');
    if(taskAction === '0') {
      ShowEditTaskScren();
    } else
    if(taskAction === '1') {
      setCompleted(!iscompleted);
      await updateTaskCompletion()
    } else 
    {
      ShowDetails()
    }
  }


  return (
      <View style={styles.pastTaskContainer}>
      <TouchableWithoutFeedback onPress={async () => {setCompleted(!iscompleted); await updateTaskCompletion()}}>
        <View style={[styles.leftRescheduleButtonStyle, {backgroundColor: theme.accent}]}>
          <Feather name="check-circle" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      
      <TouchableWithoutFeedback onPress={showAlert}>
        <View style={styles.rightRescheduleButtonStyle}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={() => {ShowEditTaskScren()}}>
        <View style={[styles.rightRescheduleButtonStyle2, {backgroundColor: theme.accent}]}>
          <Feather name="edit-3" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <PanGestureHandler onGestureEvent={panGesture} activeOffsetX={[-5, 5]}>
        <Animated.View style={rStyle}>
          <TouchableWithoutFeedback onPress={(showOptions.value == true) ? cancelSwipeMovement : async () => await taskTapAction()}>
            <View>
              <View style={[styles.row, styles.pastTaskWidgetStyle, {backgroundColor: theme.bottomNavigationBar}]}>
                {
                  (hasEndDate) ? <View style={styles.taskContainerTimeBox}>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 10 }]}>to</Text>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{endTime.getHours() + ":" + a + endTime.getMinutes()}</Text>
                  </View> : <View style={styles.taskContainerTimeBox}>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 17 }]}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
                  </View>
                }
                <View style={styles.taskContainerTextBox}>
                  <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
                </View>
                <View style={styles.taskContainerStatusBox}>
                {info != "" && <Feather name="info" size={24} color={theme.accent} />}
                {info != "" && status == -1 && <View style={styles.blankSpace1} />}
                {
                  (iscompleted) ? <Feather name="check-circle" size={24} color='green' /> :
                    <AntDesign name="exclamationcircleo" size={24} color='red' />
                }
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Animated.View>

      </PanGestureHandler>

    </View>
    
    


  );
}

