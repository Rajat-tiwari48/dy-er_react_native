import React, { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Login from "../Screens/Auth/Login";
// import Verify from "../Screens/Auth/Verify";
// import SignupPart1 from "../Screens/Auth/SignupPart1";
// import SignupPart2 from "../Screens/Auth/SignupPart2";
// import CongratsScreen from "../Screens/Auth/CongratsScreen";
import { LogLevel, OneSignal } from 'react-native-onesignal';
import { Provider, useDispatch } from "react-redux";
import store from "../Redux/Store";
import Splash from "../Screens/Auth/Splash";
import FlashMessage from "react-native-flash-message";
import mainStyle from "../Theme/Styles";
import ScanScreen from "../Screens/Other/ScanScreen";
import { Alert, DeviceEventEmitter, NativeModules, Platform, View, StatusBar } from "react-native";
import ShortProfile from "../Screens/Profile/ShortProfile";
import CompleteProfile from "../Screens/Profile/CompleteProfile";
import MasterSearch from "../Screens/Other/MasterSearch/MasterSearch";
import DialerScreen from "../Screens/Dialer/DialerScreen";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import BottomTabNavigator from "./BottomTabNavigator";
import SelectContact from "../Screens/Other/SelectContact";
import SharedContactProfile from "../Screens/Profile/SharedContactProfile";
// import Welcome from "../Screens/Business/Welcome";
// import GSTINScreen from "../Screens/Business/GSTINScreen";
// import CongratsBusScreen from "../Screens/Business/CongratsBusScreen";
// import BusinessAddress from "../Screens/Business/BusinessAddress";
import BusinessAds from "../Screens/Business/BusinessAds";
import ImageViewer from "../Component/ImageViewer";
// import BusinessProfile from "../Screens/Business/BusinessProfile";
import CallHistory from "../Screens/TabScreens/RecentTab/CallHistory";
// import MyBusinessProfile from "../Screens/Business/MyBusinessProfile";
import StatusDashboard from "../Screens/TabScreens/StatusTab/StatusView/StatusDashboard";
import StatusListScreen from "../Screens/TabScreens/StatusTab/StatusListScreen/StatusListScreen";
import StatusPagerView from "../Screens/TabScreens/StatusTab/StatusView/StatusPagerView";
import * as NavigationService from "./NavigationService";
import { navigationRef } from "./NavigationService";
import StatusTimelineScreen from "../Screens/TabScreens/StatusTab/StatusTimeline/StatusTimelineScreen";
import SuggestionList from "../Screens/TabScreens/TimelineTab/SuggestionList";
import SettingScreen from "../Screens/Settings/SettingScreen";
import Settingheader from "../Screens/Settings/Settingheader";
import Blocklist from "../Screens/Settings/Blocklist";
import Spamlist from "../Screens/Settings/Spamlist";
import SettingListView from "../Screens/Settings/SettingListView";
import MyStatusList from "../Screens/TabScreens/StatusTab/MyStatus/MyStatusList";
import StatusPrivacyList from "../Screens/TabScreens/StatusTab/StatusTimeline/StatusPrivacyList";
import StatusSearchScreen from "../Screens/TabScreens/StatusTab/StatusListScreen/StatusSearchScreen";
import StatusTextTimeline from "../Screens/TabScreens/StatusTab/StatusTimeline/StatusTextTimeline/StatusTextTimeline";
import FavList from "../Component/FavList";
import StatusCameraScreen from "../Screens/TabScreens/StatusTab/StatusPicker/src/CamGalleryModule/StatusCameraScreen";
import CreateContact from "../Screens/Profile/CreateContact";
import FriendRequest from "../Screens/TabScreens/TimelineTab/FriendRequest";
import LocationNotification from "../Screens/TabScreens/TimelineTab/LocationNotification";
import { colors, url } from '../Theme';
import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from '../LocalDB/ContactDB';
import ReviewScreen from "../Screens/Other/ReviewScreen";
// import ReviewsDetailScreen from "../Screens/Other/ReviewsDetailScreen";
import ServiceSelectionScreen from "../Screens/Other/ServiceSelectionScreen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { updateSwitchProfile, updateUserData } from "../Redux/Actions/UserAction";
import { updateGroupNames } from "../Redux/Actions/DeviceDataAction";
// import CallHistoryList from "../Screens/TabScreens/RecentTab/CallHistoryList";
import LoadingScreen from "../Component/LoadingScreen";
import NetworkStatus from "../Screens/Other/NetworkStatus";
import ErrorBoundary from "../Component/ErrorBoundary";
import CreateBusinessStep1 from "../Screens/Profile/NewProfile/screens/CreateBusinessStep1";
import MyProfileScreen from "../Screens/Profile/NewProfile/screens/MyProfileScreen";
import CreateBusinessStep2 from "../Screens/Profile/NewProfile/screens/CreateBusinessStep2";
import BusinessSuccessScreen from "../Screens/Profile/NewProfile/screens/BusinessSuccessScreen";
import MyProfileScreenwithBusiness from "../Screens/Profile/NewProfile/screens/MyProfileWithBusiness";
import MyBusinessClients from "../Screens/Profile/NewProfile/screens/MyBusinessClients";
import MyBusinessPromote from "../Screens/Profile/NewProfile/screens/MyBusinessPromote";
import SettingsScreen from "../Screens/Profile/NewProfile/SettingsScreen";
import RenameGroupsScreen from "../Screens/Profile/NewProfile/SettingComponent/RenameGroupsScreen";
import BloodGroupVisibilityScreen from "../Screens/Profile/NewProfile/SettingComponent/BloodGroupVisibilityScreen";
import ClearCallHistoryScreen from "../Screens/Profile/NewProfile/SettingComponent/ClearCallHistoryScreen";
import SelectAccountToDeleteScreen from "../Screens/Profile/NewProfile/SettingComponent/SelectAccountToDeleteScreen";
import DeleteAccountScreen from "../Screens/Profile/NewProfile/SettingComponent/DeleteAccountScreen";
import ChatUIScreen from "../Screens/Profile/NewProfile/HomeScreen/chatScreen";
import ServicesListingScreen from "../Screens/Profile/NewProfile/serviceNearMe/ServicesListingScreen";
import RateServiceScreen from "../Screens/Profile/NewProfile/serviceNearMe/RateServiceScreen";
import SuccessScreen from "../Screens/Profile/NewProfile/serviceNearMe/SuccessScreen";
import ContactsScreen from "../Screens/Profile/NewProfile/ContactsScreen";
import AddOrEditContactScreen from "../Screens/Profile/NewProfile/AddOrEditContactScreen";
import MyHypesScreen from "../Screens/Profile/NewProfile/MyHypes";
import Login from "../Screens/Profile/NewProfile/Auth/Login";
import Verify from "../Screens/Profile/NewProfile/Auth/Verify";
import SignupPart1 from "../Screens/Profile/NewProfile/Auth/SignupPart1";
import SignupPart2 from "../Screens/Profile/NewProfile/Auth/SignupPart2";
import CongratsScreen from "../Screens/Profile/NewProfile/Auth/CongratsScreen";
// import MyBusinessProfile from '../Screens/Profile/NewProfile/screens/MyBusinessProfile';
import BusinessProfile from "../Screens/Profile/NewProfile/BusinessScreenNew";
import ReviewsDetailScreen from "../Screens/Profile/NewProfile/ReviewScreenBusiness";
import Welcome from "../Screens/Profile/NewProfile/screens/BusinessScreenNew/CreateBusinessProfileStep1";
import GSTINScreen from "../Screens/Profile/NewProfile/screens/BusinessScreenNew/GSTINScreen";
import CongratsBusScreen from "../Screens/Profile/NewProfile/screens/BusinessScreenNew/CongratsBusScreen";
import BusinessAddress from "../Screens/Profile/NewProfile/screens/BusinessScreenNew/CreateBusinessProfileStep2";
import MyBusinessProfile from "../Screens/Profile/NewProfile/screens/MyBusinessProfile";
import MessagesScreen from "../Screens/Profile/NewProfile/screens/MessageScreen";
import PersonalChatScreen from "../Screens/Profile/NewProfile/screens/MessageChatScreen";
import HypesScreen from "../Screens/Profile/NewProfile/HypesPage";
import Colors from "../Theme/Colors";

export var GLOBAL_VARIABLE = false;

const state = store.getState()
const Stack = createNativeStackNavigator()
var default_screen = "Splash"
const { ContactsModule } = NativeModules;
const HypesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HypesMain" component={HypesScreen} />
    <Stack.Screen
      name="MyHypesScreen"
      component={MyHypesScreen}
      options={{ animation: 'slide_from_right' }}
    />
  </Stack.Navigator>
);

