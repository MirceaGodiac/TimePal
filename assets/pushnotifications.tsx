import { useState, useEffect, useRef } from "react";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import Constants from "expo-constants";

import { Platform } from "react-native";

export interface PushNotificationState {
    expoPushToken?: Notifications.ExpoPushToken,
    notification?: Notifications.Notification,
}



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
    
    Notifications.addNotificationResponseReceivedListener(response => {
        console.log(response.notification.request.content.body + " <-");
    });
    

    async function registerforPushNotificationsAsync() {
        let token;
        if(Device.isDevice) {
            const {status: existingStatus}:any = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;
            
            if(existingStatus !== 'granted') {
                const { status }:any = await Notifications.getPermissionsAsync();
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

export function schedulePushNotification(className: string, type: string, time: Date, info: {taskSubKey: number}, id: number, notice: number) {
    console.log('notice: ' + notice);
    time.setMinutes(time.getMinutes() - notice);
    time.setSeconds(0);
    // YAAA
    Notifications.scheduleNotificationAsync({   
        content: {
            title: className,
            body: type,
            data: {info: info}
        },
        trigger: {
            channelId: 'default',
            date: time,
        },
        identifier: id.toString()
    });
}