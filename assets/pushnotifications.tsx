import { useState, useEffect, useRef } from "react";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import Constants from "expo-constants";

import { Platform } from "react-native";

export interface PushNotificationState {
    expoPushToken?: Notifications.ExpoPushToken,
    notification?: Notifications.Notification,
}


const get_week = (task_date: Date) =>  { 
    // Create a copy of this date object  
    const target: Date = new Date(task_date);  
  
    // ISO week date weeks start on monday, so correct the day number  
    const dayNr: number = (task_date.getDay() + 6) % 7;  
  
    // Set the target to the thursday of this week so the  
    // target date is in the right year  
    target.setDate(target.getDate() - dayNr + 3);  
  
    // ISO 8601 states that week 1 is the week with january 4th in it  
    const jan4: Date = new Date(target.getFullYear(), 0, 4);  
  
    // Number of days between target date and january 4th  
    const dayDiff: number = (target.getMilliseconds() - jan4.getMilliseconds()) / 86400000;    
  
    if(new Date(target.getFullYear(), 0, 1).getDay() < 5) {
      // Calculate week number: Week 1 (january 4th) plus the    
      // number of weeks between target date and january 4th    
      return 1 + Math.ceil(dayDiff / 7);    
    }
    else {  // jan 4th is on the next week (so next week is week 1)
      return Math.ceil(dayDiff / 7); 
    }
  };

export const usePushNotifications = (): PushNotificationState => {
    Notifications.setNotificationHandler({
        handleNotification: async() => ({
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowAlert: true,
        }),
    });

    const [ expoPushToken, setExpoPushToken ] = useState<
        Notifications.ExpoPushToken | undefined
    >();

    const [ notification, setNotification ] = useState<
        Notifications.Notification | undefined
    >();

    const notificationListener = useRef<Notifications.Subscription>();
    const responceListener = useRef<Notifications.Subscription>();

    async function registerforPushNotificationsAsync() {
        let token;
        if(Device.isDevice) {
            const {status: existingStatus} = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;
            
            if(existingStatus !== 'granted') {
                const { status } = await Notifications.getPermissionsAsync();
                finalStatus = status;
            }

            if(existingStatus !== 'granted') {
                alert('Failed to get push token for notifications (whatever that means)');
                return;
            }

            token = await Notifications.getExpoPushTokenAsync({
                projectId: Constants.expoConfig?.extra?.eas.projectId,
            })
        } else {
            alert('this app is for a phone, notifications will not work on this device');
        }

        if (Platform.OS === 'android') {
            Notifications.setNotificationChannelAsync('default', {
                name: 'default',
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: "#FF231FC",              
            })
        }

        return token;
    }

    return {
        expoPushToken,
        notification,
    }
}

export function schedulePushNotification(className: string, type: string, time: Date, ) {
    //time.setMinutes(time.getMinutes() - 15);
    time.setSeconds(0);
    Notifications.scheduleNotificationAsync({   
        content: {
        title: className,
        body: type
        },
        trigger: {
            channelId: 'default',
            date: time
        },
    });
}