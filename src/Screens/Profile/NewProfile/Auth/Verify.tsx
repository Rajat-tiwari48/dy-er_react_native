import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { callApi } from "../../../../Utils/ApiConfig";
import { showMessage } from "../../../../Utils";
import {
  updateLoaderStatus,
  updateOtpValue,
  updateSwitchProfile,
  updateUserData,
} from "../../../../Redux/Actions/UserAction";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";
import Timer from "../../../../Component/Timer";
import { Icons } from "../../../../Theme";
import Image from "../../../../Component/Image";
import FocusAwareStatusBar from "../../../../Component/FocusAwareStatusBar";
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const Verify = ({ navigation }: any) => {

  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const otpValue = useSelector((state: any) => state.user.otpValue);
  const linkData = useSelector((state: any) => state.user.linkData);

  const [isTimerRunning, setTimerRunning] = useState(true);

  const refs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];

  useEffect(() => {
    return () => {
      dispatch(updateOtpValue({ value: "", index: 4 }));
    };
  }, []);

  // ---------- Validate OTP ----------
  const validateOtp = () => {
    let finalOtp = otpValue.join("");
    if (finalOtp.length < 4) {
      showMessage("Please Enter 4 Digit OTP.");
      return false;
    }
    return true;
  };

  // ---------- Submit ----------
  const handleSubmit = () => {
    if (!validateOtp()) return;

    dispatch(updateLoaderStatus(true));

    let finalOtp = otpValue.join("");
    let body = { phoneNumber: userData.phoneNumber, otp: finalOtp };

    callApi("verifyUser", "POST", body)
      .then((res: any) => {
        console.log("verifyUser response", res);
        dispatch(updateLoaderStatus(false));

        if (res.status === "success") {
          if (res.isUserExist) {
            AsyncStorage.setItem("profile", "user");
            AsyncStorage.setItem("userData", JSON.stringify(res.userData));
            dispatch(updateUserData(res.userData));
            dispatch(updateSwitchProfile("user"));

            if (linkData && res.userData?.id !== linkData.metaData?.id) {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    { name: "BottomTabNavigator", params: { isLoggedIn: true } },
                    linkData.isShowBussiness === "true"
                      ? {
                          name: "BusinessProfile",
                          params: {
                            data: linkData.metaData.businessUser,
                            comingFrom: "scanner",
                            isLoggedIn: true,
                          },
                        }
                      : {
                          name: "CompleteProfile",
                          params: {
                            data: { ...linkData.metaData, userId: linkData.metaData.id },
                            comingFrom: "scanner",
                            isLoggedIn: true,
                          },
                        },
                  ],
                })
              );
            } else {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: "BottomTabNavigator", params: { isLoggedIn: true } }],
                })
              );
            }
          } else {
            navigation.navigate("SignupPart1");
          }
        } else {
          showMessage(res.message);
        }
      })
      .catch((err) => {
        dispatch(updateLoaderStatus(false));
        showMessage("Oops " + err);
        console.log("error", err);
      });
  };

  // ---------- Resend OTP ----------
  const resendOtp = () => {
    if (isTimerRunning) return;

    let body = { phoneNumber: userData.phoneNumber };

    callApi("resendOtp", "POST", body)
      .then((res) => {
        console.log("resendOtp response", res);
        if (res.status === "success") {
          dispatch(updateOtpValue({ value: "", index: 4 }));
          setTimerRunning(true);
          showMessage("New OTP Sent Successfully.");
        } else showMessage(res.message);
      })
      .catch((err) => showMessage("Oops " + err));
  };

  return (
    <SafeAreaView style={styles.container}>
      <FocusAwareStatusBar backgroundColor={Colors.f5} barStyle="dark-content" />
      <View style={styles.box}>

        <Text style={styles.welcome}>Welcome!</Text>
        <Text style={styles.name}>{userData.firstName} {userData.lastName}</Text>

        <Text style={styles.label}>OTP</Text>

        <View style={styles.row}>
          <Image source={Icons.info} style={{ width: 14, height: 14 }} />
          <Text style={styles.info}>Enter 4 digit code sent to {userData.phoneNumber}</Text>
        </View>

        <View style={styles.otpRow}>
          {[0,1,2,3].map((i)=>(
            <TextInput
              key={i}
              ref={refs[i]}
              maxLength={1}
              keyboardType="numeric"
              style={styles.otpBox}
              value={otpValue[i] || ""}
              onChangeText={(value) => {
                dispatch(updateOtpValue({ value, index: i }));
                if(value && i < 3) refs[i+1].current?.focus();
              }}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace" && i > 0 && !otpValue[i]) {
                  refs[i - 1].current?.focus();
                }
              }}
            />
          ))}
        </View>

        <Text style={styles.sms}>SMS charges may apply</Text>

        {isTimerRunning ? (
          <Timer duration={30} onTimeEnd={() => setTimerRunning(false)} />
        ) : (
          <Pressable onPress={resendOtp}>
            <Text style={styles.resend}>Resend OTP</Text>
          </Pressable>
        )}

        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          By signing in, I agree to the <Text style={styles.link}>Terms & Conditions</Text> and{" "}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>

      </View>
    </SafeAreaView>
  );
};

export default Verify;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.f5,
  },

  box: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  welcome: {
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_3D3D3D,
    marginBottom: 3,
    fontWeight: "500",
  },

  name: {
    fontSize: fontSize.font20,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    marginBottom: 28,
    fontWeight: "700",
  },

  label: {
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_3D3D3D,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 16,
  },

  info: {
    fontSize: fontSize.font12,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_727272,
    marginLeft: 6,
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    marginTop: 10,
  },

  otpBox: {
    width: 78.5,
    height: 44,
    backgroundColor: Colors.white,
    textAlign: "center",
    fontSize: fontSize.font22,
    borderRadius: 14,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    borderColor: Colors.hex_e0e0e0,
    borderWidth: 1,
  },

  sms: {
    textAlign: "right",
    fontSize: fontSize.font12,
    color: Colors.hex_727272,
    marginBottom: 15,
    fontFamily: fontType.manrope_regular,
  },

  resend: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_000,
    textAlign: "center",
    marginBottom: 20,
  },

  btn: {
    backgroundColor: Colors.hex_2E2D2B,
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: "center",
    marginBottom: 20,
  },

  btnText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_semibold,
  },

  footer: {
    textAlign: "center",
    fontSize: fontSize.font12,
    color: Colors.hex_727272,
    lineHeight: 18,
    fontFamily: fontType.manrope_regular,
    width: "95%",
    alignSelf: "center",
  },

  link: {
    color: Colors.hex_666666,
    fontFamily: fontType.manrope_semibold,
    textDecorationLine: "underline",
    fontWeight: "600",
  },
});
