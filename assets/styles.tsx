import { StyleSheet, Dimensions } from 'react-native';
import colors from './colors';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  backGround: {
    flex: 1,
    //backgroundColor: colors.primary,
    justifyContent: 'space-between',
    flexDirection: 'column',
  },
  startupBody: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'column',
    margin: 10,
  },
  weekdaysContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: screenHeight / 30,
  },
  weekdayContainer: {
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
    borderRadius: screenWidth / 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: 'column',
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
    backgroundColor: '#e12121',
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
    height: screenHeight / 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: 'space-between',
  },
  taskContainerTimeBox: {
    marginLeft: screenWidth / 40,
    alignSelf: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  taskContainerTextBox: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: screenWidth / 20,
    flex: 1,
    width: '100%', // Set the width to 100%
  },
  taskContainerStatusBox: {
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
    flexDirection: 'row',
    justifyContent: 'center',
  },
  imageContainer2: {
    marginTop: screenHeight / 8,
    marginBottom: screenHeight / 15,
    width: screenWidth,
    alignItems: 'center',
    flexDirection: 'row',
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
    height: screenHeight / 2
  },
  imageStyle3: {
    borderRadius: 10,
    width: screenWidth / 2,
    height: screenWidth / 2,
  },
  imageStyle4: {
    borderRadius: 10,
    width: screenWidth / 1.2,
    height: screenHeight / 6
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
    marginBottom: 30
  },
  rowStyle: {
    flexDirection: 'row',
    alignContent: 'flex-start',
  },
  getStartedButton: {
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
    width: '100%',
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

    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blankSpace10: {
    height: screenHeight / 20,
    width: screenWidth / 20,
  },
  newTaskInputStyle: {
    borderRadius: 10,
    color: colors.white,
    fontSize: 10,
    marginBottom: 5
  },
  newTaskTitleInputStyle: {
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
    width: '20%',
    padding: 5,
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
  },
  taskDetailsTitleContainer: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    margin: 10,
    borderRadius: 10,
  },
  taskDetailContainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  backupsImageContainer: {
    marginTop: 20,
    alignSelf: 'center',
    marginHorizontal: 10,
    height: screenHeight / 3,
    width: '75%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backupsTextContainer: {
    marginTop: 20,
    alignSelf: 'center',
    marginHorizontal: 10,
    height: screenHeight / 3,
    width: '80%'
  },
  backupsPhotoStyle: {
    width: '100%',
    height: '100%'
  },
  settingsScreenTextContainer: {
    width: '100%',
    height: screenHeight / 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsCategoryButton: {
    margin: 10,
    height: screenHeight / 12,
    padding: 10,
    backgroundColor: colors.bottomNavigationBar,
    borderRadius: screenHeight / 24,
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  settingsGroupButtonTop: {
    marginTop: 10,
    marginHorizontal: 10,
    height: screenHeight / 12,
    padding: 10,
    backgroundColor: colors.bottomNavigationBar,
    borderTopLeftRadius: screenHeight / 24,
    borderTopRightRadius: screenHeight / 24,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  settingsGroupButtonMiddle: {
    marginHorizontal: 10,
    height: screenHeight / 12,
    padding: 10,
    backgroundColor: colors.bottomNavigationBar,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  settingsGroupButtonBottom: {
    marginHorizontal: 10,
    marginBottom: 10,
    height: screenHeight / 12,
    padding: 10,
    backgroundColor: colors.bottomNavigationBar,
    borderBottomLeftRadius: screenHeight / 24,
    borderBottomRightRadius: screenHeight / 24,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  settingsGroupButton2: {
    marginHorizontal: 10,
    marginBottom: 10,
    height: screenHeight / 6,
    padding: 10,
    backgroundColor: colors.bottomNavigationBar,
    borderRadius: screenHeight / 24,
    justifyContent: 'space-between',
    flexDirection: 'row',
  }
});

export default styles;