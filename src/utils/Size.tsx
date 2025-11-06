import { Dimensions } from 'react-native';

// Get the full screen dimensions (including status bar, navigation bar, etc.)
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

// Get the application window dimensions (excluding status bar, navigation bar if applicable)
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


export {
    screenHeight,
    screenWidth
}