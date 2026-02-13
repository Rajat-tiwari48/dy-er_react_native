import React, { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, Alert, Linking, Platform, UIManager, Keyboard, LayoutAnimation, ActivityIndicator,StyleSheet } from "react-native"
import { useDispatch, useSelector } from "react-redux";
import { clearProfileTimeline, getProfileTimeline, updateLoaderStatus, updateProfileTimeline } from "../../../../Redux/Actions/UserAction";
import mainStyle from "../../../../Theme/Styles";
import TimelineList from "../../../../Component/TimelineViews/TimelineList";
import InputView from "../../../../Component/TimelineViews/InputView";
import socket from "../../../../Utils/socket";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { hasLocationPermission, showMessage } from "../../../../Utils";
import Geolocation from 'react-native-geolocation-service';
import NotAppuser from "../../../../Component/PopUp/NotAppuser";
import LocationAlert from "../../../../Component/PopUp/LocationAlert";
import { colors, Images, url } from "../../../../Theme";
import EmptyListView from "../../../../Component/EmptyListView";
import HeaderBack from "./HeaderBack";
import { ScrollView } from "react-native";
import Colors from "../../../../Theme/Colors";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
  
}
// 1. Import the dummy image at the top
const dummyImage = require('../../../../Assets/Images/dummy1.png');

const TimelineTab=(props: any)=>{

  const {
    localData,
    comingFrom // CompleteProfile || SharedContactProfile || savedContact
  } = props
  
  const [isnouserCallNote, setNoUserCallNote] = useState(false);
  const [islocation, setLocation] = useState(false);

  const navigation: any = useNavigation()
  const dispatch = useDispatch()
  const profileTimelineData = useSelector((state: any)=> state.user.profileTimelineData)
  const conversationID = useSelector((state: any)=> state.user.conversationID)
  const userData = useSelector((state: any)=> state.user.userData)
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [message,setMessage]=useState('')
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [loading,setLoading]=useState(false)
  const isConnected = useSelector((state:any) => state.NetworkReducer.isConnected);
  
  // Helper to get the valid ID
  const targetUserId = localData.userId || localData._id;

  useEffect(()=>{
    if(profileTimelineData.length==0){
      // ✅ FIX 1: Allow fetching if we have a valid ID, regardless of 'comingFrom' strict check
      if(targetUserId) 
        dispatch(getProfileTimeline({userId: targetUserId}))
  
      if(!socket.connected) socket.connect()
  
      return ()=>{
        dispatch(clearProfileTimeline())
      }
    }
  }, [userData])

  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      // ✅ FIX 2: Use targetUserId helper
      if (targetUserId) {
        dispatch(getProfileTimeline({ userId: targetUserId }));
      }
    });

    const blurListener = navigation.addListener("blur", () => {
      dispatch(clearProfileTimeline());
    });

    return () => {
      focusListener();
      blurListener();
    };
  }, [navigation, targetUserId]);

  useFocusEffect(
    useCallback(() => {
      if (targetUserId) {
        dispatch(getProfileTimeline({ userId: targetUserId }));
      }
      return () => {
        dispatch(clearProfileTimeline());
      };
    }, [targetUserId])
  );

  // ... (Socket logic remains the same) ...

 const handleSocketResponse = (response:any) => {
  console.log('✅ Server response:', response);
};

useFocusEffect(
  useCallback(() => {
    if (!conversationID) {
      console.log('⚠️ No conversationID found, skipping socket event.');
      return;
    }
    const body = { conversationId: conversationID, token: userData.token };
    console.log('📡 Setting active status for conversation:', conversationID);
    socket.emit('setActiveChat', { ...body, status: 'active' }, handleSocketResponse);

    return () => {
      console.log('📡 Setting inactive status for conversation:', conversationID);
      socket.emit('setActiveChat', { ...body, status: 'inactive' }, handleSocketResponse);
    };
  }, [conversationID, userData.token])
);

