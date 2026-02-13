import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useEffect, useState } from 'react';
import ContactTab from '../Screens/TabScreens/ContactTab/ContactTab';
import RecentTab from '../Screens/TabScreens/RecentTab/RecentTab';

import Timeline from '../Screens/TabScreens/TimelineTab/Timeline';
import BriefsScreen from '../Screens/TabScreens/TimelineTab/BriefsScreen';
import {
  BackHandler,
  Keyboard,
  NativeModules,
  StatusBar,
  Text,
  View,
} from 'react-native';
import mainStyle from '../Theme/Styles';
import { colors } from '../Theme';
import StatusListScreen from '../Screens/TabScreens/StatusTab/StatusListScreen/StatusListScreen';
import HomeScreen from '../Screens/Profile/NewProfile/HomeScreen/HomePage';
import HypesScreen from '../Screens/Profile/NewProfile/HypesPage';
import followUp from '../Screens/Profile/NewProfile/followUp';
import MyHypesScreen from '../Screens/Profile/NewProfile/MyHypes';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DialerIcon from '../Assets/icn/dialer1.svg';

import {
  ContactIcon,
  HomeIcon,
  HypesIcon,
  FollowIcon,
} from '../Screens/Profile/NewProfile/components/Icons';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DialerButton from '../Screens/TabScreens/ContactTab/DialerButton';
import { useDispatch } from 'react-redux';
import { updateFilteredContacts } from '../Redux/Actions/DeviceDataAction';
import MessagesScreen from '../Screens/Profile/NewProfile/screens/MessageScreen';
// import ContactActive from '../Assets/icn/contact.svg';
// import ContactInactive from '../../../../Assets/icn/contact1.svg';
// import HomeActive from '../Assets/icn/home.svg';
import FollowUpScreen from '../Screens/Profile/NewProfile/screens/FollowUpScreenNew';
// import NewHypes from '../Screens/Profile/NewProfile/newHypes';
import NewFollowUpScreen from '../Screens/Profile/NewProfile/screens/NewFollowUpScreen'
import Colors from "../Theme/Colors";

// Icons
const home = require('../Assets/icn/home.png');
const contacts = require('../Assets/icn/contacts.png');
const MessageIcon = require('../Assets/icn/MessageIcon.svg');
const dialer = require('../Assets/icn/dialer.png');
const followups = require('../Assets/icn/image1.png');
const Stack = createNativeStackNavigator();

const ProfileToggleExample = () => {
  const [filled, setFilled] = useState(false);
};
// Floating middle button
const CustomMiddleButton = ({
  children,
  onPress,
}: {
  children?: any;
  onPress?: (e?: any) => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      top: 5,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 1,
      shadowColor: Colors.hex_000,
      shadowOpacity: 0.25,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 4,
    }}>
    <View
      style={{
        width: 55,
        height: 55,
        borderRadius: 35,
        backgroundColor: Colors.hex_3D3D3D,
        justifyContent: 'center',
        alignItems: 'center',
        // paddingBottom: 3,
      }}>
      {children}
    </View>
  </TouchableOpacity>
);

const Tab = createBottomTabNavigator();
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
const EmptyScreen = () => null;

