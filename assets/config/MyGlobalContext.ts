import { createContext, useContext } from 'react';


// is Logged in data for conditional ui rendering based on globally enabled/disabled hooks
export type userData = {
    isLoggedIn: boolean;
    setIsLoggedIn: (value: boolean) => void;
    tasks: any;
    setTasks: (value: any) => void;
    name: string;
    setName: (value: string) => void;
    currentScreen: number;
    setCurrentScreen: (value: number) => void;
    notificationDescription: {title: string, description: string};
    setNotificationDescription: (value: {title: string, description: string, time: string}) => void;
}

const today_date = new Date();

export const GlobalUserDataContext = createContext<userData>({
    isLoggedIn: false,
    setIsLoggedIn: () => {},
    tasks: [],
    setTasks: () => {},
    name: '',
    setName: () => {},
    currentScreen: 0,
    setCurrentScreen: () => {},
    notificationDescription: {title: 'Loading...', description: "Loading..."},
    setNotificationDescription: () => {},
})

export const useGlobalUserDataContext = () => useContext(GlobalUserDataContext);


