import { Text, View, ScrollView, Image, TouchableWithoutFeedback, TextInput, Switch, ActivityIndicator, Dimensions } from 'react-native';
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

const screenWidth = Dimensions.get('window').width;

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
    const [endTime, setEndTime] = useState((taskData.taskEndTime != 'no_end_date') ? new Date(taskData.taskEndTime) : new Date());

    const [date, setDate] = useState(new Date(taskData.taskTime));

    const [addDescription, setAddDescription] = useState(false);

    // i dont think i need to comment for this but i think its self explanatory by the title of the hook name
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showEndTimePicker, setShowEndTimePicker] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [hasEndDate, setHasEndDate] = useState(taskData.endTime != 'no_end_date');

    const [timeMode, setTimeMode] = useState(time.getHours() + " : " + time.getMinutes());
    const [dateMode, setDateMode] = useState(time.getDate() + " / " + months[date.getMonth()] + ' / ' + time.getFullYear());
    const [selectedDuration, setSelectedDuration] = useState(0);
    const [showDurationPicker, setShowDurationPicker] = useState(false);

    const [loading, setLoading] = useState(false);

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
        setTimeMode(moment(selectedTime).format('HH:mm'));
    }

    const onChangeDate = (e: any, selectedDate: any) => {
        setDate(selectedDate);
        setShowDatePicker(false);
        setDateMode(date.getFullYear().toString() + ' / ' + months[date.getMonth()] + ' / ' + date.getDate().toString());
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

    const UpdateTask = async () => {
        if (text == "") {
            alert('Please give a name for your task, it really wants one!');
            return;
        }
        setLoading(true);
        let stringifiedTasks = await AsyncStorage.getItem('@Tasks');
        let tasksJSON = JSON.parse(stringifiedTasks || '[]');
        date.setHours(time.getHours());
        date.setMinutes(time.getMinutes());
        tasksJSON[taskSubKey].taskName = text;
        tasksJSON[taskSubKey].taskTime = date.toString();
        tasksJSON[taskSubKey].taskEndTime = (hasEndDate) ? endTime.toString() : 'no_end_date';
        tasksJSON[taskSubKey].taskDescription = descriptionText;
        await AsyncStorage.setItem('@Tasks', JSON.stringify(tasksJSON));
        navigation.goBack()
    }

    return (
        <View style={[styles.backGround, { backgroundColor: theme.primary }]}>

            <ScrollView>
                <View style={[styles.imageContainer, { flexDirection: 'column' }]}>
                    <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>
                        Edit Task
                    </Text>
                    <View style={styles.blankSpace1}></View>
                    {
                        (taskData.taskDescription != '') ?
                            <View style={{ paddingVertical: 10, backgroundColor: theme.bottomNavigationBar, borderRadius: 10, paddingHorizontal: 40 }}>
                                <Text style={[textStyles._secondaryTextStyle, { color: theme.text }]}>
                                    Details: {taskData.taskDescription}
                                </Text>
                            </View> : <View></View>
                    }


                </View>


                <View style={styles.blankSpace1} />

                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
                    <MaterialIcons name="title" size={35} color={theme.accent} />
                    <View style={{ height: '100%' }}>
                        <TextInput
                            style={[styles.newTaskInputStyle, { fontSize: 13, color: theme.text }]}
                            cursorColor={theme.text}
                            placeholder="Give this mission a name !"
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


                <View style={styles.blankSpace1} />
                <View style={styles.blankSpace1} />
                <View style={styles.blankSpace1} />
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
                                Save changes
                            </Text>
                        </View>
                    </TouchableWithoutFeedback>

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
                <View style={styles.blankSpace10} />
                {
                    (loading) ? <ActivityIndicator size="large" color="#00ff00" /> : <View />
                }
                <View style={styles.blankSpace10} />
                <View style={styles.blankSpace10} />
            </ScrollView>

        </View>
    );
}

