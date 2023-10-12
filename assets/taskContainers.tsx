import { Text, View, ScrollView, Touchable, TouchableWithoutFeedback, Alert, } from 'react-native';
import styles from './styles';
import textStyles from './textstyles';
import colors from './colors';
import React from 'react';
import { Feather } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';



type taskContainerBoxProps = {
    timeInterval: string,
    message: string,
    info: string,
    status: number // -1 -> due, 0 -> current, 1 -> past 

  }

  export const CurrentTaskContainer: React.FC<taskContainerBoxProps> = ({timeInterval, message, info, status}) => {
    let time = new Date(timeInterval);
    let a = '';
    if(time.getMinutes() < 10) a = "0";
    return(
      <LinearGradient 
          colors={['#cfac11', '#f2e39d', '#f7f2dc']} 
          style={styles.curentTaskContainer} 
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 0 }}>
            <View style={styles.taskContainerTimeBox}>
            <Text style={textStyles.tertiaryTextStyle}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
          </View>
          <View style={styles.taskContainerTextBox}>
            <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
          </View>
          <View style={styles.taskContainerStatusBox}>
            {info != "" && <Feather name="info" size={24} color="gray" />}
            <Feather name="check-circle" size={24} color="gray" />
            {status == 1 && <AntDesign name="hourglass" size={24} color="gray" />}
          </View>
        </LinearGradient>
    );
  }
  
  export const TaskContainer: React.FC<taskContainerBoxProps> = ({timeInterval, message, info, status}) => {
    let time = new Date(timeInterval);
    let a = '';
    if(time.getMinutes() < 10) a = "0";
    return(
      <TouchableWithoutFeedback 
      >
        <View style={styles.pastTaskContainer}>
          <View style={styles.taskContainerTimeBox}>
            <Text style={textStyles.tertiaryTextStyle}>{time.getHours() + ":" + a + time.getMinutes()}</Text>
          </View>
          <View style={styles.taskContainerTextBox}>
            <Text style={textStyles.tertiaryTextStyle}>{message}</Text>
          </View>
          <View style={styles.taskContainerStatusBox}>
            {info != "" && <Feather name="info" size={24} color={colors.accent} />}
            {info != "" && status == -1 && <View style={styles.blankSpace1} />}
            {status == -1 && <Feather name="check-circle" size={24} color={colors.accent} />}
            {status == 1 && <AntDesign name="hourglass" size={24} color={colors.accent} />}
          </View>
        </View>
      </TouchableWithoutFeedback>
      
    );
  }
  
