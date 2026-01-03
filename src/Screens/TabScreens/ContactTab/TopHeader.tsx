import { View, Text, Pressable, Linking, StyleSheet } from 'react-native'
import React from 'react'
import { Icons, matrics } from '../../../Theme'
import { useCameraPermission } from "react-native-vision-camera";
import { useNavigation } from '@react-navigation/native';
import Image from '../../../Component/Image';
import { addContactToDB, deleteAllRecords } from '../../../LocalDB/ContactDB';
import Contacts from "react-native-contacts";
import { useDispatch, useSelector } from 'react-redux';
import { updateLoaderStatus } from '../../../Redux/Actions/UserAction';
import { showMessage } from '../../../Utils';
import { GET_REGISTERED_CONTACT } from '../../../Redux/Constants';
const TopHeader = React.memo(() => 
{

 const { hasPermission, requestPermission } = useCameraPermission();  
 const navigation : any = useNavigation()
  const contactData = useSelector((state: any)=>state.deviceData.contactData)
  const dispatch = useDispatch();

 const openScanner = async () => {
    if (hasPermission) 
    {
      navigation.navigate("ScanScreen")
    } else {
      const res = await requestPermission();
      if (res) {
        navigation.navigate("ScanScreen")
      } else {
        Linking.openSettings();
      }
    }
  }


  const contactSetting=()=>{

    // navigation.navigate("SettingScreen");
    navigation.navigate('ShortProfile',{index:"0"})
  }

  const openContactForm = () => {
    navigation.navigate("CreateContact",{data:""});
        // navigation.navigate("ServiceSelectionScreen");

  };

  const syncContact = async()=>{
    deleteAllRecords()
    showMessage("Contact syncing ")
    const timeout = setTimeout(() => {
      dispatch({ type: GET_REGISTERED_CONTACT, data: contactData })
    }, 500);

    // Clean up the timeout to avoid memory leaks
    return () => clearTimeout(timeout);
  }

  const setNotification = () => {
    // Notifications.schduleNotification(date);
    // Notifications.schduleNotification(new Date(Date.now() + 5 * 100));
    // Notifications.schduleNotification(new Date(Date.now() + 5 * 100),"Contact Exchanged","Contact has been exchanged");

  };


  return (
    <View style={styles.miniHeader}>
    <Pressable 
      onPress={() => openContactForm()}
      style={{padding:'1%',marginHorizontal:'2%'}}>
      <Image source={Icons.plus} style={styles.headerIcon} type = "1"/>
    </Pressable>
    <Pressable
      onPress={openScanner}
      style={{padding:'1%',marginHorizontal:'2%'}}>
      <Image source={Icons.scanQR} style={styles.headerIcon}  type = "1"/>
    </Pressable>
    {/* <Pressable 
    onPress={()=>syncContact()}
    >
      <Image source={Icons.reload} style={styles.headerIcon}  type = "1"/>
    </Pressable> */}

      <Pressable 
        onPress={contactSetting}
        style={{padding:'1%',marginHorizontal:'2%'}}>
      <Image source={Icons.qrCode} style={styles.headerIcon_new}  type = "1"/>
    </Pressable>
  </View>
  )
})

export default TopHeader

const styles = StyleSheet.create(
    {
        miniHeader: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            marginRight: matrics.screenWidth * 3/ 100,
            marginVertical: matrics.screenWidth * 4 / 100
          },
          headerIcon: {
            height: matrics.screenWidth * 7 / 100,
            aspectRatio: 1 / 1,
            marginHorizontal: matrics.screenWidth * 1 / 100,
           
           
          },
          headerIcon_new:{
            height: matrics.screenWidth * 5.2 / 100,
            aspectRatio: 1 / 1,
            marginHorizontal: matrics.screenWidth * 3 / 100,
            
             
          }
    }
)