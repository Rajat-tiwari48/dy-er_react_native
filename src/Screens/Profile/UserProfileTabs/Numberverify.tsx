import React, { useEffect, useState } from "react";
import { Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useDispatch, useSelector } from "react-redux";

import { CommonActions, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { updateLoaderStatus, updateOtpValue, updateSwitchProfile, updateUserData } from "../../../Redux/Actions/UserAction";
import { showMessage } from "../../../Utils";
import { callApi } from "../../../Utils/ApiConfig";
import { Container, OtpInput } from "../../../Component";
import mainStyle from "../../../Theme/Styles";
import Timer from "../../../Component/Timer";
import Image from "../../../Component/Image";
import { colors, fontSize, fontType, Icons, matrics } from "../../../Theme";
import { Ripple } from "../../../MiniLibs";


const Numberverify = (props: any) => {
  const { visible, onClose, phoneNumber } = props;
  const dispatch = useDispatch();
  const navigation:any= useNavigation();
  const userData = useSelector((state: any) => state.user.userData);
  const otpValue = useSelector((state: any) => state.user.otpValue);

  const [isTimerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    return () => {
      dispatch(updateOtpValue({ value: "", index: 4 }));
    };
  }, []);

  const validateUserInput = () => {
    let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
    if (finalOtp.length < 4) {
      showMessage("Please Enter 4 Digit OTP.", false);
      return false;
    }

    return true;
  };

  const onNext = () => {
    if (validateUserInput()) {
      dispatch(updateLoaderStatus(true));
      let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
      let body = {
        phoneNumber: phoneNumber,
        otp: finalOtp,
      };
      callApi("verifyOtpWithToken", "POST", body)
        .then((response: any) => {
          dispatch(updateLoaderStatus(false));
          console.log("respinse",JSON.stringify(response));
          
          if (response.status === "success") {
           
              // AsyncStorage.setItem("profile", "user");
              // AsyncStorage.setItem("userData", JSON.stringify(response.userData));
              // dispatch(updateSwitchProfile("user"));
              // dispatch(updateUserData(response.data));
              onClose(true)
              } else {
               
              }
             
           
            dispatch(updateOtpValue({ value: "", index: 4 }));
        
        })
        .catch((error) => {
          dispatch(updateLoaderStatus(false));
          showMessage("Oops " + error);
        });
    }
  };

  const resendOtp = () => {
    if (isTimerRunning) return;
    let body = {
      phoneNumber: phoneNumber,
    };

    callApi("resendOtp", "POST", body)
      .then((response) => {
        if (response.status == "success") {
          dispatch(updateOtpValue({ value: "", index: 4 }));
          setTimerRunning(true);
          showMessage("New OTP Sent Successfully.");
        } else {
          showMessage(response.message);
        }
      })
      .catch((error) => {
        showMessage("Oops " + error);
      });
  };

  return (
    <Modal visible={visible} transparent={true} animationType="slide"
    onRequestClose={() => { onClose(false) } }
>
      <View style={{flex:1,justifyContent:'center',margin:40}}>
      <View style={{backgroundColor:'white',justifyContent:'center',alignItems:'center',borderRadius:20}}>
      <Text style={styles.name}>
        Hi ! {userData.firstName} {userData.lastName}
      </Text>
      <Text style={mainStyle.h6}>
        Waiting to Automatically detect SMS sent to
      </Text>
      <Text style={styles.mobileNumber}>{phoneNumber}</Text>
      <Text style={styles.wrongNumber} onPress={() => onClose(false)}>
        Wrong Number?
      </Text>
        <OtpInput/>

        <Text style={styles.code}>Enter 4 Digit Code</Text>
        {isTimerRunning ? (
          <Timer duration={30} onTimeEnd={() => setTimerRunning(false)} isTimerRunning={isTimerRunning} />
        ) : (
          <Pressable style={styles.resendView} onPress={resendOtp}>
            <Image source={Icons.resend} style={styles.resendIcon} type="1" />
            <Text style={styles.resend}>Resend SMS</Text>
          </Pressable>
        )}
        <View style={{ justifyContent: "flex-end", }}>
          <Ripple style={mainStyle.ripple} onPress={onNext}>
            <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} type="1" />
          </Ripple>
        </View>
      </View>
      </View>
    </Modal>
  );
};

export default Numberverify;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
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
    color: colors.lightBlack,
    fontFamily: fontType.NunitoBold,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },
  wrongNumber: {
    fontSize: fontSize.font12,
    color: colors.lightBlue,
    fontFamily: fontType.NunitoRegular,
  },
  OTPContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: (matrics.screenWidth * 70) / 100,
    marginVertical: (matrics.screenWidth * 6) / 100,
  },
  otpInput: {
    color: colors.lightBlack,
    fontSize: fontSize.font28,
    fontFamily: fontType.NunitoBold,
    borderBottomWidth: 2.5,
    borderColor: colors.lightBlack,
    textAlign: "center",
    paddingHorizontal: (matrics.screenWidth * 2) / 100,
  },
  code: {
    fontSize: fontSize.font14,
    color: colors.lightBlack,
    fontFamily: fontType.NunitoRegular,
    marginVertical: (matrics.screenWidth * 4) / 100,
  },
  resendView: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: (matrics.screenWidth * 2) / 100,
  },
  resend: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.lightBlack,
    marginLeft: (matrics.screenWidth * 1) / 100,
  },
  resendIcon: {
    width: (matrics.screenWidth * 3.5) / 100,
    aspectRatio: 1 / 1,
  },
});