const StackNavigator = () => {



  console.log("default_screen", default_screen);


  OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  OneSignal.initialize(url.OnesignalAppid);
  OneSignal.Notifications.requestPermission(true);

  // Add the event listener
  OneSignal.Notifications.addEventListener('click', handleNotificationClick);


  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={default_screen}
        screenOptions={{
          gestureEnabled: Platform.OS === "ios" ? true : false,
          headerShown: false,
          animation: "none"
        }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Blocklist" component={Blocklist} />
        <Stack.Screen name="Spamlist" component={Spamlist} />
        <Stack.Screen name="SettingScreen" component={SettingScreen} />
        <Stack.Screen name="Settingheader" component={Settingheader} />
        <Stack.Screen name="SettingListView" component={SettingListView} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Verify" component={Verify} />
        <Stack.Screen name="SignupPart1" component={SignupPart1} />
        <Stack.Screen name="SignupPart2" component={SignupPart2} />
        <Stack.Screen name="CongratsScreen" component={CongratsScreen} />
        <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
        <Stack.Screen name="ScanScreen" component={ScanScreen} />
        <Stack.Screen name="ShortProfile" component={ShortProfile} />
        <Stack.Screen name="CompleteProfile" component={CompleteProfile} />
        <Stack.Screen name="MasterSearch" component={MasterSearch} />
        <Stack.Screen name="DialerScreen" component={DialerScreen} />
        <Stack.Screen name="SelectContact" component={SelectContact} />
        <Stack.Screen name="SharedContactProfile" component={SharedContactProfile} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="GSTINScreen" component={GSTINScreen} />
        <Stack.Screen name="CongratsBusScreen" component={CongratsBusScreen} />
        <Stack.Screen name="BusinessAddress" component={BusinessAddress} />
        <Stack.Screen name="BusinessAds" component={BusinessAds} />
        <Stack.Screen name="ImageViewer" component={ImageViewer} />
        <Stack.Screen name="BusinessProfile" component={BusinessProfile} />
        <Stack.Screen name="CallHistory" component={CallHistory} />
        <Stack.Screen name="MyBusinessProfile" component={MyBusinessProfile} />
        <Stack.Screen name="StatusDashboard" component={StatusDashboard} />
        <Stack.Screen name="StatusListScreen" component={StatusListScreen} />
        <Stack.Screen name="StatusPagerView" component={StatusPagerView} />
        <Stack.Screen name="MyStatusList" component={MyStatusList} />
        <Stack.Screen name="StatusTimelineScreen" component={StatusTimelineScreen} />
        <Stack.Screen name="StatusPrivacyList" component={StatusPrivacyList} />
        <Stack.Screen name="SuggestionList" component={SuggestionList} />
        <Stack.Screen name="StatusSearchScreen" component={StatusSearchScreen} />
        <Stack.Screen name="StatusTextTimeline" component={StatusTextTimeline} />
        <Stack.Screen name="FavList" component={FavList} />
        <Stack.Screen name="StatusCameraScreen" component={StatusCameraScreen} />
        <Stack.Screen name="CreateContact" component={CreateContact} />
        <Stack.Screen name="FriendRequest" component={FriendRequest} />
        <Stack.Screen name="LocationNotification" component={LocationNotification} />
        <Stack.Screen name="ReviewScreen" component={ReviewScreen} />
        <Stack.Screen name="ReviewsDetailScreen" component={ReviewsDetailScreen} />
        <Stack.Screen name="ServiceSelectionScreen" component={ServiceSelectionScreen} />
        <Stack.Screen name="MyHypesScreens" component={MyHypesScreen} />
        <Stack.Screen name="HypesScreen" component={HypesStack} />
        <Stack.Screen
          name="CompleteChatScreen"
          component={PersonalChatScreen}
        />
        {/* <Stack.Screen name="CallHistoryList" component={CallHistoryList} /> */}


        {/* //new screens can be added here */}
        <Stack.Screen name="MyProfileScreen2" component={MyProfileScreen} />
        <Stack.Screen
          name="CreateBusinessStep1"
          component={CreateBusinessStep1}
        />
        <Stack.Screen
          name="CreateBusinessStep2"
          component={CreateBusinessStep2}
        />
        <Stack.Screen
          name="BusinessSuccessScreen"
          component={BusinessSuccessScreen}
        />
        <Stack.Screen
          name="MyProfileWithBusiness"
          component={MyProfileScreenwithBusiness}
        />
        {/* <Stack.Screen
          name="MyBusinessProfile1"
          component={MyBusinessProfile}
        /> */}
        <Stack.Screen name="MyBusinessClients" component={MyBusinessClients} />
        <Stack.Screen name="MyBusinessPromote" component={MyBusinessPromote} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="RenameGroups" component={RenameGroupsScreen} />
        <Stack.Screen
          name="BloodGroupVisibility"
          component={BloodGroupVisibilityScreen}
        />
        <Stack.Screen
          name="ClearCallHistory"
          component={ClearCallHistoryScreen}
        />
        <Stack.Screen
          name="SelectAccountToDelete"
          component={SelectAccountToDeleteScreen}
        />
        <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
        <Stack.Screen name="ChatUI" component={ChatUIScreen} />
        <Stack.Screen name="ServiceListing" component={ServicesListingScreen} />
        {/* <Stack.Screen name="SelectService" component={SelectServiceScreen} /> */}
        <Stack.Screen name="RateService" component={RateServiceScreen} />
        <Stack.Screen name="SuccessScreen" component={SuccessScreen} />
        <Stack.Screen name="ContactsScreen" component={ContactsScreen} />
        <Stack.Screen
          name="AddOrEditContact"
          component={AddOrEditContactScreen}
          options={{ headerTitle: 'Contact' }}
        />


      </Stack.Navigator>
    </NavigationContainer>
  )
}


