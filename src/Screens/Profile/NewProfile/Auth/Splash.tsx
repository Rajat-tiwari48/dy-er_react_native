import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  Linking,
  Alert,
  BackHandler,
  Platform,
  NativeModules,
} from 'react-native';
// import mainStyle from '../../Theme/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
// import {
//   updateLinkData,
//   updateSwitchProfile,
//   updateUserData,
// } from '../../Redux/Actions/UserAction';
import {CommonActions} from '@react-navigation/native';
// import {colors, url} from '../../Theme';
import {
  PERMISSIONS,
  RESULTS,
  check,
  checkMultiple,
  request,
  requestMultiple,
} from 'react-native-permissions';
// import {
//   getCallLogs,
//   getContactsAction,
//   getContactsShort,
//   LOAD_JSON_CONTACTS,
//   updateGroupNames,
// } from '../../Redux/Actions/DeviceDataAction';
import {LogLevel, OneSignal} from 'react-native-onesignal';
// import {UPDATE_FREQUENT_STATUS} from '../../Redux/Constants';
import branch from 'react-native-branch';
// import store from '../../Redux/Store';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../LocalDB/ContactDB';
// import {normalizePhoneNumber} from '../../Utils';
const {ContactsModule} = NativeModules;
// import {GLOBAL_VARIABLE} from '../../Navigation/StackNavigator';
import * as Sentry from '@sentry/react-native';
import store from '../../../../Redux/Store';
import { getCallLogs, normalizePhoneNumber } from '../../../../Utils';
import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from '../../../../LocalDB/ContactDB';
import { LOAD_JSON_CONTACTS, UPDATE_FREQUENT_STATUS } from '../../../../Redux/Constants';
import { GLOBAL_VARIABLE } from '../../../../Navigation/StackNavigator';
import { updateLinkData, updateSwitchProfile, updateUserData } from '../../../../Redux/Actions/UserAction';
import { updateGroupNames } from '../../../../Redux/Actions/DeviceDataAction';
import mainStyle from '../../../../Theme/Styles';
import { colors } from '../../../../Theme';

const Splash = (props: any) => {
  const {navigation} = props;
  const dispatch = useDispatch();
  const [navigateBool, setNavigateBool] = useState(false);
  // const isLoaded = useSelector((state: any) => state.deviceData.isContactsLoaded);


  let linkData: any = null;
//   useEffect(() => {
//   if (!isLoaded) return;   // ⛔ अभी load नहीं हुआ → navigate मत करो

//   console.log("✅ Contacts loaded in Splash → Now navigating...");

 
//   // getLocalData(); a
// }, [isLoaded]);

  useEffect(() => {
    // if (!isLoaded) return;
    branch.subscribe({
      onOpenStart: ({uri, cachedInitialEvent}: any) => {},
      onOpenComplete: ({error, params, uri}: any) => {
        if (params) {
          // console.log("========link data  ==========", params);
          if (params['custom']) {
            let parseData = JSON.parse(params.custom);
            // console.log("========link data  ==========", parseData);
            // let data = parseData.metaData
            linkData = parseData;
            const state = store.getState();

            console.log(
              '========= state isers ==========',
              JSON.stringify(state.user.userData),
            );

            const isLogin = state.user?.userData?.id !== undefined;
            const userData = state.user?.userData;
            const {isShowBussiness, metaData} = parseData;

            console.log('isloogin', JSON.stringify(parseData));

            if (isLogin) {
              console.log('in login ');

              if (metaData?.id === userData?.id) {
                console.log('========same user ==========');
                //  navigation.navigate('CompleteProfile', { data: { ...userData, userId: userData.id }, comingFrom: "myContact" })
              } else {
                console.log('in else');

                if (isShowBussiness === 'true') {
                  console.log('in if isShowBussiness : ', isShowBussiness);

                  navigation.navigate('BusinessProfile', {
                    data: {...metaData},
                    comingFrom: 'scanner',
                    keyboard: '',
                  });
                } else {
                  console.log('in shiw false', isShowBussiness);

                  navigation.navigate('CompleteProfile', {
                    data: {...metaData, userId: metaData.id},
                    comingFrom: 'scanner',
                  });
                }
              }
            } else {
              console.log('========= user not login ==========');
            }
          }
        } else if (error) {
        } else {
        }
      },
    });
  }, []);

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
    console.log('Notification clicked:', event);
    setNavigateBool(true);

    var phone_num = event.notification.additionalData.phoneNumber;

    let numbr = checkAllNumbersInDB(phone_num);

    let data = getContactInLocalDBWithNumber(numbr);

    if (data != null) {
      console.log(
        'Notification clicked:',
        event.notification.additionalData.phoneNumber,
      );
      navigation.navigate('CompleteProfile', {
        data: data,
        comingFrom: 'savedContact',
        timeline: true,
      });
    } else {
      ContactsModule.getContactByPhoneNumberFromFile(
        phone_num,
        (contact: any) => {
          const parsedContact = JSON.parse(contact);

          // alert(contact);
          navigation.navigate('CompleteProfile', {
            data: parsedContact,
            comingFrom: 'savedContact',
            timeline: true,
          });
        },
        (error: any) => {},
      );
    }
  };

  useEffect(() => {
    Sentry.init({
      dsn: 'https://b33dd54f61d1b9690824aaba697060f3@o4509310095785984.ingest.us.sentry.io/4509310107058176',

      // Adds more context data to events (IP address, cookies, user, etc.)
      // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
      sendDefaultPii: true,

      // Configure Session Replay
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1,
      integrations: [Sentry.mobileReplayIntegration()],

      // uncomment the line below to enable Spotlight (https://spotlightjs.com)
      // spotlight: __DEV__,
    });

    // checkPermission();
  }, []);

  useEffect(() => {
    checkDialer();
    // checkPermission();
  }, []);
