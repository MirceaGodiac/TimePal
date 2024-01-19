import { Text, View, ScrollView, Image, Dimensions, Switch } from 'react-native';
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
const adUnitId = TestIds.BANNER;

export default function SettingsPage() {
  const [selectedScreen, setSelectedScreen] = useState(0);
  const themeExtract: any = useContext(themeContext);

  const [themeMode, setThemeMode] = useState(themeExtract.theme == 'dark');
  const themee = themeMode ? theme.dark : theme.light;
  const [isLoading, setIsLoading] = useState(false);
  const [tapAction, setTapAction] = useState(0);
  const [notificationNotice, setNotificationNotice] = useState(0)

  useState(async () => {
    let stringAction = await AsyncStorage.getItem('@taskTapAction');
    setTapAction(parseInt(stringAction || '0'));
    let string2Action = await AsyncStorage.getItem('@NotificationNotice');
    setNotificationNotice(parseInt(string2Action || '0'));
  });

  function SettingsScreen() {
    return (
      <View style={{ width: '100%', height: '100%', backgroundColor: themee.primary }}>
        <GestureHandlerRootView>
          <ScrollView>

            <View style={styles.settingsScreenTextContainer}>
              <Text style={textStyles.primaryTextStyle}>Settings</Text>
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
                <View style={{ flexDirection: 'column' }}>
                  <Text style={[textStyles._secondaryTextStyle, { alignSelf: 'baseline' }]}>Appearance</Text>
                  <Text style={{ color: colors.grey }}>Theme · Accent color</Text>
                </View>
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
                <View style={{ flexDirection: 'column' }}>
                  <Text style={[textStyles._secondaryTextStyle, { alignSelf: 'baseline' }]}>Notifications</Text>
                  <Text style={{ color: colors.grey }}>Notice · Sound · More</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelectedScreen(3)}>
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

            <TouchableOpacity onPress={() => setSelectedScreen(4)}>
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

            <TouchableOpacity onPress={() => setSelectedScreen(5)}>
              <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
                <View style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: 5
                }}>
                  <AntDesign name="sharealt" size={30} color={themee.accent} />
                </View>
                <View style={styles.blankSpace10}></View>
                <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Share with friends</Text>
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
              <View style={{ height: screenHeight / 4 }}>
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
            unitId={adUnitId}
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
    return (
      <GestureHandlerRootView>
        <View style={{ height: '100%', width: '100%', backgroundColor: themee.primary }}>
          <ScrollView>
            <View style={[{ flex: 1 }]}>
              <View style={{ height: screenHeight / 4 }}>
                <TouchableOpacity onPress={() => setSelectedScreen(0)}>
                  <View style={styles.taskDetailsHeader}>
                    <Ionicons name='chevron-back' size={30} color={themee.accent} />
                  </View>
                </TouchableOpacity>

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
            <View style={styles.blankSpace10} />
            <View style={{ justifyContent: "center", alignItems: "center", marginBottom: 15 }}>
              <BannerAd
                unitId={adUnitId}
                size={'320x100'}
              />
            </View>
            <View style={styles.blankSpace10} />
            <View style={styles.blankSpace10} />
          </ScrollView>
        </View>


      </GestureHandlerRootView>

    );
  }

  function TermsAndConditionsScreen() {
    return (
      <GestureHandlerRootView>
        <View style={[styles.backGround, { backgroundColor: themeMode == true ? theme.dark.primary : theme.light.primary }]}>
          <View>
            <TouchableOpacity onPress={() => setSelectedScreen(0)}>
              <View style={styles.taskDetailsHeader}>
                <Ionicons name='chevron-back' size={30} color={themee.accent} />
              </View>
            </TouchableOpacity>
            <View style={styles.blankSpace10} />
          </View>
          <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
            <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 5
            }}>
              <Ionicons name="document-text-outline" size={30} color={themee.accent} />
            </View>

            <View style={styles.blankSpace10}></View>
            <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Theme</Text>
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  function NewsletterScreen() {
    return (
      <GestureHandlerRootView>
        <View style={[styles.backGround, { backgroundColor: themeMode == true ? theme.dark.primary : theme.light.primary }]}>
          <View>
            <TouchableOpacity onPress={() => setSelectedScreen(0)}>
              <View style={styles.taskDetailsHeader}>
                <Ionicons name='chevron-back' size={30} color={themee.accent} />
              </View>
            </TouchableOpacity>
            <View style={styles.blankSpace10} />
          </View>
          <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
            <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 5
            }}>
              <Ionicons name="document-text-outline" size={30} color={themee.accent} />
            </View>

            <View style={styles.blankSpace10}></View>
            <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Theme</Text>
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  function ShareScreen() {
    return (
      <GestureHandlerRootView>
        <View style={[styles.backGround, { backgroundColor: themeMode == true ? theme.dark.primary : theme.light.primary }]}>
          <View>
            <TouchableOpacity onPress={() => setSelectedScreen(0)}>
              <View style={styles.taskDetailsHeader}>
                <Ionicons name='chevron-back' size={30} color={themee.accent} />
              </View>
            </TouchableOpacity>
            <View style={styles.blankSpace10} />
          </View>
          <View style={[styles.settingsCategoryButton, { backgroundColor: themee.bottomNavigationBar }]}>
            <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 5
            }}>
              <Ionicons name="document-text-outline" size={30} color={themee.accent} />
            </View>

            <View style={styles.blankSpace10}></View>
            <Text style={[textStyles._secondaryTextStyle, { textAlign: 'left' }]}>Theme</Text>
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  return (

    <View style={[styles.backGround]}>
      {
        (selectedScreen == 0) ? <SettingsScreen /> :
          (selectedScreen == 1) ? <AppearanceScreen /> :
            (selectedScreen == 2) ? <NotificationsScreen /> :
              (selectedScreen == 3) ? <TermsAndConditionsScreen /> :
                (selectedScreen == 4) ? <NewsletterScreen /> : <ShareScreen />
      }
    </View>






  );

}

