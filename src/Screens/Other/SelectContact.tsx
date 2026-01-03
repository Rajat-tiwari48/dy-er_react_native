import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, Alert, Linking, Platform, Keyboard, Pressable } from "react-native"
import mainStyle from "../../Theme/Styles";
import { Button, CustomButton, CustomImage, SearchResultList } from "../../Component";
import { Icons, colors } from "../../Theme";
import styles from "./Style";
import { useDispatch, useSelector } from "react-redux";
import socket from "../../Utils/socket";
import { useNavigation } from "@react-navigation/native";
import { showMessage } from "../../Utils";
import { updateProfileTimeline } from "../../Redux/Actions/UserAction";
import { SafeAreaView } from "react-native-safe-area-context";

const SelectContact=(props: any)=>{
  

  const { data, comingFrom } = props.route.params
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const [text, setText] = useState('');
  const conversationID = useSelector((state: any)=> state.user.conversationID)

  const contactData = useSelector((state: any)=>state.deviceData.contactData)
  const userData = useSelector((state: any)=> state.user.userData)
  const [selectedContact, setSelectedContact] = useState<any>([])
  const [searchResult, setSearchResult] = useState(contactData)

  useEffect(()=>{
    console.log("comingFrom",comingFrom);
    
    if(!socket.connected) socket.connect();
  }, [])



  const debounce = (func: { (param: any): void; apply?: any; }, delay: number) => {
    let timeoutId: string | number | NodeJS.Timeout | undefined;
    return (...args: any) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  };

  // const compareString=(obj: any, str: string)=>{
  //   return (
  //     obj?.firstName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
  //     obj?.lastName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
  //     (obj?.firstName+" "+obj?.lastName).slice(0, str.length).toUpperCase() === str.toUpperCase()
  //   );
  // }

  const compareString = (obj: any, str: string) => {
  const firstName = obj?.firstName || '';
  const lastName = obj?.lastName || '';

  return (
    firstName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
    lastName.slice(0, str.length).toUpperCase() === str.toUpperCase() ||
    (firstName + " " + lastName).slice(0, str.length).toUpperCase() === str.toUpperCase()
  );
};

  const compareNumber=(obj: any, num: string)=>{
    return obj.phoneNumber.includes(num) || obj.alternateNumber.includes(num);
  }
  
  const onSearch=(param : any)=>{
    setText(param)
    if(param?.length > 0){
      
        setSearchResult(
          contactData.filter(
            (item: any) =>
              compareString(item, param) || compareNumber(item, param),
          ),
        );
    }else{
      setSearchResult(contactData)
    }
  }
  
  const debouncedSearch = debounce(onSearch, 500);

  const onSelectSingleContact=(item:any, index: any)=>{
    setSelectedContact([item])
    Keyboard.dismiss()
  }


  const shareToSingleContact=()=>{
    console.log("selectedContact",JSON.stringify(selectedContact[0]));
    
    if(!socket.connected){
      showMessage("Oops!, Socket not connected")
      return
    }

    if(data.userId){
      const body = {
        type: "contact",
        recievers : [data.userId],
        eventData: {
          id: selectedContact[0].id,
          firstName: selectedContact[0].firstName,
          lastName: selectedContact[0].lastName,
          phoneNumber:selectedContact[0].phoneNumber,
          alternateNumber: selectedContact[0].alternateNumber,
          userId: selectedContact[0].userId,
          profile: selectedContact[0].profile,
          userStatus: selectedContact[0].userStatus,
          currentCity: selectedContact[0].currentCity,
          isAlreadyRegistered:selectedContact[0].isAlreadyRegistered,
          homeCity: selectedContact[0].homeCity,
          designation: selectedContact[0].designation,
          company: selectedContact[0].company,
          emailId: selectedContact[0].emailId,
          upiId: selectedContact[0].upiId,
          bloodGroup: selectedContact[0].bloodGroup,
          userQr: selectedContact[0].userQr,
          recordID: selectedContact[0].recordID,
          isFavourite: selectedContact[0].isFavourite,
          isSpam: selectedContact[0].isSpam,
          isBlock: selectedContact[0].isBlock,
          defaultNumber: selectedContact[0].defaultNumber,
          groups: selectedContact[0].groups
        },
        token : userData.token
      }
      
      socket.emit("ShareContacts", body, confirmSingleShared)
    }else{
      Alert.alert(
        "Important note!", 
        "Some of the selected contact doesn't use this app, You want to share contact as Text Message?",
        [
          {
            text: 'No',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => shareToSingleAsSMS(),
            style: 'cancel',
          }
        ]
      )
    }
    
  }

  const confirmSingleShared=(response: any)=>{
    // console.log("confirmSingelShared", response)
    dispatch(updateProfileTimeline(response.data))
    navigation.goBack()
  }

  const shareToSingleAsSMS=()=>{
    const text = "Name="+selectedContact[0].firstName+" "+selectedContact[0].lastName+"\nPhone Number="+selectedContact[0].phoneNumber
    
    const url = (Platform.OS === 'android')
      ? `sms:${data.phoneNumber}?body=${text}`
      : `sms:/open?addresses=${data.phoneNumber}&body=${text}`;

    Linking.openURL(url)
  }
  
  const onSelectMultipleContact=(item:any, index: any)=>{
    Keyboard.dismiss()
    const i = selectedContact.findIndex((v:any, i:any)=>{
      return v.phoneNumber === item.phoneNumber
    })
    let selectedArray = [...selectedContact]

    if(i === -1){
      selectedArray.push(item)
      setSelectedContact(selectedArray)
    }else{
      selectedArray.splice(i, 1)
      setSelectedContact(selectedArray)
    }
  }

  const shareToMultipleContact=()=>{

    let recieversArray: string[] = []
    console.log("srrrrrr=>",JSON.stringify(selectedContact));
    
    selectedContact.filter((v:any, i:any)=>{
      // if(v.userId !== ""){
        recieversArray.push(v.userId)
      // }
    })

    // console.log("recieversArray", recieversArray)
    console.log("data",JSON.stringify(data));
    
    // if(recieversArray.length > 0){
      if(!socket.connected){
        showMessage("Oops!, Socket not connected")
        return
      }
      if(comingFrom==="timeline"){
      
        const body = {
          type: "contact",
          recievers : data.userId,
          eventData: selectedContact,
          token : userData.token,
          conversationId: conversationID,
        }
  
        console.log("body--> ",JSON.stringify(body));
        
        
        socket.emit("ShareContactinChat", body, confirmMultipleShared)
     
      }else{

        const body = {
          type: "contact",
          recievers : selectedContact,
          eventData: {
            id: data.id,
            firstName: data.firstName,
            lastName: data.lastName,
            phoneNumber:data.phoneNumber,
            alternateNumber: data.alternateNumber,
            userId: data.userId,
            profile: data.profile,
            userStatus: data.userStatus,
            currentCity: data.currentCity,
            isAlreadyRegistered:data.isAlreadyRegistered,
            homeCity: data.homeCity,
            designation: data.designation,
            company: data.company,
            emailId: data.emailId,
            upiId: data.upiId,
            bloodGroup: data.bloodGroup,
            userQr: data.userQr,
            recordID: data.recordID,
            isFavourite: data.isFavourite,
            isSpam: data.isSpam,
            isBlock: data.isBlock,
            defaultNumber: data.defaultNumber,
            groups: data.groups
          },            
          token : userData.token
        }

      console.log("body--> ",JSON.stringify(body));
      
      
      socket.emit("ShareProfile", body, confirmMultipleShared)
    }
    // }else{
    //   confirmMultipleShared({})
    // }
  }

  const confirmMultipleShared=(response: any)=>{

    if(data.userId){
      console.log("res",JSON.stringify(response));
      // showMessage(response.message)
    }else{
      showMessage("User not registered.")
    }
   
    // if(!response.status){
    //   showMessage("Oops!, "+response.message)
    //   return
    // }

    // const contacts = selectedContact.filter((v:any, i:any)=>{
    //   return v.userId === ""
    // })

    // if(contacts.length > 0){
    //   Alert.alert(
    //     "Important note!", 
    //     "Some of the selected contact doesn't use this app, You want to share contact as Text Message?",
    //     [
    //       {
    //         text: 'No',
    //         onPress: () => navigation.goBack(),
    //         style: 'cancel',
    //       },
    //       {
    //         text: 'Yes',
    //         onPress: () => shareToMultipleAsSMS(contacts),
    //         style: 'cancel',
    //       }
    //     ]
    //   )
    // }else{
      navigation.goBack()
    // }
  }

  const shareToMultipleAsSMS=(contacts: any)=>{

    const text = "Name="+data.firstName+" "+data.lastName+"\nPhone Number="+data.phoneNumber
    let numbers = '';
    contacts.forEach((item: any) => {
      numbers += `${item.phoneNumber},`;
    });
    numbers = numbers.slice(0, -1);
    
    const url = (Platform.OS === 'android')
      ? `sms:${numbers}?body=${text}`
      : `sms:/open?addresses=${numbers}&body=${text}`;

    Linking.openURL(url)
  }

  return(
    <SafeAreaView style={{flex:1}}>
    <View style={mainStyle.screenContainer}>
      <CustomButton style={styles.searchView}>
        <TextInput
          placeholder="Search"
          value={text}
          placeholderTextColor={colors.baseBlack}
          style={styles.searchInputStyle}
          onChangeText={(text)=>onSearch(text)}
        />

         {text.length > 0 ? (
            <Pressable onPress={() => onSearch('')}>
              <CustomImage
                source={Icons.close}
                style={styles.searchIcon}
                tintColor={colors.baseBlack}
              />
            </Pressable>
          ) : (
            <Pressable onPress={() => Keyboard.dismiss()}>
            <CustomImage
              source={Icons.search}
              style={styles.searchIcon}
              tintColor={colors.baseBlack}
            />
            </Pressable>
          )}
      </CustomButton>

      <SearchResultList
        data={searchResult}
        keyword={text}
        selectedContact={selectedContact}
        type="option"  // this type only for share and select contact list 
        onSelectContact={onSelectMultipleContact}
      />

      {selectedContact?.length > 0 && 
        <Button
          title="Send"
          buttonExtStyle={{alignSelf: "center"}}
          onPress={shareToMultipleContact}
        />
      }
    </View>
    </SafeAreaView>
  )
}

export default SelectContact