import { View, Text, TouchableWithoutFeedback } from "react-native";
import textStyles from "../textstyles";
import styles from "../styles";
import { useContext } from "react";
import themeContext from "../config/themeContext";

type CircularWeekdayContainerProps = {
    weekdayText: String // The stuff to display on the Ui (M, T, W, T ...)
    weekdayDate: number,
}

export const CurrentCircularWeekdayContainer: React.FC<CircularWeekdayContainerProps> = ({ weekdayText, weekdayDate }) => {
    const theme: any = useContext(themeContext);
    return (
        <TouchableWithoutFeedback >
            <View style={[styles.currentWeekdayContainer, { backgroundColor: theme.accent }]}>
                <Text style={[textStyles.weekdayTextStyle, { color: theme.grey }]}>{weekdayText}</Text>
                <Text style={[textStyles.weekdayDateStyle, { color: theme.grey }]}>{weekdayDate}</Text>
            </View>
        </TouchableWithoutFeedback>

    )

}

const CircularWeekdayContainer: React.FC<CircularWeekdayContainerProps> = ({ weekdayText, weekdayDate }) => {
    const theme: any = useContext(themeContext);
    return (
        <TouchableWithoutFeedback >
            <View style={[styles.currentWeekdayContainer, { backgroundColor: theme.primary }]}>
                <Text style={[textStyles.weekdayTextStyle, { color: theme.grey }]}>{weekdayText}</Text>
                <Text style={[textStyles.weekdayDateStyle, { color: theme.grey }]}>{weekdayDate}</Text>
            </View>
        </TouchableWithoutFeedback>

    )
}

export default CircularWeekdayContainer;
