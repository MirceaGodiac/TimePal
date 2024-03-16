import { Text, View, ScrollView, Image, TouchableWithoutFeedback, TextInput, Switch, ActivityIndicator, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { StyleSheet } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { CurrentTaskContainer, TaskContainer } from '../taskContainers';
import { BannerAd, TestIds } from 'react-native-google-mobile-ads';
import themeContext from '../config/themeContext';
const adUnitId = TestIds.BANNER;
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { MaterialIcons } from '@expo/vector-icons';

import { Entypo } from '@expo/vector-icons';

import { FontAwesome5 } from '@expo/vector-icons';

import { AntDesign } from "@expo/vector-icons";

import { Ionicons } from "@expo/vector-icons";

import { Feather } from "@expo/vector-icons";
import colors from '../colors';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Divider } from 'react-native-paper';
import { TimerPickerModal } from "react-native-timer-picker";
import moment from 'moment';

import * as PushNotifications from '../pushnotifications'
import { schedulePushNotification } from '../pushnotifications';

import * as Notifications from 'expo-notifications';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

type RootStackParamList = {
    AppIndex: undefined;
    Welcome: undefined;
    EnterName: undefined;
    Loading: undefined;
    EditTask: { taskSubKey: number, taskKey: number, taskData: any };
    TaskDetails: { taskSubKey: number, isOpenedByNotification: boolean }
};

type Props = NativeStackScreenProps<RootStackParamList, 'EditTask'>;