const normalizePhoneNumber = (phoneNumber: string) => {
  // Remove any non-numeric characters except the leading '+'
  const cleanedNumber = phoneNumber.replace(/[^\d+]/g, '');
  // console.log("cleanedNumber",cleanedNumber);
  // Check for an international prefix or leading zero
  if (cleanedNumber.startsWith('+91')) {
    // Indian international format
    return cleanedNumber.slice(3); // Remove '+91'
  } else if (cleanedNumber.startsWith('0')) {
    // Local format that starts with 0
    return cleanedNumber.slice(1); // Remove leading '0'
  }
  // console.log("cleanedNumber",cleanedNumber);

  return cleanedNumber;
};



const checkAllNumbersInDB = (data: any) => {
  const normalizedNumber = normalizePhoneNumber(data);
  // console.log('nor num', normalizedNumber);

  if (checkContactInLocalDBNum(normalizedNumber)) {
    return normalizedNumber;
  }
  if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
    return `+91${normalizedNumber}`;
  }
  if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
    return `0${normalizedNumber}`;
  }

  return false;
};


const handleNotificationClick = (event: any) => {
  console.log('Notification clicked:' + event);
  // setNavigateBool(true)

  console.log("state.user.userData", JSON.stringify(state.user.userData));
  // const isLogin = state.user?.userData?.id !== undefined;
  // const userData = state.user?.userData

  // console.log("islogin",isLogin);
  // if(userData!=null){
  //   // alert("ddd")
  //   console.log('userDta',JSON.stringify(userData));

  // }


  GLOBAL_VARIABLE = true;

  var phone_num = event.notification.additionalData.phoneNumber;


  let numbr = checkAllNumbersInDB(phone_num);

  let data = getContactInLocalDBWithNumber(numbr);


  if (data != null) {

    console.log('Notification clicked:', event.notification.additionalData.phoneNumber);
    navigationRef?.current?.navigate('CompleteProfile', {
      data: data,
      comingFrom: 'savedContact',
      timeline: true
    });
  }
  else {

    ContactsModule.getContactByPhoneNumberFromFile(
      phone_num,
      (contact: any) => {
        const parsedContact = JSON.parse(contact);


        // alert("else part     "+JSON.stringify(parsedContact));
        navigationRef?.current?.navigate('CompleteProfile', {
          data: parsedContact,
          comingFrom: 'savedContact',
          timeline: true
        });


      },
      (error: any) => {

      }
    );

  }


};


