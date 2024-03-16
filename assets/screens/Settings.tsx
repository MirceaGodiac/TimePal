import { Text, View, ScrollView, Image, Dimensions, Switch, Linking, Alert } from 'react-native';
import styles from '../styles';
import textStyles from '../textstyles';
import { ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import React from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { CurrentTaskContainer, TaskContainer } from '../taskContainers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../colors';
import { Ionicons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { GestureHandlerRootView, NativeViewGestureHandler, TouchableOpacity } from 'react-native-gesture-handler';
import { Divider } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';
import { RadioButton } from 'react-native-paper';
import { FontAwesome } from '@expo/vector-icons';
import { EventRegister } from 'react-native-event-listeners';
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;
import themeContext from '../config/themeContext';
import theme from '../config/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entypo } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import * as Notifications from 'expo-notifications';
import * as PushNotifications from '../pushnotifications'
import { schedulePushNotification } from '../pushnotifications';
import Spinner from 'react-native-loading-spinner-overlay';


const SettingsAppearanceScreenAdId = __DEV__ ? TestIds.BANNER : "ca-app-pub-3850174496442778/1591286796";
const SettingsNotificationScreenAdId = __DEV__ ? TestIds.BANNER : "ca-app-pub-3850174496442778/4329184670";

export default function SettingsPage() {
  const [selectedScreen, setSelectedScreen] = useState(0);
  const themeExtract: any = useContext(themeContext);

  const [themeMode, setThemeMode] = useState(themeExtract.theme == 'dark');
  const themee = themeMode ? theme.dark : theme.light;
  const [ShowNotifications, setShowNotifications] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [tapAction, setTapAction] = useState(2);
  const [notificationNotice, setNotificationNotice] = useState(0)

  useState(async () => {
    let stringAction = await AsyncStorage.getItem('@taskTapAction');
    setTapAction(parseInt(stringAction || '2'));
    let string2Action = await AsyncStorage.getItem('@NotificationNotice');
    setNotificationNotice(parseInt(string2Action || '0'));
    setShowNotifications((await AsyncStorage.getItem('@ShowNotifcations') === "true") || true);
  });

  async function handlePress(url: string) {
    // Checking if the link is supported for links with custom URL scheme.
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  };


  function SettingsScreen() {
    return (
      <View style={{ width: '100%', height: '100%', backgroundColor: themee.primary }}>
        <GestureHandlerRootView>
          <ScrollView>

            <View style={styles.settingsScreenTextContainer}>
              <Text style={[textStyles.primaryTextStyle, { color: themee.text }]}>Settings</Text>
            </View>

            <TouchableOpacity onPress={() => setSelectedScreen(1)}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <MaterialCommunityIcons name="theme-light-dark" size={30} color={themee.accent} />
                </View>
                <View style={styles.blankSpace10}></View>

                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Appearance</Text>

              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelectedScreen(2)}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <Ionicons name="notifications-outline" size={30} color={themee.accent} />
                </View>

                <View style={styles.blankSpace10}></View>
                  
                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Notifications</Text>

              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={async () => await handlePress("https://jovial-timepalbusiness.wordpress.com/privacy-policy-2/")}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <Ionicons name="document-text-outline" size={30} color={themee.accent} />
                </View>

                <View style={styles.blankSpace10}></View>
                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Terms and Conditions</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={async () => await handlePress("https://timepal.beehiiv.com/subscribe")}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <MaterialCommunityIcons name="email-newsletter" size={30} color={themee.accent} />
                </View>
                <View style={styles.blankSpace10}></View>
                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Newsletter</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={async () => await handlePress("https://docs.google.com/forms/d/e/1FAIpQLSeXSjJC3T4XPJh2IEaopQTQf9nJ-JR_wUETqiPewKMdjj4vNg/viewform?usp=sf_links")}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <FontAwesome name="bug" size={30} color={themee.accent} />
                </View>
                <View style={styles.blankSpace10}></View>
                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Report a bug</Text>
              </View>
            </TouchableOpacity>
          </ScrollView>

        </GestureHandlerRootView>
      </View>
    );
  }

  function AppearanceScreen() {
    return (
      <GestureHandlerRootView>
        <View style={{ height: '100%', width: '100%', backgroundColor: themee.primary }}>
          <ScrollView>
            <View style={[{ flex: 1 }]}>
              <View style={{ height: screenHeight / 6 }}>
                <TouchableOpacity onPress={() => setSelectedScreen(0)}>
                  <View style={styles.taskDetailsHeader}>
                    <Ionicons name='chevron-back' size={30} color={themee.accent} />
                  </View>
                </TouchableOpacity>
                <View style={styles.blankSpace10} />
              </View>
              <Text style={[textStyles._secondaryTextStyle, { color: themee.text, fontSize: 15, alignSelf: 'flex-start', marginLeft: 10 }]}>
                Choose a theme for your app
              </Text>
              <View style={styles.blankSpace1} />
              {
                (!isLoading) ?
                  <View style={[styles.settingsGroupButton2, { backgroundColor: themee.bottomNavigationBar }]}>

                    <View>
                      <View style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: screenHeight / 8,
                        flexDirection: 'column'
                      }}>
                        <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '500', fontSize: 16 }]}>  Light Theme</Text>
                        <View style={styles.blankSpace1}></View>
                        <Ionicons name="sunny-outline" size={40} color={themee.accent} />
                      </View>


                    </View>

                    <Switch
                      value={themeMode}

                      onValueChange={async (value) => {
                        setThemeMode(value);
                        EventRegister.emit('changeTheme', value);
                        await AsyncStorage.setItem('@Theme', value.toString())
                      }}
                    />
                    <View>
                      <View style={{
                        height: screenHeight / 8,
                        justifyContent: 'center',
                        alignItems: 'center',

                        flexDirection: 'column'
                      }}>
                        <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '500', fontSize: 16 }]}>Dark Theme  </Text>
                        <View style={styles.blankSpace1} />
                        <MaterialIcons name="nightlight-round" size={40} color={themee.accent} />
                      </View>
                    </View>

                  </View> :
                  <Text>
                    Loading...
                  </Text>
              }

              <View style={styles.blankSpace1} />
              <Text style={[textStyles._secondaryTextStyle, { color: themee.text, fontSize: 15, alignSelf: 'flex-start', marginLeft: 10 }]}>
                Choose what tapping a task does
              </Text>
              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '0'); setTapAction(0) }}>
                <View style={[styles.settingsGroupButtonTop, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>
                    <Entypo name="menu" size={24} color={themee.accent} />
                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>Open edit task menu</Text>
                  </View>


                  <RadioButton
                    value="first"
                    status={tapAction === 0 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '0'); setTapAction(0) }}
                    color={themee.accent}

                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '1'); setTapAction(1) }}>
                <View style={[styles.settingsGroupButtonMiddle, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>
                    <Feather name="check-circle" size={24} color={themee.accent} />
                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>Complete task</Text>
                  </View>


                  <RadioButton
                    value="second"
                    status={tapAction === 1 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '1'); setTapAction(1) }}
                    color={themee.accent}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '2');; setTapAction(2) }}>
                <View style={[styles.settingsGroupButtonBottom, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>
                    <Feather name="info" size={24} color={themee.accent} />
                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>Open task details</Text>
                  </View>


                  <RadioButton
                    value="third"
                    status={tapAction == 2 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '2'); setTapAction(2) }}
                    color={themee.accent}
                  />
                </View>
              </TouchableOpacity>




            </View>
            <View style={styles.blankSpace1} />
            <View style={{ justifyContent: "center", alignItems: "center", marginBottom: 15 }}>
              <BannerAd
                unitId={SettingsAppearanceScreenAdId}
                size={'320x50'}
              />
            </View>
            <View style={styles.blankSpace10} />
            <View style={styles.blankSpace10} />
          </ScrollView>
        </View>


      </GestureHandlerRootView>
    );
  }

  function NotificationsScreen() {
    /// for a loading indicator
    const [loading, setLoading] = useState(false);

    async function rescheduleNotifications() {
      setLoading(true);
      // aight les do dis step by step
  
      /// les extract the tasks
      let stringifiedTasks = await AsyncStorage.getItem("@Tasks");
      let tasksJSON = await JSON.parse(stringifiedTasks || '[]');

      let notice = Number(await AsyncStorage.getItem('@NotificationNotice') || '15');

      /// les delete all the current notifications
      await Notifications.cancelAllScheduledNotificationsAsync();

      /// now, let's reschedule
      for(let i = 0; i < tasksJSON.length; i++)
      {
        let timeString = "At " + new Date(tasksJSON[i].taskTime).getHours().toString() + " : " + new Date(tasksJSON[i].taskTime).getMinutes().toString();
        let date = new Date(tasksJSON[i].taskTime);
        await PushNotifications.schedulePushNotification(tasksJSON[i].taskName, timeString , date, { taskSubKey: tasksJSON[i].subKey }, tasksJSON[i].subKey, notice)
      }
      setLoading(false);
      let message = "Succesfully rescheduled " + tasksJSON.length.toString() + " task notifications";
      Alert.alert("Done!", message)
    }
    return (
      <GestureHandlerRootView>
        <View style={{ height: '100%', width: '100%', backgroundColor: themee.primary }}>
        <Spinner
          visible={loading}
          textContent={'Loading...'}
          textStyle={{
            color: '#FFF'
          }}
        />
          <ScrollView>
            <View style={[{ flex: 1 }]}>
              <View style={{ height: screenHeight / 8 }}>
                <TouchableOpacity onPress={() => setSelectedScreen(0)}>
                  <View style={styles.taskDetailsHeader}>
                    <Ionicons name='chevron-back' size={30} color={themee.accent} />
                  </View>
                </TouchableOpacity>

              </View>


              <View style={[styles.settingsGroupButtonTop, { backgroundColor: themee.bottomNavigationBar, borderBottomLeftRadius: screenHeight / 24, borderBottomRightRadius: screenHeight / 24 }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5,
                  flexDirection: 'row'
                }}>

                  <View style={styles.blankSpace10}></View>
                  <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '500', fontSize: 16 }]}>Show Notifications</Text>
                </View>


                <Switch
                  value={ShowNotifications}

                  onValueChange={async (value) => {
                    setShowNotifications(value)
                    await AsyncStorage.setItem('@ShowNotifications', value.toString())
                    if(value == true)
                    {
                      await rescheduleNotifications();
                    }
                    else
                    {
                      await Notifications.cancelAllScheduledNotificationsAsync();
                    }
                  }}
                />
              </View>



              <View style={styles.blankSpace10} />
              <Text style={[textStyles._secondaryTextStyle, { color: themee.text, alignSelf: 'flex-start', marginLeft: 10 }]}>
                Choose when to recieve notification
              </Text>
              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '0') }}>
                <View style={[styles.settingsGroupButtonTop, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>

                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>Instantly</Text>
                  </View>


                  <RadioButton
                    value="first"
                    status={notificationNotice === 0 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@NotificationNotice", '0'); setNotificationNotice(0) }}
                    color={themee.accent}

                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '1') }}>
                <View style={[styles.settingsGroupButtonMiddle, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>

                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>5 minutes before</Text>
                  </View>


                  <RadioButton
                    value="first"
                    status={notificationNotice === 5 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@NotificationNotice", '5'); setNotificationNotice(5) }}
                    color={themee.accent}

                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '1') }}>
                <View style={[styles.settingsGroupButtonMiddle, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>

                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>15 minutes before</Text>
                  </View>


                  <RadioButton
                    value="first"
                    status={notificationNotice === 15 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@NotificationNotice", '15'); setNotificationNotice(15) }}
                    color={themee.accent}

                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={async () => { await AsyncStorage.setItem("@taskTapAction", '2') }}>
                <View style={[styles.settingsGroupButtonBottom, { backgroundColor: themee.bottomNavigationBar }]}>
                  <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: 5,
                    flexDirection: 'row'
                  }}>

                    <View style={styles.blankSpace10}></View>
                    <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '400', fontSize: 16 }]}>30 minutes before</Text>
                  </View>


                  <RadioButton
                    value="first"
                    status={notificationNotice === 30 ? 'checked' : 'unchecked'}
                    onPress={async () => { await AsyncStorage.setItem("@NotificationNotice", '30'); setNotificationNotice(30) }}
                    color={themee.accent}
                  />
                </View>
              </TouchableOpacity>




            </View>
            <TouchableOpacity onPress={async () => {
              await rescheduleNotifications()
            }}>
              <View style={[styles.settingsGroupButtonTop, { backgroundColor: themee.bottomNavigationBar, borderBottomLeftRadius: screenHeight / 24, borderBottomRightRadius: screenHeight / 24 }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5,
                  flexDirection: 'row'
                }}>

                  <View style={styles.blankSpace10}></View>
                  <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left', color: themee.text, fontWeight: '500', fontSize: 16 }]}>Regenerate notifications</Text>
                </View>
  
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%'
                }}>

                  <TouchableOpacity onPress={() => {
                    Alert.alert("What does this do?", "If your notifications are not working properly, this deletes them all and reschedules brand new notifications, just for you!");
                  }}>
                    <AntDesign name="questioncircleo" size={24} color={themee.text} />
                  </TouchableOpacity>
                  
                </View>
                
              </View>
            </TouchableOpacity>
            

            <View style={styles.blankSpace10} />
            <View style={styles.blankSpace10} />
          </ScrollView>
        </View>


      </GestureHandlerRootView>

    );
  }

  return (

    <View style={[styles.backGround]}>
      {
        (selectedScreen == 0) ? <SettingsScreen /> :
          (selectedScreen == 1) ? <AppearanceScreen /> : <NotificationsScreen />
      }
    </View>
  );
}

