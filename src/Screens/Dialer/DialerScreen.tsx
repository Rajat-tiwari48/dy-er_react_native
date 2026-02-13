import React, { useEffect, useRef, useState } from "react";
import { View, NativeModules, Platform, StyleSheet, Alert, Linking, TouchableOpacity, Text } from "react-native"
import mainStyle from "../../Theme/Styles";
import { useDispatch, useSelector } from "react-redux";
import { updateFilteredContacts } from "../../Redux/Actions/DeviceDataAction";
import DialPadContainer from "./DialPadContainer";
let filteredJSON: any = {}
import Contacts from "react-native-contacts";


import { GET_CONTACTS } from "../../Redux/Constants";
import { deleteAllRecords } from "../../LocalDB/ContactDB";
import { filterDialerContacts,hasLocationPermission, isEmpty, showMessage } from "../../Utils";
import DialContactList from "./DialContactList";
import DialerInput from "./DialerInput";
import CallNote from "../../Component/CallNote";
import socket from "../../Utils/socket";
import { useNavigation } from "@react-navigation/native";
import Geolocation from 'react-native-geolocation-service';
import { matrics } from "../../Theme";
import { CustomImage } from "../../Component";
import FocusAwareStatusBar from "../../Component/FocusAwareStatusBar";
import Colors from "../../Theme/Colors";
import { fontSize } from "../../Theme/Fonts";