useEffect(() => {
  // Ensure we don't call socket.emit repeatedly
  if (!conversationID) return;

  // Emit "active" status when user is on the page
  const body = { conversationId: conversationID, token: userData.token };
  console.log('📡 Setting active status for conversation:', conversationID);
  socket.emit('setActiveChat', { ...body, status: 'active' }, handleSocketResponse);

  // Cleanup when the component unmounts or user navigates away
  return () => {
    console.log('📡 Setting inactive status for conversation:', conversationID);
    socket.emit('setActiveChat', { ...body, status: 'inactive' }, handleSocketResponse);
  };
}, [conversationID, userData.token]);


useEffect(() => {
  // Ensure the socket is connected
  console.log('Connecting to socket...');
  socket.connect();

  socket.on('connect', () => {
    console.log('Socket connected with ID:', socket.id);
  });

  socket.on('messageSeen', (data) => {
    console.log('Received messageSeen event:', data);
    if (targetUserId) {
      dispatch(getProfileTimeline({ userId: targetUserId }));
    }
  });

  // Cleanup the socket listener when the component unmounts
  return () => {
    console.log('Disconnecting socket...');
  };
}, [dispatch, targetUserId]);


  const confirmInsights = (response: any) => {
    // console.log("res clearCount ",JSON.stringify(response));
    // alert(JSON.stringify(response))
    };

  


  useEffect(()=>{
    if(conversationID !== "") {
      socket.emit("join_conversation", conversationID)
      const body = {
        conversationId: conversationID,
        token: userData.token,
      };
      console.log("body clearCount",JSON.stringify(body));
      socket.emit('clearCount', body, confirmInsights);
    } else {
      if (targetUserId) {
        dispatch(getProfileTimeline({ userId: targetUserId }));
      }
    }
  }, [conversationID])

  const confirmShared=(response: any)=>{
    console.log("end");
    console.log("ressssssss==> ",JSON.stringify(response));
      setLocation(false)
      setLoading(false)
    if(response.status === true){
      // showMessage(response.message)

      dispatch(updateProfileTimeline(response.data))
    }else{
      showMessage("Oops!, "+response.message)
    }

    dispatch(updateLoaderStatus(false))
  }

  const onShareContact=()=>{
    navigation.navigate("SelectContact", {data: localData, comingFrom: "timeline"})
  }

  const onSendCallNote=(callnote: string)=>{

    console.log("call note------> ",callnote);
 if(!isConnected)
      return showMessage('Oops, Internet not connected')
    
    if(callnote.length>0){

      if(!socket.connected){
        showMessage("Oops, Socket not connected")
        return 
      }

      // Use targetUserId (covers both userId and _id)
      if(targetUserId){
        const body = {
          type: "callnote",
          recievers : [targetUserId],
          eventData: {
            callnote: callnote
          },
          token : userData.token,
          conversationId: conversationID,
        }
        socket.emit("ShareContacts", body, confirmShared)
      } else {
        setNoUserCallNote(true)
        setMessage(callnote)
      // Alert.alert(
      //   "Important note!", 
      //   localData.firstName+" "+localData.lastName+" "+"doesn't use this app, Are you want to share call note as Text Message?",
      //   [
      //     {
      //       text: 'No',
      //       onPress: () => {},
      //       style: 'cancel',
      //     },
      //     {
      //       text: 'Yes',
      //       onPress: () => sendAsSms(callnote),
      //       style: 'cancel',
      //     }
      //   ]
      // )
      // showMessage("User not registered on this app")
    }
  }
  }


  const sendAsSms=(callnote : string)=>
  { 
    const  text = callnote      
    const url = (Platform.OS === 'android')
      ? `sms:${localData.phoneNumber}?body=${text}`
      : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;
    setNoUserCallNote(false)
    setMessage('')
    Linking.openURL(url)
  }
  const displayName = `${localData.firstName} ${localData.lastName}`;
  
// const profileImageSource = localData.profile 
//     ? { uri: `${localData.profile}` } 
//     : dummyImage;
const profileImageSource = localData.profile
    ? { uri: `${url.ImageURL}${localData.profile}` }
    : Images.dummy1; // Using Images.dummy1 from your config file
