import { Text, View, ScrollView, Touchable, TouchableWithoutFeedback, Alert, Dimensions, LayoutChangeEvent, } from 'react-native';
import styles from './styles';
import textStyles from './textstyles';
import colors from './colors';
import React, { useContext, useEffect, useState } from 'react';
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
import moment from 'moment';
import * as Notifications from 'expo-notifications';
import { RFPercentage } from 'react-native-responsive-fontsize';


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

  const maxFontSize = 20; // Set your maximum font size

  // Calculate font size based on screen height and text length
  const calculateFontSize = () => {
    const textLength = message.length || 1; // Avoid division by zero
    const fontSize = screenHeight / textLength;

    // Ensure the font size does not exceed the maximum
    return Math.min(fontSize, maxFontSize);
  };

  const findIndexBySubKey = async (subKey: number) => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].subKey == subKey) {
        return i;
      }
    }
    return 0;
  }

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
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].subKey === taskSubKey) {
        tasksJSON[i].completed = !iscompleted;
      }
    }
    stringifiedTasks = JSON.stringify(tasksJSON);
    console.log(stringifiedTasks);
    await AsyncStorage.setItem('@Tasks', stringifiedTasks || '[]');
  }

  const cancelSwipeMovement = () => {
    showOptions.value = false;
    translateX.value = withTiming(0);
  };


  const deleteAllTasksOf = async () => {

    console.log("task key: " + taskKey);
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    let length = tasksJSON.length;
    for (let i = 0; i < length; i += 1) {

      if (tasksJSON[i].key == taskKey) {
        await Notifications.cancelScheduledNotificationAsync(tasksJSON[i].subKey.toString());
        tasksJSON.splice(i, 1);
        length--;
        i--;
      }
    }
    console.log(tasksJSON.length)
    //console.log(JSON.stringify(tasksJSON));

    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
  }

  const deleteSpecificTask = async (currentTaskSubKey: number) => { // to delete specific task we compare keys and date / time
    console.log("task key : " + currentTaskSubKey);
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].subKey === taskSubKey) {
        await Notifications.cancelScheduledNotificationAsync(tasksJSON[i].subKey.toString());
        tasksJSON.splice(i, 1);
      }
    };
    console.log(tasksJSON);
    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
  }

  const ShowInfoAlert = async () => {
    let details = 'An error has occured. Apologies!';
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].subKey === taskSubKey) {
        details = tasksJSON[i].taskDescription;
      }
    };
    Alert.alert(
      'Task Details',
      details
    )
  }
  const checkIfRecurrent = async () => {
    let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
    let tasksJSON = JSON.parse(stringifiedTasks || '[]');
    let count = 0;
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].key == taskKey) {
        count++;
      }
    }
    if (count > 1) return true;
    else return false;
  }

  const showAlert = async () => {
    if (await checkIfRecurrent()) {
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
              await deleteSpecificTask(taskSubKey)
            ),
            style: 'destructive',
          },
          {
            text: 'Delete all tasks of this type',
            onPress: (async () => {
              await deleteAllTasksOf();
            }),
            style: 'destructive',
          },
        ],
      );
    }
    else
    {
      Alert.alert(
        "Delete task",
        "Are you sure you want to delete this task?",
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Delete',
            onPress: (async () =>
              await deleteSpecificTask(taskSubKey)
            ),
            style: 'destructive',
          },
        ]
      )
      
    }
  }

  const rStyle = useAnimatedStyle(() => ({
    transform: [{
      translateX: translateX.value
    }]
  }))

  const showDetails = async () => {
    EventRegister.emit('ShowDetails', { 'taskKey': taskKey, 'taskSubKey': await findIndexBySubKey(taskSubKey) });
  }

  const ShowEditTaskScren = async () => {
    EventRegister.emit('ShowEditTaskScreen', { 'taskKey': taskKey, 'taskSubKey': await findIndexBySubKey(taskSubKey) });
  }

  const taskTapAction = async () => {
    let taskAction = await AsyncStorage.getItem('@taskTapAction');
    if (taskAction === '0') {
      await ShowEditTaskScren();
    } else
      if (taskAction === '1') {
        setCompleted(!iscompleted);
        await updateTaskCompletion()
      } else {
        await showDetails()
      }
  }

  return (
    <View style={styles.pastTaskContainer}>
      <TouchableWithoutFeedback onPress={async () => { setCompleted(!iscompleted); await updateTaskCompletion() }}>
        <View style={[styles.leftRescheduleButtonStyle, { backgroundColor: theme.accent }]}>
          <Feather name="check-circle" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>

      <TouchableWithoutFeedback onPress={showAlert}>
        <View style={styles.rightRescheduleButtonStyle}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={() => { ShowEditTaskScren() }}>
        <View style={[styles.rightRescheduleButtonStyle2, { backgroundColor: theme.accent }]}>
          <Feather name="edit-3" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>


      <PanGestureHandler simultaneousHandlers={simultaneousHandlers} onGestureEvent={panGesture} activeOffsetX={[-5, 5]}>

        <Animated.View style={rStyle}>
          <TouchableWithoutFeedback onPress={(showOptions.value == true) ? cancelSwipeMovement : async () => await taskTapAction()}>

            <View style={[styles.curentTaskContainer, { backgroundColor: theme.accent }]} >
              {
                (hasEndDate) ? <View style={styles.taskContainerTimeBox}>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{moment(time).format('HH:mm')}</Text>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 10 }]}>to</Text>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{moment(endTime).format('HH:mm')}</Text>
                </View> : <View style={styles.taskContainerTimeBox}>
                  <Text style={[textStyles.tertiaryTextStyle, { fontSize: 17 }]}>{moment(time).format('HH:mm')}</Text>
                </View>
              }

              <View style={styles.taskContainerTextBox}>
                <Text style={{
                  color: colors.grey,
                  fontWeight: '600',
                  textAlign: 'center',
                  fontSize: calculateFontSize()
                }}>{message}</Text>
              </View>
              <View style={styles.taskContainerStatusBox}>
                <View style={styles.blankSpace1} />
                {info != "" &&
                  <TouchableWithoutFeedback onPress={async () => await ShowInfoAlert()}>
                    <Feather name="info" size={24} color={colors.grey} />
                  </TouchableWithoutFeedback>
                }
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



  const [iscompleted, setCompleted] = useState(completed);

  const maxFontSize = 20; // Set your maximum font size

  // Calculate font size based on screen height and text length
  const calculateFontSize = () => {
    const textLength = message.length || 1; // Avoid division by zero
    const fontSize = screenHeight / textLength;

    // Ensure the font size does not exceed the maximum
    return Math.min(fontSize, maxFontSize);
  };


  const findIndexBySubKey = async (subKey: number) => {
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].subKey === subKey) {
        return i;
      }
    }
    return 0;
  }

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
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].subKey === taskSubKey) {
        tasksJSON[i].completed = !iscompleted;
      }
    }
    stringifiedTasks = JSON.stringify(tasksJSON);
    console.log(stringifiedTasks);
    await AsyncStorage.setItem('@Tasks', stringifiedTasks || '[]');
  }

  const cancelSwipeMovement = () => {
    showOptions.value = false;
    translateX.value = withTiming(0);
  };


  const deleteAllTasksOf = async () => {

    console.log("task key: " + taskKey);
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    let length = tasksJSON.length;
    for (let i = 0; i < length; i += 1) {

      if (tasksJSON[i].key == taskKey) {
        await Notifications.cancelScheduledNotificationAsync(tasksJSON[i].subKey.toString());
        tasksJSON.splice(i, 1);
        length--;
        i--;
      }
    }
    console.log(tasksJSON.length)
    //console.log(JSON.stringify(tasksJSON));

    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
  }

  const deleteSpecificTask = async (currentTaskSubKey: number) => { // to delete specific task we compare keys and date / time
    console.log("task key : " + currentTaskSubKey);
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].subKey === taskSubKey) {
        await Notifications.cancelScheduledNotificationAsync(tasksJSON[i].subKey.toString());
        tasksJSON.splice(i, 1);
      }
    };
    console.log(tasksJSON);
    await AsyncStorage.setItem("@Tasks", JSON.stringify(tasksJSON));
  }

  const ShowInfoAlert = async () => {
    let details = 'An error has occured. Apologies!';
    let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
    let tasksJSON = await JSON.parse(stringifiedTasks || '[]');
    for (let i = 0; i < tasksJSON.length; i += 1) {
      if (tasksJSON[i].subKey === taskSubKey) {
        details = tasksJSON[i].taskDescription;
      }
    };
    Alert.alert(
      'Task Details',
      details
    )
  }

  const checkIfRecurrent = async () => {
    let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
    let tasksJSON = JSON.parse(stringifiedTasks || '[]');
    let count = 0;
    for (let i = 0; i < tasksJSON.length; i++) {
      if (tasksJSON[i].key == taskKey) {
        count++;
      }
    }
    if (count > 1) return true;
    else return false;
  }

  const showAlert = async () => {
    if (await checkIfRecurrent()) {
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
              await deleteSpecificTask(taskSubKey)
            ),
            style: 'destructive',
          },
          {
            text: 'Delete all tasks of this type',
            onPress: (async () => {
              await deleteAllTasksOf();
            }),
            style: 'destructive',
          },
        ],
      );
    }
    else
    {
      Alert.alert(
        "Delete task",
        "Are you sure you want to delete this task?",
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Delete',
            onPress: (async () =>
              await deleteSpecificTask(taskSubKey)
            ),
            style: 'destructive',
          },
        ]
      )
      
    }
  }
  
  const rStyle = useAnimatedStyle(() => ({
    transform: [{
      translateX: translateX.value
    }]
  }))

  const showDetails = async () => {
    EventRegister.emit('ShowDetails', { 'taskKey': taskKey, 'taskSubKey': await findIndexBySubKey(taskSubKey)});
  }

  const ShowEditTaskScren = async () => {
    EventRegister.emit('ShowEditTaskScreen', { 'taskKey': taskKey, 'taskSubKey': await findIndexBySubKey(taskSubKey) });
  }

  const taskTapAction = async () => {
    let taskAction = await AsyncStorage.getItem('@taskTapAction');
    if (taskAction === '0') {
      await ShowEditTaskScren();
    } else
      if (taskAction === '1') {
        setCompleted(!iscompleted);
        await updateTaskCompletion()
      } else {
        await showDetails()
      }
  }

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const stringifiedTasks = await AsyncStorage.getItem("@Tasks");
        const tasksJSON: any = JSON.parse(stringifiedTasks || '[]');
        const taskIndex = tasksJSON.findIndex((task: { subKey: number; }) => task.subKey === taskSubKey);
        if (taskIndex !== -1) {
          setCompleted(tasksJSON[taskIndex].completed);
        }
      } catch (error) {
        console.error("Error fetching tasks: ", error);
      }
    };

    fetchTasks();
  }, [taskSubKey]);

  const toggleTaskCompletion = async () => {
    try {
      const stringifiedTasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON: any = JSON.parse(stringifiedTasks || '[]');
      const taskIndex = tasksJSON.findIndex((task: { subKey: number; }) => task.subKey === taskSubKey);
      if (taskIndex !== -1) {
        tasksJSON[taskIndex].completed = !completed;
        await AsyncStorage.setItem('@Tasks', JSON.stringify(tasksJSON));
        setCompleted(!completed);
      }
    } catch (error) {
      console.error("Error toggling task completion: ", error);
    }
  };


  return (
    <View style={styles.pastTaskContainer}>
      <TouchableWithoutFeedback onPress={async () => { setCompleted(!iscompleted); await updateTaskCompletion() }}>
        <View style={[styles.leftRescheduleButtonStyle, { backgroundColor: theme.accent }]}>
          <Feather name="check-circle" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>

      <TouchableWithoutFeedback onPress={showAlert}>
        <View style={styles.rightRescheduleButtonStyle}>
          <FontAwesome name="trash-o" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback onPress={() => { ShowEditTaskScren() }}>
        <View style={[styles.rightRescheduleButtonStyle2, { backgroundColor: theme.accent }]}>
          <Feather name="edit-3" size={24} color="black" />
        </View>
      </TouchableWithoutFeedback>
      <PanGestureHandler onGestureEvent={panGesture} activeOffsetX={[-5, 5]}>
        <Animated.View style={rStyle}>
          <TouchableWithoutFeedback onPress={(showOptions.value == true) ? cancelSwipeMovement : async () => await taskTapAction()}>
            <View>
              <View style={[styles.row, styles.pastTaskWidgetStyle, { backgroundColor: theme.bottomNavigationBar }]}>
                {
                  (hasEndDate) ? <View style={styles.taskContainerTimeBox}>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{moment(time).format('HH:mm')}</Text>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 10 }]}>to</Text>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 14 }]}>{moment(endTime).format('HH:mm')}</Text>
                  </View> : <View style={styles.taskContainerTimeBox}>
                    <Text style={[textStyles.tertiaryTextStyle, { fontSize: 17 }]}>{moment(time).format('HH:mm')}</Text>
                  </View>
                }
                <View style={styles.taskContainerTextBox}>
                  <Text style={{
                    color: colors.grey,
                    fontWeight: '600',
                    textAlign: 'center',
                    fontSize: calculateFontSize()
                  }}>{message}</Text>
                </View>
                <View style={styles.taskContainerStatusBox}>
                  {info != "" &&
                    <TouchableWithoutFeedback onPress={async () => await ShowInfoAlert()}>
                      <Feather name="info" size={24} color={colors.grey} />
                    </TouchableWithoutFeedback>
                  }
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
