import React, { useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Icons, colors, fontSize, fontType, matrics } from "../../Theme";
import { Button, Container, OtpInput } from "../../Component";
import { Ripple } from "../../MiniLibs";
import { showMessage } from "../../Utils";
import { callApi } from "../../Utils/ApiConfig";
import { useDispatch, useSelector } from "react-redux";
import mainStyle from "../../Theme/Styles";
import { CommonActions } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { updateLoaderStatus, updateOtpValue, updateSwitchProfile, updateUserData } from "../../Redux/Actions/UserAction";
import Timer from "../../Component/Timer";
import Image from "../../Component/Image";
import { GET_CONTACTS } from "../../Redux/Constants";

const Verify=(props: any)=>{
  const { navigation } = props
  const dispatch = useDispatch()
  const userData = useSelector((state: any)=>state.user.userData)
  const linkData = useSelector((state: any)=>state.user.linkData)

  // console.log("userData : in verify : ",userData);
  console.log("linkData : in verify : ",linkData);
  
  const otpValue = useSelector((state: any)=>state.user.otpValue)

  const [isTimerRunning, setTimerRunning] = useState(true)

  useEffect(()=>{
    return ()=> {
      dispatch(updateOtpValue({"value": "", "index": 4}))
    }
  }, [])
  
  const validateUserInput = () => {
    let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
    if (finalOtp.length < 4) {
      showMessage('Please Enter 4 Digit OTP.', false);
      // navigation.navigate('SignupPart1');
      return false;
    }

    return true;
  };

  const onNext=()=>{
    navigation.navigate("Welcome")
    // if(validateUserInput()){
    //   dispatch(updateLoaderStatus(true))
    //   let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
    //   let body = {
    //     "phoneNumber": userData.phoneNumber,
    //     "otp": finalOtp
    //   }
    //   callApi("verifyUser", 'POST', body)
    //   .then((response: any) => {
    //       console.log("ressssssss",JSON.stringify(response));
          
        
    //     dispatch(updateLoaderStatus(false))
    //     if (response.status === 'success') {
    //       // 
          
    //       if(response.isUserExist)
    //       {
    //         console.log("response login",JSON.stringify(response));
          
    //         AsyncStorage.setItem("profile","user")
    //         AsyncStorage.setItem("userData", JSON.stringify(response.userData))
    //         dispatch(updateSwitchProfile("user"))
    //         dispatch(updateUserData(response.userData))

    //         if(linkData!==null && response.userData?.id!==linkData.metaData?.id)
    //         {
    //           console.log("==========in verify existing user ========");


    //           if(linkData.isShowBussiness==="true")
    //           {
    //             navigation.dispatch(
    //               CommonActions.reset({
    //                 index: 0,
    //                 routes: [
    //                   { name: "BottomTabNavigator", params: { isLoggedIn: true } },  // Passing isLoggedIn here
    //                   { name: "BusinessProfile", params: {
    //                     data: { ...linkData.metaData.businessUser },
    //                     comingFrom: 'scanner',
    //                     isLoggedIn: true // Flag indicating user came from login
    //                   }},
    //                 ],
    //               })
    //             );
    //           }
    //           else
    //           {
    //             navigation.dispatch(
    //               CommonActions.reset({
    //                 index: 0,
    //                 routes: [
    //                   { name: "BottomTabNavigator", params: { isLoggedIn: true } },  // Passing isLoggedIn here
    //                   { name: "CompleteProfile", params: {
    //                     data: { ...linkData.metaData, userId: linkData.metaData.id },
    //                     comingFrom: 'scanner',
    //                     isLoggedIn: true // Flag indicating user came from login
    //                   }},
    //                 ],
    //               })
    //             );
    //           }
    //         }
    //         else
    //         {
    //           console.log("========same user in verify ========= "); 
    //           navigation.dispatch(
    //             CommonActions.reset({
    //               index: 0,
    //               routes: [
    //                 { name: "BottomTabNavigator", params: { isLoggedIn: true } } // Pass the flag here too
    //               ]
    //             })
    //           )
    //         }
    //       }
    //       else
    //       {
    //         navigation.navigate('SignupPart1');
    //       }
    //       dispatch(updateOtpValue({"value": "", "index": 4}))
    //     } else {
    //       // setisLoading(false);
    //       showMessage(response.message, false);
    //     }
        
    //   })
    //   .catch((error)=>{
    //     // console.log("error",error);
        
    //     dispatch(updateLoaderStatus(false))
    //     showMessage("Oops "+error)
    //   })
    // }
  }

  const resendOtp=()=>{

    if(isTimerRunning) return
    let body = {
      "phoneNumber": userData.phoneNumber
    }

    callApi("resendOtp", "POST", body)
    .then((response)=>{
      // 
      if(response.status=="success"){
        dispatch(updateOtpValue({"value": "", "index": 4}))
        setTimerRunning(true)
        showMessage("New OTP Sent Successfully.")
      }else{
        showMessage(response.message)
      }
    })
    .catch((error)=>{
      showMessage("Oops "+error)
    })
  }


  return (
    <Container>
      <Text style={styles.name}>
        Hi ! {userData.firstName} {userData.lastName}
      </Text>
      <Text style={mainStyle.h6}>
        Waiting to Automatically detect SMS sent to
      </Text>
      <Text style={styles.mobileNumber}>{userData.phoneNumber}</Text>
      <Text style={styles.wrongNumber} onPress={() => navigation.goBack()}>
        Wrong Number?
      </Text>

      <OtpInput />

      <Text style={styles.code}>Enter 4 Digit Code</Text>
      {isTimerRunning ? (
        <Timer
          duration={30}
          onTimeEnd={() => setTimerRunning(false)}
          isTimerRunning={isTimerRunning}
        />
      ) : (
        <Pressable style={styles.resendView} onPress={resendOtp}>
          <Image source={Icons.resend} style={styles.resendIcon} type="1"/>
          <Text style={styles.resend}>Resend SMS</Text>
        </Pressable>
      )}
      <View style={{ justifyContent: 'flex-end', marginTop:Platform.OS==="android"?"40%":"50%"}}>
        <Ripple style={mainStyle.ripple} onPress={onNext}>
          <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} type="1"/>
        </Ripple>
      </View>
    </Container>
  );
}

