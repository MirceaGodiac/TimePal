import HomeScreen from './HomeScreen';
import Calendar from './Calendar';
import Friends from './FriendsScreen';
import Settings from './Settings';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import colors from '../colors';

const Tab = createBottomTabNavigator();

const Tabs = () => {
    return(
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.grey,
            
            headerShown: false,
            tabBarLabelStyle: {
                fontSize: 15,
            },
            tabBarStyle: {
                margin: 10,
                backgroundColor: colors.bottomNavigationBar,
                shadowColor: colors.bottomNavigationBar
            }
        }}>
            <Tab.Screen name='Home' component={HomeScreen} />
            <Tab.Screen name='Calendar' component={Calendar} />
            <Tab.Screen name='Friends' component={Friends} />
            <Tab.Screen name='Settings' component={Settings} />
        </Tab.Navigator>
    )
}

export default Tabs;