import React, { useEffect, useState } from "react";
import { Text, Alert,StatusBar, View, Platform, PermissionsAndroid, ToastAndroid, Linking } from "react-native";
import { colors } from "../../../Theme";
import mainStyle from "../../../Theme/Styles";
import { CommonActions, useFocusEffect, useIsFocused, useNavigation, useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { getGlobalTimeline, getGlobalTimelineReminder } from "../../../Redux/Actions/UserAction";
import AsyncStorage from "@react-native-async-storage/async-storage";
import socket from "../../../Utils/socket";
import Geolocation, { GeoPosition } from 'react-native-geolocation-service';
import BriefsScreen from "./BriefsScreen";

const Timeline=(props: any)=>{

  // console.log("============= Timeline Tab ==============  ")


  const navigation = useNavigation()
  const route = useRoute(); // ✅ Get latest route params

  const [isFollow, setIsFollow] = useState(false);
  
  
  // ✅ Update `isFollow` when screen is focused
  // useFocusEffect(
  //   React.useCallback(() => {
  //     console.log("Timeline route isFollow",route.params?.isfollow);

  //     if (route.params?.isfollow !== undefined) {
  //       console.log("jajajajajja");
        
  //       setIsFollow(route.params.isfollow);
  //     }
  //     console.log("Timeline isFollow",isFollow);

  //   }, [route.params,isFollow])
  // );

  const dispatch = useDispatch()
  const isFocused = useIsFocused()
  const [lat,setLat]= useState(0.0)
  const [lng,setLng]= useState(0.0)

  useEffect(() => {
    getLocation()
    if (route.params?.isfollow !== undefined) {
      console.log("jajajajajja");
      
      setIsFollow(route.params.isfollow);
    }

}, []);

const getLocation = async () => {
  const hasPermission = await hasLocationPermission();

  if (!hasPermission) {
    return;
  }

  Geolocation.getCurrentPosition(
    position => {
          setLat(position.coords.latitude)
          setLng(position.coords.longitude)
          // dispatch(getGlobalTimeline({page: 1,lat:position.coords.latitude,long:position.coords.longitude}))

          dispatch(
                getGlobalTimeline({
                  page: 1,
                  type: 'global',
                  lat: 0.0,
                  long: 0.0,
                }),
              );

               dispatch(
                        getGlobalTimeline({
                          page: 1,
                          type: 'locationSuggestion',
                          lat: position.coords.latitude,
                          long: position.coords.longitude,
                        }),
                      );

    },
    error => {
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


  // useEffect(()=>{

  //   dispatch(getGlobalTimeline({page: 1}))
    
  //   if(isFocused)  getLocation()
  // },[isFocused])



  const onLogout=()=>{
    // setSelect(true)
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: "Login"}]
      })
    )
    AsyncStorage.clear()
  }


  return(
    <View style={[mainStyle.screenContainer,{ backgroundColor: colors.backColor,}]}>
      {/* <StatusBar backgroundColor={colors.inputBg} barStyle={'dark-content'} /> */}
       {/* <TimelineSearch/> */}
     
       {/* <TimelineListView/>  */}
       <BriefsScreen isfollow={isFollow}/>
       
       {/* <Text style={mainStyle.logout} onPress={onLogout}>Logout</Text> */}
       {/* <ContactNotified
         isOpen={select}
         onClosed={() => setSelect(false)}
         onPress={()=>setSelect(false)}
      /> */}
    </View>
  )
}

export default Timeline