let typeCh=''
const DialerScreen = (props: any) => {

  const dispatch = useDispatch()

   var rawData = useSelector((state: any) => state.deviceData.contactData)

  //  exportToExcel(rawData, 'downloadfilename', true )

  const resultContacts = useSelector((state: any) => state.deviceData.filteredContacts)
  const [callingNumber, setCallingNumber] = useState("")
  const [cardCalling, setCardCallingNumber] = useState("")
  const [isNumberSelected, setSelectedUser] = useState("")
  const userData = useSelector((state: any) => state.user.userData);

  const allCalls = useSelector((state: any) => state.deviceData.allCalls);


  const filterRecordsWithoutName = (records: Array<{ [key: string]: any }>) => {
    return records.filter(
      record =>
        (!record.name || record.name.trim() === '')
    );
  };

  


  const filterdCalls =  filterRecordsWithoutName(allCalls)

 

  const mappedRecords = filterdCalls.map(record => ({
    alternateNumber: "",
    availabilityStatus: "",
    bloodGroup: "",
    businessUser: {},
    businessUserNumber: "",
    company: "",
    currentCity: "",
    defaultNumber: record.phoneNumber,
    designation: "",
    emailId: "",
    firstName: "",
    fromBusinessUser: 0,
    groups: '[{"id":1,"name":"Public"}]',
    homeCity: "",
    id: "",
    isAlreadyRegistered: 0,
    isBlock: 0,
    isBusinessUser: 0,
    isFavourite: 0,
    isSpam: 0,
    lastName: "",
    phoneNumber: record.phoneNumber,
    profile: "",
    profileType: "1",
    recordID: "",
    upiId: "",
    userId: "",
    userQr: "deep",
    userStatus: ""
  }));
  



 

  console.log(rawData.length);

  const filterArrayByPhoneNumber = (records: Array<{ [key: string]: any }>) => {
    return records.filter(
      record=> record.phoneNumber !== undefined && record.phoneNumber !== null && record.phoneNumber.trim() !== ''
    );
  };
  
  var contactData = rawData.concat(filterArrayByPhoneNumber(mappedRecords))




  const [item,setItem]=useState<any>({})
  const [checkValue,setClickedValue] = useState("")
  const [searchString, setSearchString] = useState<string[]>([])
  const [value, setValue] = useState(-1);
  const [callingSim, setCallingSim] = useState(true)
  const [callnote, setCallNote] = useState({
    isOpen: false,
    selectedContact: null,
  });
  const [typePress,setTypePress] = useState("")
  const contactSnapRef = useRef<any>(null)
  const textInputRef = useRef(null);

  const navigation :any= useNavigation();
  // console.log("contactData contacts",JSON.stringify(contactData));
  // console.log("resultContacts ",JSON.stringify(resultContacts));


  const onPressNum = (obj: any) => {

    let num = callingNumber + obj.num
    setCallingNumber(num)
    console.log("num"+num.length);

    let arr = resultContacts.length>0?resultContacts: contactData

    
    if(num.length>1)
      arr= resultContacts;
    const filteredContacts = filterDialerContacts(arr, num);
    dispatch(updateFilteredContacts(filteredContacts))
    filteredJSON[num] = JSON.stringify(filteredContacts)
    
    // setValue(0)
  }
  const clearDialog = ()=>{
    setValue(-1)
    setItem({})
  }

  const onBackPress = () => {
    if (callingNumber.length > 1) {
      setCallingNumber(prevState => prevState.slice(0, -1))
      setSelectedUser("")
      setValue(-1)
      setItem({})
      onBackFilter(callingNumber)
    } else {
      setCallingNumber("")
      setSelectedUser("")
      setCardCallingNumber('')
      setValue(-1)
      setItem({})
      dispatch(updateFilteredContacts([]))
      setSearchString([])
      filteredJSON = {}
    }
  }



  const onBackFilter = (numStr: string) => {
    let lastDigit = numStr.slice(-1)
    if (lastDigit === "*" || lastDigit === "#") return

    if (lastDigit === "1" || lastDigit === "0") {
      onFilterContactBack(numStr, searchString)
    } else {
      let length = (lastDigit === "7" || lastDigit === "9") ? searchString.length / 4 : searchString.length / 3
      const newStrArr = Array.from({ length }, (_, i) => searchString[i].slice(0, -1));
      setSearchString(newStrArr)
      onFilterContactBack(numStr, newStrArr)
    }
  }

  const onFilterContactBack = (numStr: string, strArr: any) => {
    let num = numStr.slice(0, -1)

    if (filteredJSON[num]) {
      dispatch(updateFilteredContacts(JSON.parse(filteredJSON[num])))
      delete filteredJSON[numStr]
    }
  }

  const onCall = () => {
    console.log("cardCalling",cardCalling);

    console.log("callingNumber",callingNumber);
    
    if (Platform.OS === "android") {
      if(cardCalling.length>0){
        NativeModules.DemoClass.MakeACall(cardCalling, callingSim ? "0" : "1");
      }else {
        if (callingNumber.length > 0) 
          NativeModules.DemoClass.MakeACall(callingNumber, callingSim ? "0" : "1");
      }
     
    }
  }

  

  const onChangeSlider = (data: any) => {

    console.log("data",data);
    if (value !== data) {
      setValue(data)
      if(data!=-1)
      // setCallingNumber(resultContacts[data])

      contactSnapRef?.current?.scrollToIndex({ animated: true, index: data, viewPosition: 0.5 })

    }
  }

  const clearNumber = () => {
    setSearchString([])
    setCallingNumber("")
    dispatch(updateFilteredContacts([]))
    filteredJSON = {}
    setValue(-1)
  }

  const onChangeSim = () => {
    setCallingSim(prevState => !prevState)
  }

  function getMatchingContact(phoneNumber: any) {
    // Normalize the phone number by removing any non-numeric characters
    const normalizedPhoneNumber = phoneNumber.replace(/[-\s]/g, '');
  
    // Function to check contact data
    const checkContact = (number: string) =>
      contactData.find((contact: any) => contact.phoneNumber.replace(/[-\s]/g, '') === number);
  
    // Try finding the contact with the given phone number
    let matchingContact = checkContact(normalizedPhoneNumber);
  
    // If not found, try finding the contact with '+91' prefix
    if (!matchingContact) {
      const phoneNumberWithCountryCode = `+91${normalizedPhoneNumber}`;
      matchingContact = checkContact(phoneNumberWithCountryCode);
    }
  
    return matchingContact || null;
  }


    function doesPhoneNumberExist(phoneNumber: any) {
      return contactData.some((contact:any) => contact.phoneNumber === phoneNumber);
    }

  const onPressSave = () => {

    if (doesPhoneNumberExist(callingNumber) || doesPhoneNumberExist(`+91${callingNumber}`)) {

      let profileObject=getMatchingContact(callingNumber)
      console.log("profileobj",JSON.stringify(profileObject));
      
      if(profileObject.profileType == 2){

        navigation.navigate('BusinessProfile', {
          data: profileObject,
          comingFrom: 'savedContact',
          keyboard:'',
          timeline:false
        });
      } else {
        navigation.navigate('CompleteProfile', {
            data: profileObject,
            comingFrom: 'savedContact',
            timeline:false
          });
        }
      // showMessage("Already exists in contacts")
    }
    else {
      const newContact =
      {
        phoneNumbers: [{
          label: 'mobile',
          number: callingNumber,
        }],
      };

      if (callingNumber.length > 0) {
        Contacts.openContactForm(newContact).then(contact => {
          // if (contact !== null) {
          //   setTimeout(() => { dispatch({ type: GET_CONTACTS, data: { type: "RESET" } }) }, 1000)
          //   deleteAllRecords()
          // }
        }).catch(error => {
          // error occurred

        });
      }
      else {

      }
    }
  }

  const selectContact = (item: any) => 
  {
    // console.log("item : =========>", item);
    setCallingNumber(item.phoneNumber)
    setSelectedUser(item)
  }


  const handleTextChange = async (newText:any) => {
    console.log("newText",newText);
    
    let num = newText.replace(/\s+/g, "");
    setCallingNumber(num)
    let arr = resultContacts.length>0?resultContacts: contactData
    const filteredContacts = filterDialerContacts(arr, num);
    filteredJSON[num] = JSON.stringify(filteredContacts)
  };

  const changeCallingNumber= (number:any)=>{
    // console.log("callingNumber",number);
    setCardCallingNumber(number)
  }
  const onChatPress = (type:any)=>{
    console.log("cjhat",type);
    // console.log("item",item);
    if(!isEmpty(item))
      onPress(type,item)
    // else 
    // showMessage("")
    // setClickedValue(type)
    // typeCh=type
  }

  const onSendCallNote = (callnote: string,type:string) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (item.userId) {
      const body = {
        type: 'callnote',
        recievers: [item.userId],
        eventData: {
          callnote: callnote,
          type:type,
          phoneNumber: item.phoneNumber,
          firstName: item.firstName,
          lastName: item.lastName,
        },
        token: userData.token,
      };
      socket.emit('ShareContacts', body, confirmShared);
    } else {
      Alert.alert(
        'Important note!',
        item.firstName +
          ' ' +
          item.lastName +
          ' ' +
          "doesn't use this app, Are you want to share call note as Text Message?",
        [
          {
            text: 'No',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => sendAsSms(callnote),
            style: 'cancel',
          },
        ],
      );
      // showMessage("User not registered on this app")
    }
  };
  const sendAsSms = (note: string) => {
    const text = note;
    const url =
      Platform.OS === 'android'
        ? `sms:${item.phoneNumber}?body=${text}`
        : `sms:/open?addresses=${item.phoneNumber}&body=${text}`;

    Linking.openURL(url);
    setCallNote({...callnote, isOpen: false, selectedContact: null});
  };


  const confirmShared = (response: any) => {
    setCallNote({...callnote, isOpen: false, selectedContact: null});
    if (response.status) {
      showMessage(response.message);
    } else {
      showMessage('Oops!, ' + response.message);
    }
    // dispatch(updateLoaderStatus(false));
  };

  const onShareLocation = async (data:any) => {
    const result = await hasLocationPermission();
    if (result) {
      Alert.alert(
        'Confirmation message',
        'Do you want to share your current location?',
        [
          {
            text: 'Cancel',
            onPress: () => {},
          },
          {
            text: 'Yes',
            onPress: () => {
              shareLocationNow(result, data);
            },
          },
        ],
      );
    } else {
      showMessage('Oops!, Location Permission Denied.');
    }
  };

  const shareLocationNow = (result: any, selectedContact: any) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (selectedContact.userId) {
      // dispatch(updateLoaderStatus(true));
      Geolocation.getCurrentPosition (
        position => {
          const body = {
            type: 'location',
            recievers: [selectedContact.userId],
            eventData: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            token: userData.token,
          };

          socket.emit('ShareContacts', body, confirmShared);
        },
        error => {
          showMessage('Oops!, ' + error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    } else {
      showMessage("User not registered.")
    }
  };



  const onPress = (icon: any, item: any) => {
    console.log('item : ', item);
    console.log('icon : ', icon);

    if (icon === 'call') {
      if (Platform.OS === 'android') {
        if (item?.phoneNumber.length > 0)
          NativeModules.DemoClass.MakeACall(item?.phoneNumber, '0');
      }
    } else if (icon === 'chat') {
      setCallNote({...callnote, isOpen: true, selectedContact: item});
    } else if (icon === 'location') {
      onShareLocation(item);
    } else {
      console.log('in reminder button ');
    }
  };

  useEffect(() => {
    setClickedValue(typeCh)
    // console.log("typech",typeCh);
    
  }, [checkValue]);
  
  const onCloseCallNote = () => {
    setCallNote({...callnote, isOpen: false, selectedContact: null});
  };


  return (
    // <View style={[mainStyle.screenContainer,{paddingBottom:'15%'}]}>
    //   <View style={[mainStyle.screenContainer, {backgroundColor: Colors.f5}]}>
    // <View style={styles.header}>
    //   <TouchableOpacity onPress={() => navigation.goBack()}>
    //     <CustomImage source={Icons.back} style={styles.backIcon} />
    //   </TouchableOpacity>
    //   <Text style={styles.headerTitle}>Dialer</Text>
    // </View>
    //   <DialContactList
    //     ref={contactSnapRef}
    //     checkvalue={checkValue}
    //     focusedIndex={value}
    //     selectContact={selectContact} />
        
    //   <DialerInput
    //     callingNumber={callingNumber}
    //     ref={textInputRef}
    //     onBackPress={onBackPress}
    //     clearDialog={clearDialog}
    //     item={item}
    //     clearNumber={clearNumber}
    //     handleTextChange={handleTextChange} />

    //   <DialPadContainer
    //     onPressNum={onPressNum}
    //     onBackPress={onBackPress}
    //     onCall={onCall}
    //     onChatPress={(type:any)=>onChatPress(type)}
    //     value={value}
    //     setitem={(obj:any)=>setItem(obj)}
    //     setCallingNumber={changeCallingNumber}
    //     cardCalling={cardCalling}
    //     clearIndex={()=>{setValue(-1),setItem({}),setCardCallingNumber('')}}
    //     onPressSave={onPressSave}
    //     onChangeSim={onChangeSim}
    //     callingSim={callingSim}
    //     clearNumber={clearNumber}
    //     onChangeSlider={onChangeSlider}
    //     callingNumber={callingNumber}
    //     isNumberSelected={isNumberSelected}
    //   />
    //    <CallNote
    //     isOpen={callnote.isOpen}
    //     onClosed={onCloseCallNote}
    //     onPress={(note:any,type:any)=>onSendCallNote(note,type)}
    //   /> 
    // </View>
    <View>
      <FocusAwareStatusBar backgroundColor={Colors.white} barStyle="dark-content" />
    </View>
  );
}

export default DialerScreen

const styles = StyleSheet.create({

  container: {
    flex: 1.1,
    // justifyContent: 'center'
  },
    header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: matrics.screenAverage * 3/100,
    paddingBottom: 16,
    backgroundColor: Colors.white,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: fontSize.font20,
    fontWeight: '600',
    color: Colors.hex_262626,
  },
})
