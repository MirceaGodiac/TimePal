import { StyleSheet, Dimensions } from 'react-native';
import colors from './colors';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    backGround: {
      flex: 1,
      backgroundColor: colors.primary,
      justifyContent: 'space-between',
      flexDirection: 'column',
    },
    startupBody: {

      alignContent: 'flex-start',
      flexDirection: 'column',
      margin: 10,
    },
    weekdaysContainer:{
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: screenHeight / 30,
    },
    weekdayContainer:{
      width: screenWidth / 10,
      height: screenWidth / 10,
      borderRadius: screenWidth / 18,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: 'column'
    },
    currentWeekdayContainer: {
      width: screenWidth / 8,
      height: screenWidth / 8,
      borderRadius: screenWidth / 18,
      backgroundColor: colors.accent,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: 'column'
    },
    pastTaskContainer: {
      height: screenHeight / 13,
      margin: 10,
    },
    pastTaskWidgetStyle: {
      backgroundColor: colors.pastTask,
      height: screenHeight / 13,
      borderRadius: 10,
    },
    leftRescheduleButtonStyle: {
      width: screenWidth / 8,
      height: screenWidth / 8,
      borderRadius: 10,
      backgroundColor: colors.accent,
      position: 'absolute',
      right: '3%',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginVertical: 5,
    },
    leftRescheduleButtonStyle2: {
      width: screenWidth / 8,
      height: screenWidth / 8,
      borderRadius: 10,
      backgroundColor: colors.accent,
      justifyContent: 'center',
      position: 'absolute',
      right: '20%',
      alignItems: 'center',
      marginVertical: 5,
    },
    
    rightRescheduleButtonStyle: {
      width: screenWidth / 8,
      height: screenWidth / 8,
      borderRadius: 10,
      backgroundColor: colors.accent,
      justifyContent: 'center',
      position: 'absolute',
      left: '3%',
      alignItems: 'center',
      marginVertical: 5,
    },
    rightRescheduleButtonStyle2: {
      width: screenWidth / 8,
      height: screenWidth / 8,
      borderRadius: 10,
      backgroundColor: colors.accent,
      justifyContent: 'center',
      position: 'absolute',
      left: '20%',
      alignItems: 'center',
      marginVertical: 5,
    },
    curentTaskContainer: {
        backgroundColor: colors.currentTask,
        height: screenHeight / 10,
        margin: 10,
        borderRadius: 15,
        flexDirection: "row",
        justifyContent: 'space-between',
        marginVertical: 5,
    },
    taskContainerTimeBox:{
      marginLeft: screenWidth / 40,
      alignSelf: 'center'
    },
    taskContainerTextBox:{
      marginLeft: screenWidth / 20,
      alignSelf: 'center'
    },
    taskContainerStatusBox:{
      marginHorizontal: screenWidth / 35,
      alignSelf: 'center',
      flexDirection: 'row'
    },
    blankSpace1: {
      width: 3,
      height: 9,
    },
    imageContainer: {
      marginTop: screenHeight / 15,
      height: 50,
      width: screenWidth,
      alignItems: 'center',
      flexDirection:'row',
      justifyContent: 'center',
    },
    imageContainer2: {
      marginTop: screenHeight / 8,
      marginBottom: screenHeight / 15,
      width: screenWidth,
      alignItems: 'center',
      flexDirection:'row',
      justifyContent: 'center',
    },
    imageStyle: {
      borderRadius: 20,
      width: screenWidth / 4,
      height: screenWidth / 4,
      
    },
    imageStyle2: {
      borderRadius: 10,
      width: screenWidth / 2,
      height: screenWidth / 2,
      
    },
    bottomNavigationBar: {
      backgroundColor: colors.bottomNavigationBar,
        height: screenHeight / 13,
        marginHorizontal: 10,
        marginBottom: 10,
        borderRadius: 20,
        flexDirection: "row",
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    plusCircle: {
      backgroundColor: colors.bottomNavigationBar,
      width: screenWidth / 5,
      height: screenWidth / 5,
      borderRadius: screenWidth / 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: screenWidth / 12,
    },
    rowStyle: {
      flexDirection: 'row',
      alignContent: 'flex-start',
    },
    getStartedButton:{
      backgroundColor: colors.accent,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      width: screenWidth / (3 / 2),
      height: screenWidth / 8,
      borderRadius: screenWidth / 20,
      marginBottom: screenHeight / 20,
    },
    inputStyle: {
      height: 60,
      margin: 0,
      padding: 10,
      backgroundColor: colors.bottomNavigationBar,
      borderRadius: 10,
      color: colors.white,
    },
    quoteBox: {
      marginVertical: screenHeight * (1 / 4),
      marginHorizontal: 10,
      height: screenHeight * (1 / 6),
      backgroundColor: colors.bottomNavigationBar,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    blankSpace10: {
      height: screenHeight / 20,
      width: screenWidth / 20,
    },
    newTaskInputStyle: {
      height: 60,
      marginHorizontal: 15,
      padding: 10,
      backgroundColor: colors.bottomNavigationBar,
      borderRadius: 10,
      color: colors.white,
    },
    newTaskButton: {
      backgroundColor: colors.accent,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      width: screenWidth / (3 / 2),
      height: screenWidth / 10,
      borderRadius: 10,
      marginBottom: screenHeight / 20,
    },
    column: {
      justifyContent: 'space-between',
      flexDirection: 'column',
      
    },
    repeatButton: {
      flex: 4,
      backgroundColor: colors.bottomNavigationBar,
      margin: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
    },
    newTaskSelectTimeButton: {
      flex: 4,
      marginHorizontal: 5,
      padding: 10,
      justifyContent: 'space-around',
      flexDirection: 'row',
    },
    dropdownStyle: {
      backgroundColor: colors.bottomNavigationBar,
      color: colors.white,
      width: screenWidth / 2
    },
    row: {
      flexDirection: "row",
      justifyContent: 'space-between',
    },

    repeatButtonsContainer: {
      flex: 4,
      flexDirection: "row",
      justifyContent: 'space-around',
      marginHorizontal: 20,
      marginTop: 25,
      padding: 8,
      backgroundColor: colors.bottomNavigationBar,
      alignItems: 'center',
      borderRadius: 30
    },
    repeatWidgetButtonStyle: {
      height: screenWidth / 10,
      width: screenWidth / (2.5),
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20
    },
    taskDetailsBox: {
      marginHorizontal: 5,
      flex: 4,
      padding: 15,
      backgroundColor: colors.bottomNavigationBar,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    taskTimeBox: {
      flex: 5,
      padding: 10,
      backgroundColor: colors.bottomNavigationBar,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row'
    },
    taskDetailsHeader: {
      height: 40,
      marginTop: 50,
      marginLeft: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    taskDetailsBody: {
      flex: 2,
      marginHorizontal: 10,
      flexDirection: 'column',
      alignItems: 'center'
    },
    taskDetailsTitleContainer: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      margin: 10,
      borderRadius: 10,
    },
    taskDetailContainer: {
      width: screenWidth,
      paddingHorizontal: 20,
      flexDirection: 'row',
      justifyContent: 'flex-start',
    }
  });

export default styles;