const BottomTabs = props => {
  const { isLoggedIn } = props.route.params || {};
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const dispatch = useDispatch();
  const { DialerModule } = NativeModules;

  const handleDialerPress = () => {
    dispatch(updateFilteredContacts([]));
    DialerModule.openDialer(); // <-- Native Dialer Open
  };

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {/* Background curved bar */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 65,
          backgroundColor: Colors.white,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          shadowColor: Colors.hex_000,
          shadowOffset: { width: 0, height: -6 },
          shadowOpacity: 0.15,
          shadowRadius: 20,
          elevation: 15,
          zIndex: 0,
        }}
      />

      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 70,
            backgroundColor: Colors.white,
            borderTopWidth: 1,
            elevation: 0,
            display: keyboardVisible ? 'none' : 'flex',
          },
        }}>
        {/* Home */}
        <Tab.Screen
          name="HomeTab"
          component={ContactTab}
          options={{
            tabBarIcon: ({ focused }) => <HomeIcon focused={focused} />,
          }}
        />

        {/* Contacts */}
        <Tab.Screen
          name="ContactsTab"
          component={RecentTab}
          options={{
            tabBarIcon: ({ focused }) => <ContactIcon focused={focused} />,
          }}
        />

        {/* Middle Floating Button */}
        <Tab.Screen
          name="DialerTab"
          component={EmptyScreen} // <-- No actual screen opens
          options={{
            tabBarButton: props => (
              <TouchableOpacity
                {...props}
                hitSlop={undefined}
                onPress={handleDialerPress}
                style={{
                  top: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  elevation: 1,
                }}>
                <View
                  style={{
                    width: 55,
                    height: 55,
                    borderRadius: 35,
                    backgroundColor: Colors.hex_3D3D3D,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <DialerIcon width={26} height={26} fill={Colors.hex_fff} />
                </View>
              </TouchableOpacity>
            ),
          }}
        />

        {/* Hypes */}
        <Tab.Screen
          name="HypesTab"
          component={MessagesScreen}
          options={{
            tabBarIcon: ({ focused }) => <HypesIcon focused={focused} />,
          }}
        />

        {/* FollowUps */}
        <Tab.Screen
          name="FollowUpsTab"
          component={NewFollowUpScreen}
          options={{
            tabBarIcon: ({ focused }) => <FollowIcon focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </View>
  );
};
export default BottomTabs;

// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   Keyboard,
//   StatusBar,
//   BackHandler,
//   TouchableOpacity,
//   Image,
//   Platform,
// } from 'react-native';
// import {colors} from '../Theme';
// import HomeScreen from '../Screens/Profile/NewProfile/HomeScreen/HomePage';
// import ContactsScreen from '../Screens/Profile/NewProfile/ContactsScreen';
// // import DialerScreen from '../Screens/Profile/NewProfile/Dialer';
// import HypesScreen from '../Screens/Profile/NewProfile/HypesPage';
// import MyHypesScreen from '../Screens/Profile/NewProfile/MyHypes';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// // import HomeIcon from '../Assets/icn/home1.svg';
// import followUp from '../Screens/Profile/NewProfile/followUp';
// // import ContactIcon from '../Assets/icn/contact1.svg';
// // import HypesIcon from '../Assets/icn/hypes.svg';
// import FollowUpIcon from '../Assets/icn/followup.svg';
// import DialerIcon from '../Assets/icn/dialer1.svg';
// import NewIcon from '../Assets/icn/new.svg';
// // import UserIcon from '../Screens/Profile/NewProfile/components/Icons'
// import {
//   ContactIcon,
//   HomeIcon,
//   HypesIcon,
//   FollowIcon,
// } from '../Screens/Profile/NewProfile/components/Icons';
// import HomeScreen from '../Screens/Profile/NewProfile/HomeScreen/HomePage';
// import DialerScreen from '../Screens/Dialer/DialerScreen';
// import ContactTab from '../Screens/TabScreens/ContactTab/ContactTab';
// import ContactList from '../Screens/TabScreens/ContactTab/ContactList';

// // Icons
// const home = require('../Assets/icn/home.png');
// const contacts = require('../Assets/icn/contacts.png');
// const hypes = require('../Assets/icn/hypes.png');
// const dialer = require('../Assets/icn/dialer.png');
// const followups = require('../Assets/icn/image1.png');

// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// const ProfileToggleExample = () => {
//   const [filled, setFilled] = useState(false);
// };
// const HypesStack = () => (
//   <Stack.Navigator screenOptions={{headerShown: false}}>
//     <Stack.Screen name="HypesMain" component={HypesScreen} />
//     <Stack.Screen
//       name="MyHypesScreen"
//       component={MyHypesScreen}
//       options={{animation: 'slide_from_right'}}
//     />
//   </Stack.Navigator>
// );

// // Custom middle button (Dialer)
// const CustomDialerButton = ({children, onPress}: any) => (
//   <TouchableOpacity
//     style={{
//       top: 0,
//       justifyContent: 'center',
//       alignItems: 'center',
//       shadowColor: '3D3D3D',
//       shadowOffset: {width: 0, height: 4},
//       shadowOpacity: 0.3,
//       shadowRadius: 4,
//       elevation: 6,
//     }}
//     onPress={onPress}>
//     <View
//       style={{
//         width: 48,
//         height: 48,
//         borderRadius: 35,
//         backgroundColor: Colors.hex_3D3D3D,
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}>
//       {children}
//     </View>
//   </TouchableOpacity>
// );

// const BottomTabs = (props: any) => {
//   const [keyboardVisible, setKeyboardVisible] = useState(false);

//   useEffect(() => {
//     const show = Keyboard.addListener('keyboardDidShow', () =>
//       setKeyboardVisible(true),
//     );
//     const hide = Keyboard.addListener('keyboardDidHide', () =>
//       setKeyboardVisible(false),
//     );
//     StatusBar.setBackgroundColor('white');
//     StatusBar.setBarStyle('dark-content');
//     return () => {
//       show.remove();
//       hide.remove();
//     };
//   }, []);

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       () => false,
//     );
//     return () => backHandler.remove();
//   }, []);

//   return (
//     <View
//       style={{
//         flex: 1,
//       }}>
//       <View
//         style={{
//           position: 'absolute',
//           bottom: 0,
//           left: 0,
//           right: 0,
//           height: 60,
//           backgroundColor: Colors.white,
//           borderTopLeftRadius: 10,
//           borderTopRightRadius: 10,
//           shadowColor: Colors.hex_f3f3f3ff,
//           shadowOffset: {width: 0, height: -8},
//           shadowOpacity: 0.55,
//           shadowRadius: 50,
//           elevation: 20,
//           zIndex: 0,
//           overflow: 'hidden', // ✅ important for Android radius visibility
//         }}
//       />
//       <Tab.Navigator
//         sceneContainerStyle={{
//           paddingBottom: keyboardVisible ? 0 : 70,
//           backgroundColor: Colors.hex_fff,
//         }}
//         screenOptions={{
//           headerShown: false,
//           tabBarShowLabel: false,
//           tabBarStyle: {
//             position: 'absolute',
//             bottom: 0,
//             left: 0,
//             right: 0,
//             height: 70,
//             backgroundColor: Colors.hex_fff,
//             borderTopLeftRadius: 25,
//             borderTopRightRadius: 25,
//             elevation: 15,
//             borderTopWidth: 0,
//             display: keyboardVisible ? 'none' : 'flex',
//           },
//         }}>
//         {/* Home */}
//         <Tab.Screen
//           name="HomeTab"
//           component={HomeScreen}
//           options={{
//             tabBarIcon: ({focused}) => <HomeIcon focused={focused} />, // You can make separate component if icon different
//             tabBarLabel: 'Profile',
//             // <Image
//             //   source={home}
//             //   style={{
//             //     width: 24,
//             //     height: 24,
//             //     tintColor: focused ? Colors.hex_000 : Colors.hex_3D3D3D,
//             //   }}
//             // />

//             // <HomeIcon
//             //   width={24}
//             //   height={24}
//             //   fill={focused ? Colors.pureBlack : Colors.hex_3D3D3D}
//             // />
//           }}
//         />

//         {/* <HomeIcon width={24} height={24} fill={focused ? Colors.hex_000 : Colors.hex_3D3D3D} /> */}

//         {/* Contacts */}
//         <Tab.Screen
//           name="ContactsTab"
//           component={ContactsScreen}
//           options={{
//             tabBarIcon: ({focused}) => <ContactIcon focused={focused} />, // You can make separate component if icon different
//             tabBarLabel: 'Profile',
//             // <Image
//             //   source={contacts}
//             //   style={{
//             //     width: 24,
//             //     height: 24,
//             //     tintColor: focused ? Colors.hex_3D3D3D : Colors.hex_3D3D3D,
//             //     // backgroundColor: focused ? Colors.hex_3D3D3D : Colors.white,
//             //   }}
//             //   resizeMode="contain"
//             // />

//             // <NewIcon
//             //   width={24}
//             //   height={24}
//             //   fill={focused ? Colors.pureBlack : Colors.hex_3D3D3D}
//             // />
//             //  <UserIcon
//             //   filled={focused} // 👈 toggle fill on active tab
//             //   color={focused ? Colors.hex_3D3D3D : Colors.hex_3D3D3D}
//             //   size={28}
//             // />
//           }}
//         />

//         {/* Dialer (Center Button) */}
//         <Tab.Screen
//           name="DialerPad"
//           component={DialerScreen}
//           options={{
//             tabBarIcon: ({focused}) => (
//               // <Image
//               //   source={dialer}
//               //   style={{
//               //     width: 24,
//               //     height: 24,
//               //     tintColor: Colors.hex_fff,
//               //   }}
//               // />
//               <DialerIcon
//                 width={24}
//                 height={24}
//                 fill={focused ? Colors.pureBlack : Colors.hex_3D3D3D}
//               />
//             ),
//             tabBarButton: props => <CustomDialerButton {...props} />,
//           }}
//         />

//         {/* FollowUp */}
//         <Tab.Screen
//           name="FollowUpsTab"
//           component={followUp}
//           options={{
//             tabBarIcon: ({focused}) => <FollowIcon focused={focused} />, // You can make separate component if icon different
//             tabBarLabel: 'Profile',
//             // <Image
//             //   source={hypes}
//             //   style={{
//             //     width: 24,
//             //     height: 24,
//             //     tintColor: focused ? Colors.hex_000 : Colors.hex_3D3D3D,
//             //   }}
//             // />
//             //  <FollowUpIcon
//             //   width={24}
//             //   height={24}
//             //   fill={focused ? Colors.pureBlack : Colors.hex_3D3D3D}
//             // />
//           }}
//         />

//         {/* Hypes */}
//         <Tab.Screen
//           name="HypesTab"
//           component={HypesStack}
//           options={{
//             tabBarIcon: ({focused}) => <HypesIcon focused={focused} />,
//             tabBarLabel: 'Profile',
//             // <Image
//             //   source={followups}
//             //   style={{
//             //     width: 24,
//             //     height: 24,
//             //     tintColor: focused ? Colors.hex_000 : Colors.hex_3D3D3D,
//             //   }}
//             // />
//             //  <HypesIcon
//             //   width={24}
//             //   height={24}
//             //   fill={focused ? Colors.hex_000 : Colors.hex_3D3D3D}
//             // />
//           }}
//         />
//       </Tab.Navigator>
//     </View>
//   );
// };

// export default BottomTabs;

// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import React, {useEffect, useState} from 'react';
// import ContactTab from '../Screens/TabScreens/ContactTab/ContactTab';
// import RecentTab from '../Screens/TabScreens/RecentTab/RecentTab';

// import Timeline from '../Screens/TabScreens/TimelineTab/Timeline';
// import BriefsScreen from '../Screens/TabScreens/TimelineTab/BriefsScreen';
// import { BackHandler, Keyboard, StatusBar, Text, View } from 'react-native';
// import mainStyle from '../Theme/Styles';
// import {colors} from '../Theme';
// import StatusListScreen from '../Screens/TabScreens/StatusTab/StatusListScreen/StatusListScreen';
// import HomeScreen from '../Screens/Profile/NewProfile/HomeScreen/HomePage';
// import HypesScreen from '../Screens/Profile/NewProfile/HypesPage';
// import MyHypesScreen from '../Screens/Profile/NewProfile/MyHypes';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// const BottomTabs = (props:any) => {
//   // console.log("props contact BottomTabs",JSON.stringify(props));
//   const { isLoggedIn } = props.route.params || {};  // Get `isLoggedIn` from the parent screen

//   const [keyboardVisible, setKeyboardVisible] = useState(false);
//   const HypesStack = () => (
//   <Stack.Navigator screenOptions={{headerShown: false}}>
//     <Stack.Screen name="HypesMain" component={HypesScreen} />
//     <Stack.Screen
//       name="MyHypesScreen"
//       component={MyHypesScreen}
//       options={{animation: 'slide_from_right'}}
//     />
//   </Stack.Navigator>
// );

//   useEffect(() => {
//     // Listen for keyboard show and hide events
//     const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
//       setKeyboardVisible(true); // Keyboard is visible, hide the bottom tab bar
//     });
//     const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
//       setKeyboardVisible(false); // Keyboard is hidden, show the bottom tab bar
//     });

//     StatusBar.setBackgroundColor('white');
//     StatusBar.setBarStyle('dark-content');

//     // Cleanup listeners when the component unmounts
//     return () => {
//       keyboardDidShowListener.remove();
//       keyboardDidHideListener.remove();
//     };
//   }, []);

//   useEffect(() => {
//     console.log("backpress");

//     // Handle back press event globally in BottomTabs component
//     const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
//       // Check if the current screen is the ContactTab
//       const currentRouteName = props.navigation.getState().routes[props.navigation.getState().index].name;
//       if (currentRouteName === 'ContactTab') {
//         // Modify the StatusBar color when back press happens on ContactTab
//         StatusBar.setBackgroundColor('white');
//         StatusBar.setBarStyle('dark-content');
//       }
//       return false; // Return false to allow the default back press action
//     });

//     // Cleanup backHandler when the component unmounts
//     return () => {
//       backHandler.remove();
//     };
//   }, [props.navigation]);

//   return (
//     <View style={{ flex: 1 }}>
//     <Tab.Navigator
//       screenOptions={{
//         headerShown: false,
//         tabBarIconStyle: {display: 'none'},
//         tabBarStyle: {
//           backgroundColor: colors.pureBlack,
//           borderTopLeftRadius:20,
//           borderTopRightRadius:20,
//           borderBottomLeftRadius:20,
//           borderBottomRightRadius:20,
//           marginHorizontal:"1%",
//           marginBottom:'2%',
//           elevation: 0,
//           borderTopWidth: 0,
//           display: keyboardVisible ? 'none' : 'flex', // Hide the tab bar when keyboard is visible
//         },
//       }}>
//       <Tab.Screen
//         name="ContactTab"
//         component={ContactTab}
//         initialParams={{ isLoggedIn }} // Pass the flag as initialParams to ContactTab
//         options={{
//           tabBarLabel: ({focused}) => {

//             return (
//               <Text
//                 style={
//                   focused
//                     ? mainStyle.tabBarActiveLabel
//                     : mainStyle.tabBarInactiveLabel
//                 }    allowFontScaling={false}>
//                 {' '}
//                 Home
//               </Text>
//             );
//           },
//         }}
//         listeners={({ navigation }) => ({
//           tabPress: () => {
//             StatusBar.setBackgroundColor('white');
//             StatusBar.setBarStyle('dark-content');
//           },
//         })}
//       />
//       <Tab.Screen
//         name="Recent"
//         component={RecentTab}
//         options={{
//           tabBarLabel: ({focused}) => {
//             return (
//               <Text
//                 style={
//                   focused
//                     ? mainStyle.tabBarActiveLabel
//                     : mainStyle.tabBarInactiveLabel
//                 }     allowFontScaling={false}>
//                 {' '}
//                 Contacts{' '}
//               </Text>
//             );
//           },
//         }}
//         listeners={({ navigation }) => ({
//           tabPress: () => {
//             StatusBar.setBackgroundColor(colors.inputBg);
//             StatusBar.setBarStyle('dark-content');
//           },
//         })}
//       />
//       <Tab.Screen
//         name="Hypes"
//         component={StatusListScreen}
//         options={{
//           tabBarLabel: ({focused}) => {
//             return (
//               <Text
//                 style={[
//                   focused
//                     ? mainStyle.tabBarActiveLabel
//                     : mainStyle.tabBarInactiveLabel
//                 ,{marginRight:'10%'}]}
//                 allowFontScaling={false}>
//                 {' '}
//                 Hypes{' '}
//               </Text>
//             );
//           },
//         }}
//         listeners={({ navigation }) => ({
//           tabPress: () => {
//             StatusBar.setBackgroundColor(colors.inputBg);
//             StatusBar.setBarStyle('dark-content');
//           },
//         })}
//       />
//       <Tab.Screen
//         name="Timeline"
//         component={Timeline}
//         options={{
//           tabBarLabel: ({focused}) => {
//             return (
//               <Text
//                 style={[
//                   focused
//                     ? mainStyle.tabBarActiveLabel
//                     : mainStyle.tabBarInactiveLabel
//                 ,{marginRight:'20%'}]}    allowFontScaling={false}>
//                 {' '}
//                 Follow-ups{' '}{' '}
//               </Text>
//             );
//           },

//         }}
//         listeners={({navigation}) => ({
//           tabPress: () => {
//             // Dynamically pass params when the tab is pressed
//             navigation.navigate('Timeline', { isfollow: false });
//             StatusBar.setBackgroundColor(colors.inputBg);
//             StatusBar.setBarStyle('dark-content');
//           },
//         })}
//       />
//     </Tab.Navigator>
//     </View>
//   );
// };

// export default BottomTabs;
