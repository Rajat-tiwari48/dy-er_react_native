import React, { useCallback, useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  NativeModules,
  StatusBar,
  Alert,
  Linking,
  PermissionsAndroid,
  ToastAndroid,
  Platform,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import Header from "./Header";
import FollowUpCard from "./FollowUpCard";
import ServicesList from "./ServicesList";
import RecentCalls from "./RecentCalls";
import { callApi } from "../../../../Utils/ApiConfig";
import contactSync from "../../../../Utils/contactSync";
import { _createLinks, getDistanceFromLatLonInKm, showMessage } from "../../../../Utils";
import { useDispatch, useSelector } from "react-redux";
import { GET_CONTACTS } from "../../../../Redux/Constants";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { getContactsAction, getFavourite } from "../../../../Redux/Actions/DeviceDataAction";
import socket from "../../../../Utils/socket";
import { OneSignal } from "react-native-onesignal";
import { updateProfileQR } from "../../../../Redux/Actions/UserAction";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Geolocation, { GeoPosition } from 'react-native-geolocation-service';
import { PERMISSIONS, request, RESULTS } from "react-native-permissions";
import FocusAwareStatusBar from "../../../../Component/FocusAwareStatusBar";
import CallLogList from "./RecentCalls";
import Colors from "../../../../Theme/Colors";
// import CallLogList from "../../../TabScreens/RecentTab/CallLogList";

// import { showMessage } from "react-native-flash-message";



const HomePage = (props: any) => {
  const [searchText, setSearchText] = useState("");
  const [refreshing, setRefreshing] = useState(false);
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



  useEffect(() => {
    dispatch(getContactsAction({ type: "SET" }));
   

    let payload = {token : userData.token}
    socket.emit('join_globally',payload,joinedUser);
    TokenModule.setTokenData(userData.token)

  }, []);

  const joinedUser = (response:any) =>
    {
      //  console.log("response : of joined globally ",response); 
    }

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

  useEffect(() => {
    const checkAndDispatch = async () => {
      if (!socket.connected) socket.connect();
      dispatch(getFavourite());

    };

    checkAndDispatch();
  }, [contactData, dispatch]);

  const UpdateLocation = (lat: any, lng: any) => {

    if (!socket.connected) {
      socket.connect()
      // showMessage("Oops, Socket not connected")
      return
    }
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

  useEffect(() => {
    // Start observing contact changes
    contactSync.startObserving();

    // Initial contact sync
    contactSync.syncContacts();

    // Cleanup
    return () => {
      contactSync.stopObserving();
    };
  }, []);

  const syncContact = async () => {
    setLoading(true);
    try {
      await contactSync.syncContacts();
      // dispatch({ type: GET_CONTACTS, data: { type: 'RESET' } });
    } catch (error) {
      console.error('Error syncing contacts:', error);
      showMessage('Failed to sync contacts');
    } finally {
      setLoading(false);
    }
  };

  // Pull To Refresh
  const onRefresh = async () => {
    setRefreshing(true);
    // await fetchUserProfile();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color={Colors.hex_000}
        style={{ flex: 1, marginTop: 50 }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <FocusAwareStatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
      {/* 🔥 Header with API Data */}
      <Header
        name={userData?.name}
        status={userData?.status}
        profilePic={userData?.profilePic}
      />

      {/* Recent Activity Card */}
      <FollowUpCard
        service="Car Service | Tyre Polish"
        time="8:12 PM"
        assignedTo="Rohit (Mechanic)"
        status="FOLLOW UP"
        image="https://images.unsplash.com/photo-1601933471665-16896b6f68ec"
      />

      {/* Services Available */}
      <ServicesList
        services={[
          {
            name: "Electrician",
            image: "https://images.unsplash.com/photo-1573883430875-5b41f9e30a6a",
          },
          {
            name: "Technician",
            image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7",
          },
          {
            name: "Car Mechanic",
            image:
              "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
          },
          {
            name: "Plumber",
            image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25",
          },
        ]}
      />

      {/* Recent Calls */}
      {/* <RecentCalls /> */}
      <CallLogList />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: wp("4%"),
  },
});