const months: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function EditTask({ route, navigation }: Props) {
    const { taskSubKey, taskKey, taskData } = route.params;
    const theme: any = useContext(themeContext);

    const [text, onChangeText] = useState(taskData.taskName);

    // the task description text controller
    const [descriptionText, setDescriptionText] = useState(taskData.taskDescription);

    // a boolean to indicate wether the user wants to make a recurrent task or a non recurrent one

    // for the select time for task thing
    const [time, setTime] = useState(new Date(taskData.taskTime));
    const [endTime, setEndTime] = useState((taskData.taskEndTime != 'no_end_date') ? new Date(taskData.taskEndTime) : 'no_end_date');

    const [date, setDate] = useState(new Date(taskData.taskTime));

    const [addDescription, setAddDescription] = useState(false);

    // i dont think i need to comment for this but i think its self explanatory by the title of the hook name
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showEndTimePicker, setShowEndTimePicker] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [hasEndDate, setHasEndDate] = useState(taskData.endTime != 'no_end_date');

    const [timeMode, setTimeMode] = useState(moment(time).format('HH:mm') || 'No time available');
    const [dateMode, setDateMode] = useState(date.getFullYear().toString() + ' / ' + months[date.getMonth()] + ' / ' + date.getDate().toString());
    const [selectedDuration, setSelectedDuration] = useState(0);
    const [showDurationPicker, setShowDurationPicker] = useState(false);

    const [loadingtaskType, setLoadingTaskType] = useState(true);
    const [taskType, setTaskType] = useState(false); // false -> non-repeating, true -> repeating 

    const [loading, setLoading] = useState(false);

    const [pickedDuration, setPickedDuration] = useState({ hours: 0, minutes: 0 });
    const checkIfRecurrent = async () => {
        let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
        let tasksJSON = JSON.parse(stringifiedTasks || '[]');
        let count = 0;
        for (let i = 0; i < tasksJSON.length; i++) {
            if (tasksJSON[i].key === taskKey) {
                count++;
            }
        }
        if (count > 1) return true;
        else return false;
    }
    useState(async () => {
        if (taskData.taskEndTime != 'no_end_date') {
            const duration = moment.duration(moment(time).diff(moment(endTime)));
            const hours = Math.abs(duration.hours());
            const minutes = Math.abs(duration.minutes());
            if (minutes == 30) {
                setSelectedDuration(1);
            }
            else if (hours == 1) {
                setSelectedDuration(2);
            }
            else {
                setSelectedDuration(3);
            }
        }
        else {
            setSelectedDuration(0);
        }
        if (await checkIfRecurrent()) {
            setTaskType(true);
        }
        setLoadingTaskType(false)
    })

    const onChangeTime = (e: any, selectedTime: any) => {
        setTime(selectedTime);
        setShowTimePicker(false);
        setTimeMode(moment(selectedTime).format('HH:mm'));
    }

    const onChangeDate = (e: any, selectedDate: any) => {
        setDate(selectedDate);
        setShowDatePicker(false);
        let localDateMode = selectedDate.getFullYear().toString() + ' / ' + months[selectedDate.getMonth()] + ' / ' + selectedDate.getDate().toString();
        setDateMode(localDateMode);
    }

    const showDateMode = () => {
        setShowDatePicker(true);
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

    const UpdateOneTimeTask = async () => {
        if (text == "") {
            alert('Please give a name for your task, it really wants one!');
            return;
        }

        let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
        let tasksJSON = JSON.parse(stringifiedTasks || '[]');
        date.setHours(time.getHours());
        date.setMinutes(time.getMinutes());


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
            let complete_end_date = (selectedDuration != 0) ? new Date(endTime) : complete_date
            complete_end_date.setFullYear(date.getFullYear());
            complete_end_date.setMonth(date.getMonth());
            complete_end_date.setDate(date.getDate());
            console.log("Complete date: " + complete_date + " and complete end date: " + endTime);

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

        setLoading(true);

        tasksJSON[taskSubKey].taskName = text;
        tasksJSON[taskSubKey].taskTime = date.toString();
        tasksJSON[taskSubKey].taskEndTime = (hasEndDate) ? endTime.toString() : 'no_end_date';
        tasksJSON[taskSubKey].taskDescription = descriptionText;
        await AsyncStorage.setItem('@Tasks', JSON.stringify(tasksJSON));

        // do the notification stuff
        let scheduleNotification = await AsyncStorage.getItem('@ShowNotifications') || 'true';
        if (scheduleNotification) {
            await Notifications.cancelScheduledNotificationAsync(tasksJSON[taskSubKey].subKey.toString());
            console.log("Complete date: " + date);
            let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '15');
            
        }

        navigation.goBack()
    }



    const UpdateMultipleTasks = async () => {
        if (text == "") {
            alert('Please give a name for your task, it really wants one!');
            return;
        }
        setLoading(true);
        let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
        let tasksJSON = JSON.parse(stringifiedTasks || '[]');
        let scheduleNotification = await AsyncStorage.getItem('@ShowNotifications') || 'true';
        for (let i = 0; i < tasksJSON.length; i++) {
            if (tasksJSON[i].key === taskKey) {
                console.log(tasksJSON[i]);
                let taskDay = new Date(tasksJSON[i].taskTime);
                taskDay.setHours(time.getHours());
                taskDay.setMinutes(time.getMinutes());
                let endTimeTask: any = new Date(taskDay);
                if (selectedDuration == 1) {
                    endTimeTask.setMinutes(endTimeTask.getMinutes() + 30);
                }
                else if (selectedDuration == 2) {
                    endTimeTask.setMinutes(endTimeTask.getMinutes() + 60);
                } else if (selectedDuration == 3) {
                    endTimeTask.setMinutes(endTimeTask.getMinutes() + pickedDuration.minutes);
                    endTimeTask.setHours(endTimeTask.getHours() + pickedDuration.hours);
                } else endTimeTask = 'no_end_date';

                tasksJSON[i].taskName = text;
                tasksJSON[i].taskTime = taskDay.toString();
                tasksJSON[i].taskEndTime = (hasEndDate) ? endTime.toString() : 'no_end_date';
                tasksJSON[i].taskDescription = descriptionText;
                if (scheduleNotification) {
                    await Notifications.cancelScheduledNotificationAsync(tasksJSON[i].subKey.toString());
                    let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '15');
                    let timeString = "At " + new Date(tasksJSON[i].taskTime).getHours().toString() + " : " + new Date(tasksJSON[i].taskTime).getMinutes().toString();
                    let date = new Date(tasksJSON[i].taskTime);
                    await PushNotifications.schedulePushNotification(tasksJSON[i].taskName, timeString, date, { taskSubKey: tasksJSON[i].subKey }, tasksJSON[i].subKey, notice)
                }
            }
        }

        await AsyncStorage.setItem('@Tasks', JSON.stringify(tasksJSON));

        navigation.goBack()
    }

    const UpdateTask = async () => {
        if (await checkIfRecurrent())
            Alert.alert(
                'Update task',
                'Choose if you wish to update this task only, or all tasks of this type',
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Update this task only',
                        onPress: (async () =>
                            await UpdateOneTimeTask()
                        ),
                        style: 'destructive',
                    },
                    {
                        text: 'Update all tasks of this type',
                        onPress: (async () => {
                            await UpdateMultipleTasks();
                        }),
                        style: 'destructive',
                    },
                ],
            );
        else
            await UpdateOneTimeTask();
    }

    return (
        <View style={[styles.backGround, { backgroundColor: theme.primary }]}>

            <ScrollView>
                <View style={{ height: screenHeight / 10 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <View style={styles.taskDetailsHeader}>
                            <Ionicons name='chevron-back' size={30} color={theme.accent} />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.blankSpace10} />
                </View>
                <View style={[styles.imageContainer, { flexDirection: 'column' }]}>
                    <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>
                        Edit Task
                    </Text>



                </View>


                <View style={styles.blankSpace1} />

                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                    <MaterialIcons name="title" size={35} color={theme.accent} />
                    <View style={{ height: '100%' }}>
                        <TextInput
                            style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text, width: screenWidth * (0.7) }]}
                            cursorColor={theme.text}
                            placeholder="Give this task a name"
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


                <View style={{ marginHorizontal: 0 }}>

                    <View style={styles.column}>
                        <View style={styles.blankSpace1} />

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
                            showDatePicker && <DateTimePicker mode='date' display='calendar' value={date} onChange={onChangeDate} />
                        }

                        <View style={styles.blankSpace1} />
                        <View style={styles.blankSpace1} />
                        {
                            (!loadingtaskType && !taskType) ? <View>
                                <TouchableWithoutFeedback onPress={() => showDateMode()}>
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
                                <Divider style={{ marginHorizontal: 20, backgroundColor: theme.accent, marginVertical: 20 }} />
                            </View>
                                : <View />
                        }


                    </View>


                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                    <TouchableWithoutFeedback onPress={_setAddDescription}>
                        <Feather name='edit' size={35} color={theme.accent} />
                    </TouchableWithoutFeedback>
                    <View style={{ height: '100%' }}>
                        <TextInput
                            style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text, width: screenWidth * (0.7) }]}
                            cursorColor={theme.text}
                            placeholder="Add Notes"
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

                <View style={styles.blankSpace10} />
                <View style={styles.blankSpace10} />

                <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                    <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
                        <View style={[styles.newTaskButton, { backgroundColor: '#e12121', width: '40%' }]}>
                            <Text style={textStyles.startupButtonTextStyle}>
                                Cancel
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>

                    <View style={styles.blankSpace10} />

                    <TouchableWithoutFeedback onPress={async () => {
                        await UpdateTask();
                    }}>
                        <View style={[styles.newTaskButton, { width: '40%', backgroundColor: theme.accent }]}>
                            <Text style={textStyles.startupButtonTextStyle}>
                                Save
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>
                </View>


                <View style={styles.blankSpace10} />
                {
                    (loading) ? <ActivityIndicator size="large" color="#00ff00" /> : <View />
                }

            </ScrollView>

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