// console.log("localData in timeline tab",localData);

  const onShareLocation=async()=>{
     if(!isConnected)
          return showMessage('Oops, Internet not connected')

    const result = await hasLocationPermission()
    if(result){
     setLocation(true)
    
    }else{
      showMessage("Oops!, Location Permission Denied.")
    }

  }

  const shareLocationNow = () => {
    console.log("start");
    setLoading(true)
    if (!socket.connected) {
        showMessage("Oops, Socket not connected");
        return;
    }
    // console.log("localData.userId",localData.userId);
    // console.log("comingFrom",comingFrom);

    if (targetUserId) {
        dispatch(updateLoaderStatus(true));
        Geolocation.getCurrentPosition(
            (position) => {
                const body = {
                    type: "location",
                    recievers: [targetUserId],
                    eventData: {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    },
                    token: userData.token,
                    conversationId: conversationID,
                };
                socket.emit("ShareContacts", body, confirmShared);
            },
            (error) => {
                showMessage("Oops!, " + error.message);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    } else {
      setLocation(false)
      showMessage("User not registered.")
    }
};

 // Conditional rendering for loader or TimelineList
 const renderTimelineList = () => {

  // ✅ FIX 3: Check targetUserId instead of just userId to avoid "Empty" view when data exists
  if (!targetUserId) {
   return (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyListView title="Your Timeline is Empty" />
        </View>
      );
  }

  if (profileTimelineData.length === 0) {
    return (
      <View style={[mainStyle.loaderContainer, { flex: 1 }]}>
        <ActivityIndicator size="large" color={colors.baseBlack} />
        <Text style={mainStyle.loaderText}>Loading Timeline...</Text>
      </View>
    );
  } else {
    return (
      <View style={{ flex: 1 }}>
      <TimelineList
        type="private"
        listEmptyComponent={<EmptyListView/>}
        conversationID={conversationID}
        localData={localData}
        // ✅ FIX 4: REMOVE CONDITION. Always pass the data if we have it.
        data={profileTimelineData} 
      />
      </View>
    );
  }
};



return (
    <KeyboardAvoidingView
      style={{ flex: 1 }} // KeyboardAvoidingView needs to fill the screen
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={mainStyle.screenContainer}>
            <HeaderBack 
        title={displayName} 
        profileImage={profileImageSource}
        backgroundColor={Colors.hex_fff}
        color={Colors.hex_000}
        onTitlePress={() => navigation.navigate("CompleteProfile", {
          comingFrom: "savedContact",
      data: localData,               // <-- yaha full profile object pass hoga
          timeline: false
        })}
      />
        
        {/* SECTION 1: The Chat Area (Takes up all remaining space) */}
        {/* wrapping renderTimelineList in a View with flex: 1 ensures it expands */}
        <View style={{ flex: 1 }}>
            {renderTimelineList()}
        </View>

        {/* SECTION 2: The Input Area (Fixed height, stays at bottom) */}
        {/* Because the View above has flex: 1, this View will naturally be pushed to the bottom */}
        <InputView
          onShareLocation={onShareLocation}
          onShareContact={onShareContact}
          onSendCallNote={onSendCallNote}
        />

      </View>

      <NotAppuser
        visible={isnouserCallNote}
        message={localData.firstName + ' ' + localData.lastName +
          " doesn't use this app, Are you want to share call note as Text Message?"}
        onClosed={() => setNoUserCallNote(false)}
        onPress={() => sendAsSms(message)}
      />
      <LocationAlert
        visible={islocation}
        loading={loading}
        onClosed={() => setLocation(false)}
        onPress={() => shareLocationNow()}
      />

    </KeyboardAvoidingView>
  
  )
}

const styles = StyleSheet.create({
 mainContainer: {
    flex: 1,
    backgroundColor: Colors.f5,
 },
 headerContainer: {
    // No flex here, let it take its natural height
    zIndex: 1, 
 },
 listContainer: {
    flex: 1, // Crucial: This makes the middle section fill all available space
    overflow: 'hidden',
 },
 footerContainer: {
    // No flex here, InputView should dictate height
    justifyContent: 'flex-end',
    backgroundColor: Colors.hex_fff,
 }
});

export default TimelineTab;