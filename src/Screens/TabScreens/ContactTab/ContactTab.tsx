import React, { useCallback, useEffect, useState } from "react";
import { Alert, Linking, NativeModules, PermissionsAndroid, Platform, StatusBar, ToastAndroid, View } from "react-native";
import { colors } from "../../../Theme";
import { SavedContactList } from "../../../Component";
import mainStyle from "../../../Theme/Styles";
import { useDispatch, useSelector } from "react-redux";
import TopView from "./TopView";
import TopHeader from "./TopHeader";
import DialerButton from "./DialerButton";
import { getCallLogs, getContactsAction, getFavourite, setContactsLoaded } from "../../../Redux/Actions/DeviceDataAction";
import { OneSignal } from "react-native-onesignal";
import { callApi } from "../../../Utils/ApiConfig";
import Geolocation, { GeoPosition } from 'react-native-geolocation-service';
import { _createLinks, getDistanceFromLatLonInKm, showMessage } from "../../../Utils";
import socket from "../../../Utils/socket";
import { updateLoaderStatus, updateProfileQR } from "../../../Redux/Actions/UserAction";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import branch from 'react-native-branch';
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Contacts from 'react-native-contacts';
import { addContactToDB, checkContactInLocalDBNum } from "../../../LocalDB/ContactDB";
import LocationAlert from "../../../Component/PopUp/SpamAlert";
import RecentTopView from "../RecentTab/RecentTopView";
import CallLogList from "../RecentTab/CallLogList";
import { PERMISSIONS, request, RESULTS } from "react-native-permissions";
import FavoriteView from "./FavoriteView";
import LoadingScreen from "../../../Component/LoadingScreen";
import { SafeAreaView } from "react-native-safe-area-context";
import App from "../../../Navigation/StackNavigator";
import SwipeList from "../../../Utils/SwipeList";
import contactSync from '../../../Utils/contactSync';
import { GET_CONTACTS } from "../../../Redux/Constants";