export default Verify

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: fontSize.font24,
    color: colors.baseBlack,
    fontFamily: fontType.NunitoExtraBold,
    marginBottom: (matrics.screenWidth * 12) / 100,
    marginTop: (matrics.screenWidth * 25) / 100,
  },
  detectSMS: {
    marginVertical: (matrics.screenWidth * 5) / 100,
  },
  mobileNumber: {
    fontSize: fontSize.font18,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoBold,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },
  wrongNumber: {
    fontSize: fontSize.font12,
    color: colors.lightBlue,
    fontFamily: fontType.NunitoRegular,
  },
  OTPContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: (matrics.screenWidth * 70) / 100,
    marginVertical: (matrics.screenWidth * 6) / 100,
    // backgroundColor: "red"
  },
  otpInput: {
    color: colors.lightBlack,
    fontSize: fontSize.font28,
    fontFamily: fontType.NunitoBold,
    borderBottomWidth: 2.5,
    borderColor: colors.lightBlack,
    textAlign: 'center',
    paddingHorizontal: (matrics.screenWidth * 2) / 100,
  },
  code: {
    fontSize: fontSize.font14,
    color: colors.lightBlack,
    fontFamily: fontType.NunitoRegular,
    marginVertical: (matrics.screenWidth * 4) / 100,
  },
  resendView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: (matrics.screenWidth * 2) / 100,
  },
  resend: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.pureBlack,
    marginLeft: (matrics.screenWidth * 1) / 100,
  },
  resendIcon: {
    width: (matrics.screenWidth * 3.5) / 100,
    // height: matrics.screenWidth*4/100,
    aspectRatio: 1 / 1,
  },
});