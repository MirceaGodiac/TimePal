import { StyleSheet, Dimensions } from 'react-native';
import colors from './colors';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const textStyles = StyleSheet.create({
    
    
    weekdayTextStyle: {
        fontSize: 18,
        fontWeight: '400',
        color: colors.white,
    },
    weekdayDateStyle: {
        fontSize: 13,
        fontWeight: '400',
        color: colors.white,
    },
    primaryTextStyle:{
        alignSelf: 'center',
        fontSize: 35,
        fontWeight: '500',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    secondaryTextStyle: {
        marginTop: screenHeight / 25,
        marginLeft: screenWidth / 20,
        marginBottom: screenHeight / 40,
        alignSelf: "flex-start",
        fontSize: 20,
        fontWeight: '300',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    homeScreenSecondaryTextStyle: {
        marginTop: screenHeight / 25,
        marginLeft: screenWidth / 20,
        marginBottom: screenHeight / 40,
        alignSelf: "flex-start",
        fontSize: 25,
        fontWeight: '500',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    _secondaryTextStyle: {
        alignSelf: 'center',
        fontSize: 20,
        fontWeight: '500',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    tertiaryTextStyle: {
        alignSelf: "center",
        fontSize: 20,
        fontWeight: '600',
        color: colors.grey,
        //fontFamily: 'Mont-light',
    },
    startupPrimaryTextStyle: {
        alignSelf: 'flex-start',
        fontSize: 35,
        fontWeight: '500',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    startupPrimaryTextStyle_accent: {
        alignSelf: 'flex-start',
        fontSize: 35,
        fontWeight: '500',
        color: colors.accent,
        //fontFamily: 'Mont-light',
    },
    startupSecondaryTextStyle: {
        alignSelf: 'flex-start',
        fontSize: 20,
        fontWeight: '500',
        color: colors.white,
        //fontFamily: 'Mont-light',
    },
    startupButtonTextStyle: {
        alignSelf: "center",
        fontSize: 20,
        fontWeight: '800',
        color: colors.primary,
        //fontFamily: 'Mont-light',
    },
    dropdownTextStyle: {
        color: colors.white,
        
    }
  });

export default textStyles;