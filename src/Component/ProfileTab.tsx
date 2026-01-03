import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TextInput, Alert, BackHandler, ActivityIndicator, Pressable, Platform, NativeModules, Linking } from "react-native"
import { Icons, colors, matrics } from "../Theme";
import mainStyle from "../Theme/Styles";
import styles from "./Styles";
import CustomImage from "./CustomImage";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "./CustomButton";
import Clipboard from '@react-native-clipboard/clipboard';
import { bloodGroups, hasLocationPermission, showMessage } from "../Utils";
import { useNavigation } from "@react-navigation/native";
import GooglePlaces from "./GooglePlaces";
import BottomSheet from "./BottomSheet";
import { deleteContactAction } from "../Redux/Actions/DeviceDataAction";
import { SET_CONTACTS } from "../Redux/Constants";
import Contacts from "react-native-contacts";
import { removeContactFromDB } from "../LocalDB/ContactDB";
import { updateLoaderStatus } from "../Redux/Actions/UserAction";
import CallNote from "./CallNote";
import socket from "../Utils/socket";
import Geolocation from 'react-native-geolocation-service';

interface city {
  "cityName": string,
  "longitude": string | number,
  "latitude": string | number
}

const ProfileTab = (props: any) => {

  const {
    localData,
    editable,
    onSave,
    comingFrom
  } = props
  const navigation:any = useNavigation()
  const contactData = useSelector((state: any) => state.deviceData.contactData)
  const profileDetail = useSelector((state: any) => state.user.profileDetail)
  const isProfileDetailLoading = useSelector((state: any) => state.user.isProfileDetailLoading)
  const dispatch = useDispatch()
  const [profileData, setProfileData] = useState(localData)
  const [currentCity, setCurrentCity] = useState<city>(localData.currentCity)
  const [homeCity, setHomeCity] = useState<city>(localData.homeCity)
  const [email, setEmail] = useState(localData?.emailId)
  const [upi, setUpi] = useState(localData?.upiId)
  const [phoneNumber, setPhoneNumber] = useState(localData?.phoneNumber)
  const [alternateNumber, setAlternateNumber] = useState(localData?.alternateNumber)
  const [cityType, setCityType] = useState("current")
  const [showCityModal, setCityModal] = useState(false)
  const [bloodGroup, setBloodGroup] = useState(localData?.bloodGroup)
  const [showBloodModal, setBloodModal] = useState(false)
  const [select,setSelect]=useState(false)
  const userData = useSelector((state: any)=> state.user.userData)

  useEffect(()=>{

    if(!socket.connected) socket.connect()

  }, [])

  useEffect(()=>{
    // setBloodGroup(profileDetail?.bloodGroup)
    // setCurrentCity(profileDetail?.currentCity)
    // setHomeCity(profileDetail?.homeCity)
    // setEmail(profileDetail?.emailId)
    // setUpi(profileDetail?.upiId)
    setProfileData(profileDetail)
  }, [profileDetail])

  const onCopyText = (text: string) => {
    Clipboard.setString(text)
    showMessage("Text Copied to Clipboard")
  }

  const onShareLocation=async()=>{
    const result = await hasLocationPermission()
    if(result){
      Alert.alert(
        "Confirmation message",
        "Do you want to share your current location?",
        [
          { 
            text: "Cancel",
            onPress: ()=>{},
          },
          {
            text: "Yes",
            onPress: ()=>{shareLocationNow(result)}
          }
        ]
      )
    }else{
      showMessage("Oops!, Location Permission Denied.")
    }

  }

  const shareLocationNow=(result: any)=>{
    if(!socket.connected){
      showMessage("Oops, Socket not connected")
      return 
    }

    if(localData.userId){
      
      dispatch(updateLoaderStatus(true))
      Geolocation.getCurrentPosition(
        (position)=>{
          const body = {
            type: "location",
            recievers : [localData.userId],
            eventData: {
              "latitude": position.coords.latitude,
              "longitude": position.coords.longitude
            },
            token : userData.token
          }
    
          socket.emit("ShareContacts", body, confirmShared)
        },
        (error)=>{
          showMessage("Oops!, "+error)
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000}
      )
      
    }else{
      showMessage("User not registered.")
    }
  }

  const confirmShared=(response: any)=>{
    setSelect(false)
    if(response.status){
      showMessage(response.message)
    }else{
      showMessage("Oops!, "+response.message)
    }

    dispatch(updateLoaderStatus(false))
  }



  const onSendCallNote=(callnote: string,type:string)=>{


    if(!socket.connected){
      showMessage("Oops, Socket not connected")
      return 
    }

    
    if(localData.userId){
      const body = {
        type: "callnote",
        recievers : [localData.userId],
        eventData: {
          callnote: callnote,
          type:type
        },
        token : userData.token
      }

      socket.emit("ShareContacts", body, confirmShared)
    }else
    {
      Alert.alert(
        "Important note!", 
        localData.firstName+" "+localData.lastName+" "+"doesn't use this app, Are you want to share call note as Text Message?",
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
          }
        ]
      )
      // showMessage("User not registered on this app")
    }
  }
  const sendAsSms=(callnote : string)=>
  { 
    const  text = callnote      
    const url = (Platform.OS === 'android')
      ? `sms:${localData.phoneNumber}?body=${text}`
      : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;

    Linking.openURL(url)
    setSelect(false)
  }



  const changeProfileData=(field: string, value: any)=>{
    let obj = {
      ...profileData,
      [field]: value
    }

    setProfileData(obj)
  }

  const changeCity = (type: string) => {
    if (editable) {
      setCityType(type)
      setCityModal(true)
    }
  }

  const onSelectCity = (data: any, details: any) => {
    setCityModal(false)
    if (cityType === "current") {
      let obj = {
        "cityName": details.name,
        "longitude": details.geometry.location.lng,
        "latitude": details.geometry.location.lat
      }
      changeProfileData("currentCity", obj)
    } else {
      let obj = {
        "cityName": details.name,
        "longitude": details.geometry.location.lng,
        "latitude": details.geometry.location.lat
      }
      changeProfileData("homeCity", obj)
    }
  }

  const onSelectBlood = (item: any) => {
    setBloodModal(false)
    changeProfileData("bloodGroup", item.name)
  }

  const confirmDeleteContact = () => {
    Alert.alert('Hold on!', 'Are you sure to delete contact ?', [
      {
        text: 'Cancel',
        onPress: () => { },
        style: 'cancel',
      },
      { text: 'Delete', onPress: () => onDeleteContact() },
    ]);
  }

  const onDeleteContact = () => {

    dispatch(updateLoaderStatus(true))

    Contacts.deleteContact(localData)
      .then((res) => {
        removeContactFromDB(localData)
        const index = contactData.findIndex((v: any, i: any) => {
          return v.id === localData.id
        })

        if (index !== -1) {
          let array = [...contactData]
          array.splice(index, 1)
          dispatch({ type: SET_CONTACTS, data: array })
          showMessage("Contact Deleted!")
          navigation.goBack()

        } else {
          showMessage("Something Went Wrong!")
        }
        dispatch(updateLoaderStatus(false))
      })
      .catch((error) => {
        
        dispatch(updateLoaderStatus(false))
      })

    // dispatch(deleteContactAction(localData))

  }

  const onSaveChanges = () => {
    if (!editable) {
      const index = profileData.phoneNumber.indexOf("+91");
      let phone_number = profileData.phoneNumber
      if (index === -1)
        phone_number = "+91" + profileData.phoneNumber

      const filter = { phoneNumbers: phone_number }

      let payload = {
        limit: 100,
        type: "history",
        filter: filter
      }
      navigation.navigate("CallHistory", { data: payload })
    
    }
    else {

      let data = {
        "emailId": profileData.emailId,
        "upiId": profileData.upiId,
        "phoneNumber": profileData.phoneNumber,
        "alternateNumber": profileData.alternateNumber,
        "currentCity": profileData.currentCity,
        "homeCity": profileData.homeCity,
        "bloodGroup": profileData.bloodGroup
      }
      onSave(data)
    }
  }

  const CallNumber = () => {
    if (Platform.OS === "android") {
      if (phoneNumber.length > 0) NativeModules.DemoClass.MakeACall(phoneNumber, "0");
    }
  }



  return (
    <>
      <ScrollView
        style={mainStyle.screenContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mobileNumberView}>
          <View style={styles.mobileNumberSubView}>
            <CustomImage
              source={Icons.callIcon}
              style={styles.callIcon}
              tintColor={colors.pureBlack}
            />
            <TextInput
              style={styles.mobileText}
              editable={comingFrom === "myContact" && editable}
              onChangeText={text => { changeProfileData("phoneNumber", text), setPhoneNumber(text) }}
              value={phoneNumber}
            />
            <Text style={styles.count}>1</Text>
          </View>
          {alternateNumber && (
            <View style={styles.mobileNumberSubView}>
              <CustomImage
                source={Icons.callIcon}
                style={styles.callIcon}
                tintColor={colors.pureBlack}
              />
              <TextInput
                style={styles.mobileText}
                editable={comingFrom === "myContact" && editable}
                onChangeText={text => { changeProfileData("alternateNumber", text), setAlternateNumber(text) }}
                value={alternateNumber}
              />
              <Text style={styles.count}>2</Text>
            </View>
          )}
        </View>

        {/* Options tabs */}
        {comingFrom !== 'myContact' && (
          <View style={styles.callOptionTabView}>
            <Pressable style={styles.callTabView}
              onPress={() => CallNumber()}
            >
              <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
              <Text style={styles.callCount}>2</Text>
              <Text style={styles.tabLabel}>Call</Text>
            </Pressable>
            <Pressable style={styles.callTabView} onPress={()=>setSelect(true)}>
              <CustomImage
                source={Icons.resend}
                style={styles.tabIcon}
                tintColor={colors.white}/>
              <Text style={styles.tabLabel}>Call Note</Text>
            </Pressable>
            <View style={styles.callTabView}>
              <CustomImage source={Icons.clock} style={styles.tabIcon} />
              <Text style={styles.tabLabel}>Remind me</Text>
            </View>
            <Pressable style={styles.callTabView} onPress={()=>onShareLocation()}>
              <CustomImage
                source={Icons.location}
                style={styles.locationIcon}
              />
              <Text style={styles.tabLabel}>Location</Text>
            </Pressable>
          </View>
        )}

        {localData?.profile ? (
          <>
            {comingFrom !== 'myContact' && (
              <View style={[styles.groupContainer]}>
                <Text style={styles.groupLabel}>Groups</Text>
                <Text style={styles.selectedGroup}>Friends</Text>
                <Text style={styles.selectedGroup}>Public</Text>
              </View>
            )}

            {/* Bio Details  */}
            <Text style={styles.bioLabel}>Bio</Text>
            <View style={[styles.bioDetailContainer]}>
              <View style={styles.bioDetail}>
                <Text style={styles.bioDetailTitle}>Blood Group</Text>
                <Text
                  style={styles.bioDetailValue}
                  onPress={() => (editable ? setBloodModal(true) : {})}>
                  {profileData?.bloodGroup}
                </Text>
              </View>
              <View style={styles.bioDetail}>
                <Text style={styles.bioDetailTitle}>Lives In</Text>
                <Text
                  style={styles.bioDetailValue}
                  onPress={() => changeCity('current')}>
                  {profileData?.currentCity?.cityName}
                </Text>
              </View>
              <View style={styles.bioDetail}>
                <Text style={styles.bioDetailTitle}>Home City</Text>
                <Text
                  style={styles.bioDetailValue}
                  onPress={() => changeCity('home')}>
                  {profileData?.homeCity?.cityName}
                </Text>
              </View>
            </View>

            <Text style={styles.bioLabel}>Important Ids</Text>
            <View style={[styles.bioDetailContainer]}>
              <View style={styles.bioDetail}>
                <Text style={[styles.bioDetailTitle,{flex:0}]}>Email</Text>
                <TextInput
                  style={[styles.bioDetailValue,{textAlign:"right",marginLeft:10}]}
                  editable={editable}
                  multiline
                  onChangeText={text => changeProfileData("emailId", text)}
                  value={profileData?.emailId}/>
                <CustomButton
                  style={styles.copyIconView}
                  onPress={() => onCopyText(email)}>
                  <CustomImage
                    source={Icons.copyText}
                    style={styles.copyIcon}
                  />
                </CustomButton>
              </View>
              {upi && (
                <View style={styles.bioDetail}>
                  <Text style={[styles.bioDetailTitle,{flex:0}]}>UPI Id</Text>
                  <TextInput
                    style={[styles.bioDetailValue,{textAlign:"right",marginLeft:10}]}
                    editable={editable}
                    onChangeText={text => changeProfileData("upiId", text)}
                    value={profileData?.upiId}
                  />
                  <CustomButton
                    style={styles.copyIconView}
                    onPress={() => onCopyText(upi)}>
                    <CustomImage
                      source={Icons.copyText}
                      style={styles.copyIcon}
                    />
                  </CustomButton>
                </View>
              )}
            </View>
          </>
        ) : (
          <View
            style={[
              mainStyle.container,
              mainStyle.screenContainer,
              { height: (matrics.screenHeight * 20) / 100 },
            ]}>
            {isProfileDetailLoading && (
              <ActivityIndicator size={'large'} color={colors.baseBlack} />
            )}
          </View>
        )}

        {comingFrom === 'myContact' && editable && (
          <View style={{ flex: 1, justifyContent: 'flex-end' }}>
            <Button
              title={'Save Changes'}
              buttonExtStyle={styles.callHistoryBtn}
              titleExtStyle={styles.callHistoryLabel}
              onPress={onSaveChanges}
            />
          </View>
        )}

        {comingFrom !== 'myContact' && (
          <>
            <View style={styles.blockOptionContainer}>
              <CustomButton style={styles.blockOptionView}>
                <CustomImage source={Icons.spam} style={styles.blockIcon} />
                <Text style={styles.blockOptionLabel}>Spam</Text>
              </CustomButton>
              <CustomButton style={styles.blockOptionView}>
                <CustomImage source={Icons.block} style={styles.blockIcon} />
                <Text style={styles.blockOptionLabel}>Block</Text>
              </CustomButton>
              <CustomButton style={styles.blockOptionView} onPress={confirmDeleteContact}>
                <CustomImage source={Icons.delete} style={styles.blockIcon} />
                <Text style={styles.blockOptionLabel}>Delete</Text>
              </CustomButton>
            </View>

            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
              <Button
                title={editable ? 'Save Changes' : 'Call History'}
                buttonExtStyle={styles.callHistoryBtn}
                titleExtStyle={styles.callHistoryLabel}
                onPress={onSaveChanges}
              />
            </View>
          </>
        )}

        <BottomSheet
          isOpen={showBloodModal}
          data={bloodGroups}
          onSelect={onSelectBlood}
          onClosed={() => setBloodModal(false)}
          showSearchBar={false}
        />
      </ScrollView>

      <GooglePlaces
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
     <CallNote
         isOpen={select}
         onClosed={() => setSelect(false)}
         onPress={(note:any,type:any)=>onSendCallNote(note,type)}
      />
    </>
  );
}

export default ProfileTab