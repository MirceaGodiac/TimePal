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
})

export const useGlobalUserDataContext = () => useContext(GlobalUserDataContext);