const ContactTab = (props: any) => {
  // console.log("props contact tab",JSON.stringify(props));
  
  const contactData = useSelector((state: any) => state.deviceData.contactData)
  const isChecked = useSelector((state: any) => state.deviceData.isRegisteredUserChecked)
  const userData = useSelector((state: any) => state.user.userData);
  const contactAppReg = useSelector((state: any) => state.deviceData.contactAppReg)
  const checkProfilee = useSelector((state: any)=>state.user.checkProfile)

  const navigation = useNavigation()

  const { TokenModule } = NativeModules;
  const [loading,setLoading]=useState(false)
  
  // console.log(" contactData : ",JSON.stringify(contactData));
  

  const dispatch = useDispatch()

  const { isLoggedIn } = props.route.params || {};  // Retrieve the flag passed during navigation

  // useEffect(() => {
    
  //   if (isLoggedIn) {
  //     console.log("User came from login. Starting the process...");
      
  //     // Start your process (e.g., fetching user data, etc.)
  //   // alert("form login")
  //   // dispatch(setContactsLoaded(false)); 
  //   setLoading(true)
  //   dispatch({type: GET_CONTACTS, data: {type: 'RESET'}});

  //   } else {
  //     console.log("User did not come from login.");
  //   }
  // }, [isLoggedIn,dispatch]);

  // useEffect(() => {
  //   console.log("isContactsLoaded",isContactsLoaded);
    
  //   // Optionally handle anything after the contacts are loaded
  //   if (isContactsLoaded) {
  //     console.log("Contacts are loaded, ready to go!");
  //     showMessage("sync done")
  //     setLoading(false)
  //      dispatch(setContactsLoaded(false)); 
  //   }
  // }, [isContactsLoaded]);


  useEffect(() => {
    dispatch(getContactsAction({ type: "SET" }));
   
    // SimCardsManagerModule.getSimCards({
    //   title: 'App Permission',
    //   message: 'Custom message',
    //   buttonNeutral: 'Not now',
    //   buttonNegative: 'Not OK',
    //   buttonPositive: 'OK',
    // })
    //   .then((array: Array<any>) => {
    //     //
    //     // console.log("array",JSON.stringify(array));
        
    //   })
    //   .catch((error) => {
    //     console.log("error ",error);
        
    //     //
    //   });

      // CheckAdminContact()

    let payload = {token : userData.token}
    socket.emit('join_globally',payload,joinedUser);
    TokenModule.setTokenData(userData.token)

  }, []);

  const joinedUser = (response:any) =>
    {
      //  console.log("response : of joined globally ",response); 
    }

    // const CheckAdminContact=()=>{
     
    //   if(!checkContactInLocalDBNum("DialerApp")){
        
    //     var newPerson = {
    //       phoneNumbers: [
    //         {
    //           label: 'mobile',
    //           number: "DialerApp",
    //         },
    //       ],
    //       familyName: "DialerApp",
    //       givenName: "",
    //     };
    
    //     Contacts.addContact(newPerson).then(contact => {
         
    //       let array = [
    //         {
    //           firstName: "DialerApp ",
    //           lastName: "Admin",
    //           phoneNumber: "0000000000",
    //           alternateNumber: "",
    //           userId: "",
    //           profile: "",
    //           userStatus: '',
    //           currentCity: "",
    //           isAlreadyRegistered: false,
    //           homeCity: "",
    //           designation: "",
    //           company: "",
    //           emailId: "",
    //           upiId: "",
    //           bloodGroup: "",
    //           userQr: "",
    //           recordID: contact.recordID,
    //           isFavourite: false,
    //           isBuniness: false,
    //         },
    //       ];
        
    //       const obj = addContactToDB(array);
    //       const sortedArray = [...contactData, obj].sort((a, b) =>
    //         (a.firstName || '').localeCompare(b.firstName || ''),
    //       );
    //       dispatch({type: SET_CONTACTS, data: sortedArray});
    //       dispatch(updateLoaderStatus(false));
    //     });
    
    //   }else{
    //     console.log("Already Admin contacct registerted");
        
    //   }

    // }

  useEffect(() => {
    (async () => {
      let userId = OneSignal.User.pushSubscription.getPushSubscriptionId();
      const data = await _createLinks(userData)
      let body = {"playerId": userId, userLink : data.userLink ,busLink: data.busLink }
      // console.log("body : ",body);

      callApi("updatePlayerId", "POST", body)
        .then((response) => 
        { 
          // console.log("response : ",response);
          dispatch(updateProfileQR(response.data))
        })
        .catch((error) => {
          console.log("error : playerId",error);
          
        })
    })();
  }, []);




  // useEffect(() => {

  //   if (!socket.connected) socket.connect()
  //   dispatch(getFavourite())

  //   // alert("contactdata"+contactData.length)

    // console.log("contact isregi",isChecked);
    
    // if (contactData.length > 0 && isChecked === false) {
    //   // console.log("constact data page == > ");
      
    //   dispatch({ type: GET_REGISTERED_CONTACT, data: contactData })
    // }

  // }, [contactData])


  useEffect(() => {
    const checkAndDispatch = async () => {
      if (!socket.connected) socket.connect();
      dispatch(getFavourite());

      // try {
      //   const isChecked = await AsyncStorage.getItem('isChecked');

      //   // Ensure isChecked exists and is valid before parsing
      //   if (isChecked !== null && isChecked !== undefined) {
      //     const isCheckedBoolean = JSON.parse(isChecked);

      //     if (contactData.length > 0 && isCheckedBoolean === false) {
      //       console.log("GET_REGISTERED_CONTACT RUN ");
      //       dispatch({ type: GET_REGISTERED_CONTACT, data: contactData });
      //     }else{
      //       console.log("GET_REGISTERED_CONTACT NOT RUN ");
      //     }
      //   }
      // } catch (error) {
      //   console.error("Error retrieving or parsing isChecked:", error);
      // }
    };

    checkAndDispatch();
  }, [contactData, dispatch]);


  // useEffect(() => {

  //   const runEveryHalfHour = () => 
  //   {
  //     // 
  //     getLocation()
  //     // Your code here...
  //   };

  //   // Call the function immediately if needed
  //   runEveryHalfHour();

  //   // Set up the interval
  //   const interval = setInterval(runEveryHalfHour, 1800000); // 1800000 ms is 30 minutes

  //   // Clear the interval when the component is unmounted or the interval needs to be stopped
  //   return () => clearInterval(interval);
  // }, []);

  const UpdateLocation = (lat: any, lng: any) => {

    if (!socket.connected) {
      socket.connect()
      // showMessage("Oops, Socket not connected")
      return
    }
    // dispatch(updateLoaderStatus(true))
    // 

    if (lat === 0.0) {
      // Alert.alert("check")
      return
    }
    const body = {
      eventData: {
        longitude: lat,
        latitude: lng,
      },
      token: userData.token
    }
    // 
    socket.emit("updateUserLocation", body, confirmShared2)
  }

  const confirmShared2 = (response: any) => {
    // showMessage("User location updated successfully ")
    // 
    // dispatch(updateLoaderStatus(false))
  }

  const Locationsend = (cityname: any) => {

    if (!socket.connected) {
      socket.connect()
      // showMessage("Oops, Socket not connected")
      return
    }
    // dispatch(updateLoaderStatus(true))

    const body = {
      type: 'notification',
      eventData: {
        'status': 'pending',
        cityname: cityname
      },
      token: userData.token
    }
    // 
    socket.emit("locationNotification", body, confirmShared)
  }

  const confirmShared = (response: any) => {
    // showMessage("City Change location updated successfully ")
    // 
    // dispatch(updateLoaderStatus(false))
  }

  const getCityName = async (latitude: any, longitude: any) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyB-3Y4pu63r87hpTDQn_ZOr0Vq4ZO45FVI`
      );
      const data = response.data;
      
      if (data.status === 'OK') {
        // Extract city name from the response


        const cityComponent = data.results[0].address_components.find(
          (component: any) => component.types.includes('locality')
        );

        if (cityComponent) {
          const cityName = cityComponent.long_name;
          // setCityName(cityName);
          // 
          return cityName

        } else {
          console.warn('Locality not found in address components.');
          return ""
          // Set a default city name or handle the missing data case
        }

      }
    } catch (error) {
      console.error('Error fetching city name:', error);
      return ""
    }
  };

  const fetchCityName = async (latitude: any, longitude: any) => {
    try {
      // const { latitude, longitude } = await getCityName(latitude, longitude);
      const cityName = await getCityName(latitude, longitude);
      // 
      AsyncStorage.getItem('citystatus', (err, value) => {
        if (err) {
          
        } else {
          
          if (value == null) {
            AsyncStorage.setItem("citystatus", cityName)
          } else if (value === cityName) {

            Locationsend(cityName)

          } else if (value != cityName) {
            AsyncStorage.setItem("citystatus", cityName)
          }


        }
      })

    } catch (error) {
      console.error('Error fetching city name:', error);
      return ''; // Return empty string if an error occurs
    }
  };
  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();

    if (!hasPermission) {
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        //  
        UpdateLocation(position.coords.latitude, position.coords.longitude)

        if (userData.currentCity) {
          const dis: any = getDistanceFromLatLonInKm(position.coords.latitude, position.coords.longitude,
            userData.currentCity.latitude, userData.currentCity.longitude)
          

          if (parseFloat(dis) > 100) {
            fetchCityName(position.coords.latitude, position.coords.longitude);
          }
        }



        // 
      },
      error => {
        // Alert.alert(`Code ${error.code}`, error.message);

        
      },
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        distanceFilter: 0,
        forceRequestLocation: true,
        forceLocationManager: false,
        showLocationDialog: true,
      },
    );
  };

  useFocusEffect(
    useCallback(() => {
      requestCallLogPermission()
      // dispatch(getCallLogs({limit: 200}))
        StatusBar.setBackgroundColor('white');
        StatusBar.setBarStyle('dark-content');
      return () => {
        console.log('Screen is unfocused');
      };
    }, []),
  );

  const requestCallLogPermission = async () => {
    try {
      const status = await request(PERMISSIONS.ANDROID.WRITE_CALL_LOG);
      // setPermissionStatus(status);

      if (status === RESULTS.GRANTED) {
        // Alert.alert("Permission Granted", "You can now access and modify call logs.");
      } else {
        Alert.alert("Permission Denied", "Call log access is not granted.");
      }
    } catch (err) {
      console.warn(err);
    }
  };



  const hasPermissionIOS = async () => {
    const openSetting = () => {
      Linking.openSettings().catch(() => {
        Alert.alert('Unable to open settings');
      });
    };
    const status = await Geolocation.requestAuthorization('whenInUse');

    if (status === 'granted') {
      return true;
    }

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    }

    if (status === 'disabled') {
      Alert.alert(
        `Turn on Location Services to allow TelePhone App to determine your location.`,
        '',
        [
          { text: 'Go to Settings', onPress: openSetting },
          { text: "Don't Use Location", onPress: () => { } },
        ],
      );
    }

    return false;
  };


  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const hasPermission = await hasPermissionIOS();
      return hasPermission;
    }

    if (Platform.OS === 'android' && Platform.Version < 23) {
      return true;
    }

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (hasPermission) {
      return true;
    }

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    if (status === PermissionsAndroid.RESULTS.DENIED) {
      ToastAndroid.show(
        'Location permission denied by user.',
        ToastAndroid.LONG,
      );
    } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      ToastAndroid.show(
        'Location permission revoked by user.',
        ToastAndroid.LONG,
      );
    }

    return false;
  };

  // useEffect(() => {
  //   // Start observing contact changes
  //   contactSync.startObserving();

  //   // Initial contact sync
  //   contactSync.syncContacts();

  //   // Cleanup
  //   return () => {
  //     contactSync.stopObserving();
  //   };
  // }, []);

  const syncContact = async () => {
    setLoading(true);
    try {
      await contactSync.syncContacts();
      dispatch({ type: GET_CONTACTS, data: { type: 'RESET' } });
    } catch (error) {
      console.error('Error syncing contacts:', error);
      showMessage('Failed to sync contacts');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={mainStyle.screenContainer}>
      {/* <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} /> */}
      {/* <TopView />
      <TopHeader />
      <TopProfileHeader />
      <FavoriteView /> */}
      {/* <SavedContactList /> */}
      {/* <RecentTopView /> */}
      <CallLogList />
        {/* <SwipeList/> */}
      {/* <DialerButton /> */}
      {/* <LocationAlert
        selectText={"title"}
        selectedItem={(item:any) => { console.log("Selected Item", item) }}
        visible={true}
        setVisible={()=>{}}
      /> */}
 {loading && (
      <LoadingScreen />
    )}
    </SafeAreaView>
  )
}

export default ContactTab
