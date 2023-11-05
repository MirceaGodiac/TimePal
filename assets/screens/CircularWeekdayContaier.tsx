import { View, Text, TouchableWithoutFeedback } from "react-native";
import textStyles from "../textstyles";
import styles from "../styles";


const d = new Date();
let day = d.getDay();

type CircularWeekdayContainerProps = {
    weekdayID: number, // Sunday -> 0, Monday -> 1 ...
    weekdayText: String // The stuff to display on the Ui (M, T, W, T ...)
    onTap: Function,
    weekdayDate: number,
  }
const CircularWeekdayContainer: React.FC<CircularWeekdayContainerProps> = ({ weekdayID, weekdayText, onTap, weekdayDate}) => {
    if(day == weekdayID)
    {
        return(
            <TouchableWithoutFeedback onPress={onTap()}>
                <View style={styles.currentWeekdayContainer}>
                    <Text style = {textStyles.weekdayTextStyle}>{weekdayText}</Text>
                    <Text style = {textStyles.weekdayDateStyle}>{weekdayDate}</Text>
                </View>
            </TouchableWithoutFeedback>
        
        )
    }
    else
    return (
        <TouchableWithoutFeedback onPress={onTap()}>
            <View style={styles.weekdayContainer}>
                <Text style = {textStyles.weekdayTextStyle}>{weekdayText}</Text>
                <Text style = {textStyles.weekdayDateStyle}>{weekdayDate}</Text>
            </View>
        </TouchableWithoutFeedback>
        
    )
}

export default CircularWeekdayContainer;