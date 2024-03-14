import { useState, useEffect, useRef } from "react";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import Constants from "expo-constants";

import { Platform } from "react-native";

export interface PushNotificationState {
    expoPushToken?: Notifications.ExpoPushToken,
    notification?: Notifications.Notification,
}

export function schedulePushNotification(className: string, type: string, time: Date, info: {taskSubKey: number}, id: number, notice: number) {
    console.log('notice: ' + notice);
    time.setMinutes(time.getMinutes() - notice);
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