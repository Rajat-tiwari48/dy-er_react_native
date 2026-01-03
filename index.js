
import {AppRegistry, LogBox, Text, TextInput, } from 'react-native';
import App from './src/Navigation/StackNavigator';
   import App1 from './App1';


import {name as appName} from './app.json';
AppRegistry.registerComponent(appName, () => App);
LogBox.ignoreAllLogs()