//   useEffect(() => {
//     console.log("🔵 Dispatching JSON Load at App Start");
//     dispatch({ type: LOAD_JSON_CONTACTS });   // ← सबसे पहले

//     checkDialer();   // permissions, login logic बाद में
// }, []);


  const checkDialer = async () => {
    try {
      const result = await NativeModules.DemoClass.checkDialer(); // Call the native method and wait for the result
      console.log('Is Default Dialer:', result); // You can set the state based on the result

      // setDialer(result);
      // Handle the result, e.g., updating state:
      // setIsDefaultDialer(result); // If you want to store it in a state variable
    } catch (err) {
      console.log('Error checking default dialer:', err);
      // checkPermission();
      // Handle error if needed
    }
    checkPermission();
  };

  const checkPermission = () => {
    console.log('platform : ', Platform.Version);
    if (Platform.OS === 'android') {
      checkMultiple([
        PERMISSIONS.ANDROID.READ_CONTACTS,
        PERMISSIONS.ANDROID.READ_CALL_LOG,
        PERMISSIONS.ANDROID.WRITE_CONTACTS,
        PERMISSIONS.ANDROID.CAMERA,
        PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
        PERMISSIONS.ANDROID.READ_MEDIA_VIDEO,
        PERMISSIONS.ANDROID.READ_PHONE_STATE,
        PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
        PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
      ]).then(statuses => {
        if (
          statuses[PERMISSIONS.ANDROID.READ_CONTACTS] !== RESULTS.GRANTED ||
          statuses[PERMISSIONS.ANDROID.READ_CALL_LOG] !== RESULTS.GRANTED ||
          statuses[PERMISSIONS.ANDROID.WRITE_CONTACTS] !== RESULTS.GRANTED ||
          statuses[PERMISSIONS.ANDROID.CAMERA] !== RESULTS.GRANTED ||
          statuses[PERMISSIONS.ANDROID.READ_MEDIA_IMAGES] !== RESULTS.GRANTED ||
          statuses[PERMISSIONS.ANDROID.READ_MEDIA_VIDEO] !== RESULTS.GRANTED
        ) {
          requestMultiple([
            PERMISSIONS.ANDROID.READ_CONTACTS,
            PERMISSIONS.ANDROID.READ_CALL_LOG,
            PERMISSIONS.ANDROID.WRITE_CONTACTS,
            PERMISSIONS.ANDROID.CAMERA,
            PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
            PERMISSIONS.ANDROID.READ_MEDIA_VIDEO,
            PERMISSIONS.ANDROID.READ_PHONE_STATE,
            PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
            PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
          ]).then(res => {
            console.log('res : ', res);

            if (
              res[PERMISSIONS.ANDROID.READ_CONTACTS] == RESULTS.GRANTED &&
              res[PERMISSIONS.ANDROID.READ_CALL_LOG] == RESULTS.GRANTED &&
              res[PERMISSIONS.ANDROID.WRITE_CONTACTS] == RESULTS.GRANTED &&
              res[PERMISSIONS.ANDROID.CAMERA] == RESULTS.GRANTED &&
              (res[PERMISSIONS.ANDROID.READ_MEDIA_VIDEO] == RESULTS.GRANTED ||
                res[PERMISSIONS.ANDROID.READ_MEDIA_VIDEO] ==
                  RESULTS.UNAVAILABLE) &&
              (res[PERMISSIONS.ANDROID.READ_MEDIA_IMAGES] == RESULTS.GRANTED ||
                res[PERMISSIONS.ANDROID.READ_MEDIA_IMAGES] ==
                  RESULTS.UNAVAILABLE)
            ) {
              getLocalData();
              console.log('1', '1');
              // console.log("📌 Permissions granted → Checking JSON...");

              // handleJSONLoad();

              // dispatch(getContactsAction({type: 'SET'}));
              // dispatch({ type: LOAD_JSON_CONTACTS });
    //           ContactsModule.getContacts(() => {
    // console.log("📁 contacts.json created, now loading JSON...");
    // dispatch({ type: LOAD_JSON_CONTACTS });  // अब file exist करेगी
    // dispatch(getCallLogs({ limit: 200 }));
// });
// 🔥 Background contact loading start
console.log("Background me contact loading start.");

// Redux flag ON
dispatch({ type: "SET_CONTACTS_LOADED", payload: true });

// Background async load (Splash wait नहीं करेगा)
setTimeout(() => {
  ContactsModule.getContacts(() => {

    console.log("✔ Contacts Loaded Successfully in Background");

    // JSON load (instant)
    dispatch({ type: LOAD_JSON_CONTACTS });

    // Redux flag OFF
    dispatch({ type: "SET_CONTACTS_LOADED", payload: false });

    // call logs bhi load kar do
    // dispatch(getCallLogs({ limit: 200 }));
  });
}, 100);

              // dispatch(getCallLogs({ limit: 200 }))
            } else {
              Alert.alert(
                'Dear User,',
                "You can't use this app without necessary permissions ,Please Go to setting and please allow contacts , camera , storage and photos videos permission & restart the app.",
                [
                  {
                    text: 'Cancel',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  {
                    text: 'OK',
                    onPress: () => {
                      BackHandler.exitApp(), Linking.openSettings();
                    },
                  },
                ],
              );
            }
          });
        } else {
          getLocalData();
          console.log('2', navigateBool);
          // console.log("📌 Permissions granted → Checking JSON...");

              // handleJSONLoad();
          // dispatch(getContactsAction({type: 'SET'}));
          // dispatch({ type: LOAD_JSON_CONTACTS });
  //          ContactsModule.getContacts(() => {
  //    console.log("📁 contacts.json created (existing case)");
  //    dispatch({ type: LOAD_JSON_CONTACTS });
  //    dispatch(getCallLogs({ limit: 200 }));
  //  });
  // 🔥 Background contact loading start
console.log("Background me contact loading start.");

// Redux flag ON
dispatch({ type: "SET_CONTACTS_LOADED", payload: true });

// Background async load (Splash wait नहीं करेगा)
setTimeout(() => {
  ContactsModule.getContacts(() => {

    console.log("✔ Contacts Loaded Successfully in Background");

    // JSON load (instant)
    dispatch({ type: LOAD_JSON_CONTACTS });

    // Redux flag OFF
    dispatch({ type: "SET_CONTACTS_LOADED", payload: false });

    // call logs bhi load kar do
    // dispatch(getCallLogs({ limit: 200 }));
  });
}, 100);


          // dispatch(getCallLogs({limit: 200}));
        }
      });
    } else {
      checkMultiple([PERMISSIONS.IOS.CONTACTS]).then(statuses => {
        if (statuses[PERMISSIONS.IOS.CONTACTS] !== RESULTS.GRANTED) {
          requestMultiple([PERMISSIONS.IOS.CONTACTS]).then(res => {
            if (res[PERMISSIONS.IOS.CONTACTS] == RESULTS.GRANTED) {
              getLocalData();
              console.log('3', '3');
              // dispatch(getContactsAction({type: 'SET'}));
              // dispatch({ type: LOAD_JSON_CONTACTS });
              // dispatch(getCallLogs({limit: 200}));
              // console.log("📌 Permissions granted → Checking JSON...");

              // handleJSONLoad();
//               ContactsModule.getContacts(() => {
//     console.log("📁 contacts.json created (OR updated), now loading JSON...");
//     dispatch({ type: LOAD_JSON_CONTACTS });
//     dispatch({ type: "SET_CONTACTS_LOADED", payload: false });
//     dispatch(getCallLogs({ limit: 200 }));
// });
console.log("Background me contact loading start.");
dispatch({ type: "SET_CONTACTS_LOADING", payload: true });

setTimeout(() => {
  ContactsModule.getContacts(() => {
    console.log("✔ Contacts Loaded Successfully");
    dispatch({ type: LOAD_JSON_CONTACTS });
    dispatch({ type: "SET_CONTACTS_LOADING", payload: false });
    // dispatch(getCallLogs({ limit: 200 }));
  });
}, 100);
//             } else {
              Alert.alert(
                'Dear User,',
                "You can't use this app without contact & call logs permission. Go to setting and allow required permission & restart the app.",
                [
                  {
                    text: 'Cancel',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  {
                    text: 'OK',
                    onPress: () => {
                      BackHandler.exitApp(), Linking.openSettings();
                    },
                  },
                ],
              );
            }
          });
        } else {
          console.log('4', '4');
          getLocalData();
          // dispatch(getContactsAction({type: 'SET'}));
          // dispatch({ type: LOAD_JSON_CONTACTS });
          // console.log("📌 Permissions granted → Checking JSON...");

          //     // handleJSONLoad();

          // dispatch(getCallLogs({limit: 200}));
          // 🔥 Background contact loading start
console.log("Background me contact loading start.");

// Redux flag ON
dispatch({ type: "SET_CONTACTS_LOADING", payload: true });

// Background async load (Splash wait नहीं करेगा)
setTimeout(() => {
  ContactsModule.getContacts(() => {

    console.log("✔ Contacts Loaded Successfully in Background");

    // JSON load (instant)
    dispatch({ type: LOAD_JSON_CONTACTS });

    // Redux flag OFF
    dispatch({ type: "SET_CONTACTS_LOADING", payload: false });

    // call logs bhi load kar do
    // dispatch(getCallLogs({ limit: 200 }));
  });
}, 100);

        }
      });
    }
  };
    /* --------------------------------------------------------------
        🔥 MOST IMPORTANT PART → JSON LOAD WITHOUT RECREATING FILE
  ----------------------------------------------------------------*/
  // const handleJSONLoad = () => {
  //   ContactsModule.checkFileExists("contacts.json", (exists) => {
  //     if (exists) {
  //       console.log("✔ contacts.json found → loading instantly...");
  //       dispatch({ type: LOAD_JSON_CONTACTS });
  //       dispatch(getCallLogs({ limit: 200 }));
  //     } else {
  //       console.log("📁 Not found → creating contacts.json...");
  //       ContactsModule.getContacts(() => {
  //         dispatch({ type: LOAD_JSON_CONTACTS });
  //         dispatch(getCallLogs({ limit: 200 }));
  //       });
  //     }
  //   });
  // };

  const getLocalData = async () => {
    console.log('GLOBAL_VARIABLE', GLOBAL_VARIABLE);
    if (GLOBAL_VARIABLE) {
      return;
    }

    AsyncStorage.getItem('contacts_data', (err, value) => {
      if (err) {
        //  alert(err)
      } else {
        //  console.log("splace profile==>",value);
        if (value != null) alert('saved_data' + value);
      }
    });

    AsyncStorage.getItem('profile', (err, value) => {
      if (err) {
        console.log(err);
      } else {
        //  console.log("splace profile==>",value);
        if (value != null) dispatch(updateSwitchProfile(value));
        else dispatch(updateSwitchProfile('user'));
      }
    });

    AsyncStorage.getItem('groupNames', (err, value: any) => {
      if (err) {
        console.log(err);
      } else {
        if (value !== null) {
          let arr = JSON.parse(value);
          dispatch(updateGroupNames(arr));
        } else {
          //  console.log("groupNames not connect in else ");
        }
      }
    });

    let userData = await AsyncStorage.getItem('userData');
    let frequentStatus = await AsyncStorage.getItem('frequentStatus');

    if (frequentStatus === null)
      dispatch({type: UPDATE_FREQUENT_STATUS, data: true});
    else
      dispatch({
        type: UPDATE_FREQUENT_STATUS,
        data: frequentStatus === 'true' ? true : false,
      });

    if (userData != null) {
      dispatch(updateUserData(JSON.parse(userData)));

      // console.log(" ===========> : userData?.id",userData);
      // console.log(" ===========> linkData?.id",linkData?.id);

      let user_data = JSON.parse(userData);

      if (linkData !== null && user_data?.id !== linkData.metaData?.id) {
        // console.log("in if navigator user");

        console.log('linkData  : ========in if user login already');

        console.log('navigateBool', navigateBool);
        if (navigateBool) {
          return;
        }
        if (linkData.isShowBussiness === 'true') {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {name: 'BottomTabNavigator', params: {isLoggedIn: false}}, // Passing isLoggedIn here
                {
                  name: 'BusinessProfile',
                  params: {
                    data: {...linkData.metaData.businessUser},
                    comingFrom: 'scanner',
                    isLoggedIn: false, // Flag indicating user came from login
                  },
                },
              ],
            }),
          );
        } else {
          console.log('navigateBool', navigateBool);
          if (navigateBool) {
            return;
          }
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {name: 'BottomTabNavigator', params: {isLoggedIn: false}}, // Passing isLoggedIn here
                {
                  name: 'CompleteProfile',
                  params: {
                    data: {...linkData.metaData, userId: linkData.metaData.id},
                    comingFrom: 'scanner',
                    isLoggedIn: false, // Flag indicating user came from login
                  },
                },
              ],
            }),
          );
        }

        // const SCREEN = linkData.isBusinessUser === "true" ? "BusinessProfile" : "CompleteProfile"
        // navigation.dispatch(
        //   CommonActions.reset({
        //     index: 0,
        //     routes: [
        //       { name: "BottomTabNavigator" },
        //       {
        //         name: SCREEN, params: {
        //           data: { ...linkData, userId: linkData.id },
        //           comingFrom: 'scanner',
        //         }
        //       },
        //     ],
        //   })
        // );
      } else {
        console.log('navigateBool', navigateBool);
        if (navigateBool) {
          return;
        }

        console.log(
          '=========== in else navigator======== link data is null or its same user ',
        );
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{name: 'BottomTabNavigator'}],
          }),
        );
      }
    } else {
      console.log('====== user not login in  getLocalData ====== ', linkData);
      dispatch(updateLinkData(linkData));
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: 'Login'}],
        }),
      );
    }
  };

  return (
    <View style={mainStyle.container}>
      <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />
      <Text style={mainStyle.h1}>Dylr - Dialer App</Text>
    </View>
  );
};

export default Splash;