const App = () => {

  const [greeting, setGreeting] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchGreeting = async () => {
      try {
        const intent = await NativeModules.CallModule.getIntent();

        default_screen = intent;
      } catch (error) {
        console.error("Failed to get intent:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGreeting();
  }, []);

  useEffect(() => {
    const fetchGreeting = async () => {
      try {
        const subscription = DeviceEventEmitter.addListener('MyProfileButtonClick', event => {
          console.log('MyProfileButtonClick:', event.message);

          const parsedData = JSON.parse(event.message);
          console.log('Parsed Event Data:', parsedData);
          navigationRef?.current?.navigate('CompleteProfile', { data: parsedData, comingFrom: 'savedContact', timeline: false, });


        });

        const subscription2 = DeviceEventEmitter.addListener('AddContactButtonClick', event => {
          const parsedData = JSON.parse(event.message);
          console.log('MyProfileButtonClick:', parsedData.phone_number);

          navigationRef?.current?.navigate('CreateContact', { data: parsedData.phone_number });
        });


      } catch (error) {
        console.error("Failed to get intent:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGreeting();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' }}>
        {/* <ActivityIndicator size="large" color={Colors.hex_0000ff} /> */}
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ErrorBoundary>
          <Provider store={store}>
            <NetworkStatus />
            <StackNavigator />
            <FlashMessage
              position={'center'}
              floating={true}
              duration={2000}
              style={mainStyle.flashMessage}
              textStyle={mainStyle.flashTitle} />
            {/* <NotificationPopup /> */}
          </Provider>
        </ErrorBoundary>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default App;


// import React, {useEffect, useState} from 'react';
// import {NavigationContainer} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// // import Login from "../Screens/Auth/Login";
// // import Verify from "../Screens/Auth/Verify";
// // import SignupPart1 from "../Screens/Auth/SignupPart1";
// // import SignupPart2 from "../Screens/Auth/SignupPart2";
// // import CongratsScreen from "../Screens/Auth/CongratsScreen";
// import {LogLevel, OneSignal} from 'react-native-onesignal';
// import {Provider, useDispatch} from 'react-redux';
// import store from '../Redux/Store';
// // import Splash from '../Screens/Auth/Splash';
// import FlashMessage from 'react-native-flash-message';
// import mainStyle from '../Theme/Styles';
// import ScanScreen from '../Screens/Other/ScanScreen';
// import {
//   Alert,
//   DeviceEventEmitter,
//   NativeModules,
//   Platform,
//   View,
// } from 'react-native';
// import ShortProfile from '../Screens/Profile/ShortProfile';
// import CompleteProfile from '../Screens/Profile/CompleteProfile';
// import MasterSearch from '../Screens/Other/MasterSearch/MasterSearch';
// import DialerScreen from '../Screens/Dialer/DialerScreen';
// import {GestureHandlerRootView} from 'react-native-gesture-handler';
// import BottomTabNavigator from './BottomTabNavigator';
// import SelectContact from '../Screens/Other/SelectContact';
// import SharedContactProfile from '../Screens/Profile/SharedContactProfile';
// import Welcome from '../Screens/Business/Welcome';
// import GSTINScreen from '../Screens/Business/GSTINScreen';
// import CongratsBusScreen from '../Screens/Business/CongratsBusScreen';
// import BusinessAddress from '../Screens/Business/BusinessAddress';
// import BusinessAds from '../Screens/Business/BusinessAds';
// import ImageViewer from '../Component/ImageViewer';
// import BusinessProfile from '../Screens/Business/BusinessProfile';
// import CallHistory from '../Screens/TabScreens/RecentTab/CallHistory';
// // import MyBusinessProfile from '../Screens/Business/MyBusinessProfile';
// import StatusDashboard from '../Screens/TabScreens/StatusTab/StatusView/StatusDashboard';
// import StatusListScreen from '../Screens/TabScreens/StatusTab/StatusListScreen/StatusListScreen';
// import StatusPagerView from '../Screens/TabScreens/StatusTab/StatusView/StatusPagerView';
// import {navigationRef} from './NavigationService';
// import StatusTimelineScreen from '../Screens/TabScreens/StatusTab/StatusTimeline/StatusTimelineScreen';
// import SuggestionList from '../Screens/TabScreens/TimelineTab/SuggestionList';
// import SettingScreen from '../Screens/Settings/SettingScreen';
// import Settingheader from '../Screens/Settings/Settingheader';
// import Blocklist from '../Screens/Settings/Blocklist';
// import Spamlist from '../Screens/Settings/Spamlist';
// import SettingListView from '../Screens/Settings/SettingListView';
// import MyStatusList from '../Screens/TabScreens/StatusTab/MyStatus/MyStatusList';
// import StatusPrivacyList from '../Screens/TabScreens/StatusTab/StatusTimeline/StatusPrivacyList';
// import StatusSearchScreen from '../Screens/TabScreens/StatusTab/StatusListScreen/StatusSearchScreen';
// import StatusTextTimeline from '../Screens/TabScreens/StatusTab/StatusTimeline/StatusTextTimeline/StatusTextTimeline';
// import FavList from '../Component/FavList';
// import StatusCameraScreen from '../Screens/TabScreens/StatusTab/StatusPicker/src/CamGalleryModule/StatusCameraScreen';
// import CreateContact from '../Screens/Profile/CreateContact';
// import FriendRequest from '../Screens/TabScreens/TimelineTab/FriendRequest';
// import LocationNotification from '../Screens/TabScreens/TimelineTab/LocationNotification';
// import {colors, url} from '../Theme';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../LocalDB/ContactDB';
// import ReviewScreen from '../Screens/Other/ReviewScreen';
// import ReviewsDetailScreen from '../Screens/Other/ReviewsDetailScreen';
// import ServiceSelectionScreen from '../Screens/Other/ServiceSelectionScreen';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {updateSwitchProfile, updateUserData} from '../Redux/Actions/UserAction';
// import {updateGroupNames} from '../Redux/Actions/DeviceDataAction';
// // import CallHistoryList from "../Screens/TabScreens/RecentTab/CallHistoryList";
// import LoadingScreen from '../Component/LoadingScreen';
// import NetworkStatus from '../Screens/Other/NetworkStatus';
// import ErrorBoundary from '../Component/ErrorBoundary';


// import BottomTabs from './BottomTabNavigator';
// import CreateBusinessStep1 from '../Screens/Profile/NewProfile/screens/CreateBusinessStep1';
// import CreateBusinessStep2 from '../Screens/Profile/NewProfile/screens/CreateBusinessStep2';
// import BusinessSuccessScreen from '../Screens/Profile/NewProfile/screens/BusinessSuccessScreen';
// import MyBusinessClients from '../Screens/Profile/NewProfile/screens/MyBusinessClients';
// import MyBusinessPromote from '../Screens/Profile/NewProfile/screens/MyBusinessPromote';
// import SettingsScreen from '../Screens/Profile/NewProfile/SettingsScreen';
// import RenameGroupsScreen from '../Screens/Profile/NewProfile/SettingComponent/RenameGroupsScreen';
// import BloodGroupVisibilityScreen from '../Screens/Profile/NewProfile/SettingComponent/BloodGroupVisibilityScreen';
// import ClearCallHistoryScreen from '../Screens/Profile/NewProfile/SettingComponent/ClearCallHistoryScreen';
// import SelectAccountToDeleteScreen from '../Screens/Profile/NewProfile/SettingComponent/SelectAccountToDeleteScreen';
// import DeleteAccountScreen from '../Screens/Profile/NewProfile/SettingComponent/DeleteAccountScreen';
// import ChatUIScreen from '../Screens/Profile/NewProfile/HomeScreen/chatScreen';
// import Login from '../Screens/Profile/NewProfile/Auth/Login';
// import Verify from '../Screens/Profile/NewProfile/Auth/Verify';
// import SignupPart1 from '../Screens/Profile/NewProfile/Auth/SignupPart1';
// import SignupPart2 from '../Screens/Profile/NewProfile/Auth/SignupPart2';
// import CongratsScreen from '../Screens/Profile/NewProfile/Auth/CongratsScreen';
// import ServicesListingScreen from '../Screens/Profile/NewProfile/serviceNearMe/ServicesListingScreen';
// import RateServiceScreen from '../Screens/Profile/NewProfile/serviceNearMe/RateServiceScreen';
// import SuccessScreen from '../Screens/Profile/NewProfile/serviceNearMe/SuccessScreen';
// import AddOrEditContactScreen from '../Screens/Profile/NewProfile/AddOrEditContactScreen';
// import ContactsScreen from '../Screens/Profile/NewProfile/ContactsScreen';
// import Splash from '../Screens/Profile/NewProfile/Auth/Splash';
// import MyProfileScreenwithBusiness from '../Screens/Profile/NewProfile/screens/MyProfileWithBusiness';
// import MyProfileScreen from '../Screens/Profile/NewProfile/screens/MyProfileScreen';
// import MyBusinessProfile from '../Screens/Profile/NewProfile/screens/MyBusinessProfile';

// export var GLOBAL_VARIABLE = false;

// const state = store.getState();
// const Stack = createNativeStackNavigator();
// var default_screen = 'Splash';
// const {ContactsModule} = NativeModules;
// const StackNavigator = () => {
//   console.log('default_screen', default_screen);

//   OneSignal.Debug.setLogLevel(LogLevel.Verbose);
//   OneSignal.initialize(url.OnesignalAppid);
//   OneSignal.Notifications.requestPermission(true);

//   // Add the event listener
//   OneSignal.Notifications.addEventListener('click', handleNotificationClick);

//   return (
//     <NavigationContainer ref={navigationRef}>
//       <Stack.Navigator
//         initialRouteName={default_screen}
//         screenOptions={{
//           gestureEnabled: Platform.OS === 'ios' ? true : false,
//           headerShown: false,
//           animation: 'none',
//         }}>
//         <Stack.Screen name="Splash" component={Splash} />
//         <Stack.Screen name="Blocklist" component={Blocklist} />
//         <Stack.Screen name="Spamlist" component={Spamlist} />
//         <Stack.Screen name="SettingScreen" component={SettingScreen} />
//         <Stack.Screen name="Settingheader" component={Settingheader} />
//         <Stack.Screen name="SettingListView" component={SettingListView} />
//         <Stack.Screen name="Login" component={Login} />
//         <Stack.Screen name="Verify" component={Verify} />
//         <Stack.Screen name="SignupPart1" component={SignupPart1} />
//         <Stack.Screen name="SignupPart2" component={SignupPart2} />
//         <Stack.Screen name="CongratsScreen" component={CongratsScreen} />
//         <Stack.Screen
//           name="BottomTabNavigator"
//           component={BottomTabNavigator}
//         />
//         <Stack.Screen name="ScanScreen" component={ScanScreen} />
//         <Stack.Screen name="ShortProfile" component={ShortProfile} />
//         <Stack.Screen name="CompleteProfile" component={CompleteProfile} />
//         <Stack.Screen name="MasterSearch" component={MasterSearch} />
//         <Stack.Screen name="DialerScreen" component={DialerScreen} />
//         <Stack.Screen name="SelectContact" component={SelectContact} />
//         <Stack.Screen
//           name="SharedContactProfile"
//           component={SharedContactProfile}
//         />
//         <Stack.Screen name="Welcome" component={Welcome} />
//         <Stack.Screen name="GSTINScreen" component={GSTINScreen} />
//         <Stack.Screen name="CongratsBusScreen" component={CongratsBusScreen} />
//         <Stack.Screen name="BusinessAddress" component={BusinessAddress} />
//         <Stack.Screen name="BusinessAds" component={BusinessAds} />
//         <Stack.Screen name="ImageViewer" component={ImageViewer} />
//         <Stack.Screen name="BusinessProfile" component={BusinessProfile} />
//         <Stack.Screen name="CallHistory" component={CallHistory} />
//         {/* <Stack.Screen name="MyBusinessProfile" component={MyBusinessProfile} /> */}
//         <Stack.Screen name="StatusDashboard" component={StatusDashboard} />
//         <Stack.Screen name="StatusListScreen" component={StatusListScreen} />
//         <Stack.Screen name="StatusPagerView" component={StatusPagerView} />
//         <Stack.Screen name="MyStatusList" component={MyStatusList} />
//         <Stack.Screen
//           name="StatusTimelineScreen"
//           component={StatusTimelineScreen}
//         />
//         <Stack.Screen name="StatusPrivacyList" component={StatusPrivacyList} />
//         <Stack.Screen name="SuggestionList" component={SuggestionList} />
//         <Stack.Screen
//           name="StatusSearchScreen"
//           component={StatusSearchScreen}
//         />
//         <Stack.Screen
//           name="StatusTextTimeline"
//           component={StatusTextTimeline}
//         />
//         <Stack.Screen name="FavList" component={FavList} />
//         <Stack.Screen
//           name="StatusCameraScreen"
//           component={StatusCameraScreen}
//         />
//         <Stack.Screen name="CreateContact" component={CreateContact} />
//         <Stack.Screen name="FriendRequest" component={FriendRequest} />
//         <Stack.Screen
//           name="LocationNotification"
//           component={LocationNotification}
//         />
//         <Stack.Screen name="ReviewScreen" component={ReviewScreen} />
//         <Stack.Screen
//           name="ReviewsDetailScreen"
//           component={ReviewsDetailScreen}
//         />
//         <Stack.Screen
//           name="ServiceSelectionScreen"
//           component={ServiceSelectionScreen}
//         />
//         {/* <Stack.Screen name="CallHistoryList" component={CallHistoryList} /> */}
//         {/* <Stack.Screen name="MyProfileScreen" component={MainApp} /> */}
//         {/* <Stack.Screen name="NewProfile" component={HomeScreen} /> */}
//         <Stack.Screen name="BottomTabs" component={BottomTabs} />
//         {/* <Stack.Screen name="MyHypesScreen" component={MyHypesScreen} /> */}

//         <Stack.Screen name="MyProfileScreen2" component={MyProfileScreen} />
//         <Stack.Screen
//           name="CreateBusinessStep1"
//           component={CreateBusinessStep1}
//         />
//         <Stack.Screen
//           name="CreateBusinessStep2"
//           component={CreateBusinessStep2}
//         />
//         <Stack.Screen
//           name="BusinessSuccessScreen"
//           component={BusinessSuccessScreen}
//         />
//         <Stack.Screen
//           name="MyProfileWithBusiness"
//           component={MyProfileScreenwithBusiness}
//         />
//         <Stack.Screen
//           name="MyBusinessProfile1"
//           component={MyBusinessProfile}
//         />
//         <Stack.Screen name="MyBusinessClients" component={MyBusinessClients} />
//         <Stack.Screen name="MyBusinessPromote" component={MyBusinessPromote} />
//         <Stack.Screen name="Settings" component={SettingsScreen} />
//         <Stack.Screen name="RenameGroups" component={RenameGroupsScreen} />
//         <Stack.Screen
//           name="BloodGroupVisibility"
//           component={BloodGroupVisibilityScreen}
//         />
//         <Stack.Screen
//           name="ClearCallHistory"
//           component={ClearCallHistoryScreen}
//         />
//         <Stack.Screen
//           name="SelectAccountToDelete"
//           component={SelectAccountToDeleteScreen}
//         />
//         <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
//         <Stack.Screen name="ChatUI" component={ChatUIScreen} />
//         <Stack.Screen name="ServiceListing" component={ServicesListingScreen} />
//         {/* <Stack.Screen name="SelectService" component={SelectServiceScreen} /> */}
//         <Stack.Screen name="RateService" component={RateServiceScreen} />
//         <Stack.Screen name="SuccessScreen" component={SuccessScreen} />
//         <Stack.Screen name="ContactsScreen" component={ContactsScreen} />
//         <Stack.Screen
//           name="AddOrEditContact"
//           component={AddOrEditContactScreen}
//           options={{headerTitle: 'Contact'}}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// const normalizePhoneNumber = (phoneNumber: string) => {
//   // Remove any non-numeric characters except the leading '+'
//   const cleanedNumber = phoneNumber.replace(/[^\d+]/g, '');
//   // console.log("cleanedNumber",cleanedNumber);
//   // Check for an international prefix or leading zero
//   if (cleanedNumber.startsWith('+91')) {
//     // Indian international format
//     return cleanedNumber.slice(3); // Remove '+91'
//   } else if (cleanedNumber.startsWith('0')) {
//     // Local format that starts with 0
//     return cleanedNumber.slice(1); // Remove leading '0'
//   }
//   // console.log("cleanedNumber",cleanedNumber);

//   return cleanedNumber;
// };

// const checkAllNumbersInDB = (data: any) => {
//   const normalizedNumber = normalizePhoneNumber(data);
//   // console.log('nor num', normalizedNumber);

//   if (checkContactInLocalDBNum(normalizedNumber)) {
//     return normalizedNumber;
//   }
//   if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//     return `+91${normalizedNumber}`;
//   }
//   if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//     return `0${normalizedNumber}`;
//   }

//   return false;
// };

// const handleNotificationClick = (event: any) => {
//   console.log('Notification clicked:' + event);
//   // setNavigateBool(true)

//   console.log('state.user.userData', JSON.stringify(state.user.userData));
//   // const isLogin = state.user?.userData?.id !== undefined;
//   // const userData = state.user?.userData

//   // console.log("islogin",isLogin);
//   // if(userData!=null){
//   //   // alert("ddd")
//   //   console.log('userDta',JSON.stringify(userData));

//   // }

//   GLOBAL_VARIABLE = true;

//   var phone_num = event.notification.additionalData.phoneNumber;

//   let numbr = checkAllNumbersInDB(phone_num);

//   let data = getContactInLocalDBWithNumber(numbr);

//   if (data != null) {
//   }

//   //   // console.log('Notification clicked:', event.notification.additionalData.phoneNumber);
//   //   // navigationRef?.current?.navigate('CompleteProfile', {
//   //   //   data: data,
//   //   //   comingFrom: 'savedContact',
//   //   //   timeline:true
//   //   // });
//   // }
//   else {
//     ContactsModule.getContactByPhoneNumberFromFile(
//       phone_num,
//       (contact: any) => {
//         const parsedContact = JSON.parse(contact);

//         // alert("else part     "+JSON.stringify(parsedContact));
//         // navigationRef?.current?.navigate('CompleteProfile', {
//         //   data: parsedContact,
//         //   comingFrom: 'savedContact',
//         //   timeline:true
//         // });
//       },
//       (error: any) => {},
//     );
//   }
// };

// const App = () => {
//   const [greeting, setGreeting] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchGreeting = async () => {
//       try {
//         const intent = await NativeModules.CallModule.getIntent();

//         default_screen = intent;
//       } catch (error) {
//         console.error('Failed to get intent:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGreeting();
//   }, []);

//   useEffect(() => {
//     const fetchGreeting = async () => {
//       try {
//         const subscription = DeviceEventEmitter.addListener(
//           'MyProfileButtonClick',
//           event => {
//             console.log('MyProfileButtonClick:', event.message);

//             const parsedData = JSON.parse(event.message);
//             console.log('Parsed Event Data:', parsedData);
//             // navigationRef?.current?.navigate('CompleteProfile', { data: parsedData, comingFrom: 'savedContact',  timeline: false,});
//           },
//         );

//         const subscription2 = DeviceEventEmitter.addListener(
//           'AddContactButtonClick',
//           event => {
//             const parsedData = JSON.parse(event.message);
//             console.log('MyProfileButtonClick:', parsedData.phone_number);

//             // navigationRef?.current?.navigate('CreateContact',{data:parsedData.phone_number});
//           },
//         );
//       } catch (error) {
//         console.error('Failed to get intent:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGreeting();
//   }, []);

//   if (loading) {
//     return (
//       <View
//         style={{
//           flex: 1,
//           justifyContent: 'center',
//           alignItems: 'center',
//           backgroundColor: 'trasparent',
//         }}>
//         {/* <ActivityIndicator size="large" color={Colors.hex_0000ff} /> */}
//       </View>
//     );
//   }

//   return (
//     <GestureHandlerRootView style={{flex: 1}}>
//       <ErrorBoundary>
//         <Provider store={store}>
//           <NetworkStatus />
//           {/* <StackNavigator ref={navigatorRef => {
//             NavigationService.setTopLevelNavigator(navigatorRef);
//           }}/> */}
//           <StackNavigator />
//           <FlashMessage
//             position={'center'}
//             floating={true}
//             duration={2000}
//             style={mainStyle.flashMessage}
//             textStyle={mainStyle.flashTitle}
//           />
//           {/* <NotificationPopup /> */}
//         </Provider>
//       </ErrorBoundary>
//     </GestureHandlerRootView>
//   );
// };

// export default App;
