import React, { useEffect, useRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  BackHandler,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { updateOtpValue } from "../Redux/Actions/UserAction";
import { colors, fontSize, fontType, matrics } from "../Theme";

const OtpInput = (props: any) => {
  const dispatch = useDispatch();
  const { otpValue } = useSelector((state: any) => state.user);

  const otp0Ref = useRef<TextInput>(null);
  const otp1Ref = useRef<TextInput>(null);
  const otp2Ref = useRef<TextInput>(null);
  const otp3Ref = useRef<TextInput>(null);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );

    return () => backHandler.remove();
  }, []);

  const handleBackPress = () => {
    if (otp0Ref.current?.isFocused()) {
      otp0Ref.current.blur();
      return true; // Prevent default back behavior
    }
    if (otp1Ref.current?.isFocused()) {
      otp1Ref.current.blur();
      return true; // Prevent default back behavior
    }
    if (otp2Ref.current?.isFocused()) {
      otp2Ref.current.blur();
      return true; // Prevent default back behavior
    }
    if (otp3Ref.current?.isFocused()) {
      otp3Ref.current.blur();
      return true; // Prevent default back behavior
    }

    return false; // Allow default back behavior if no input is focused
  };

  const onKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    const { key } = event.nativeEvent;
    const text = key !== "Backspace" && key.length > 1 ? "" : key;
    handleOtpChange(text, index);
  };

  const handleOtpChange = (text: string, index: number) => {
    if (text.length > 0 && text !== "Backspace") {
      dispatch(updateOtpValue({ value: text, index }));
      if (index < 3) {
        getOtpInputRef(index + 1)?.focus();
      } else {
        getOtpInputRef(index)?.blur();
      }
    } else if (text === "Backspace") {
      dispatch(updateOtpValue({ value: "", index }));
      if (index > 0) {
        getOtpInputRef(index - 1)?.focus();
      }
    }
  };

  const getOtpInputRef = (index: number) => {
    switch (index) {
      case 0:
        return otp0Ref.current;
      case 1:
        return otp1Ref.current;
      case 2:
        return otp2Ref.current;
      case 3:
        return otp3Ref.current;
      default:
        return null;
    }
  };

  return (
    <View style={styles.OTPContainer}>
      <TextInput
        ref={otp0Ref}
        style={styles.otpInput}
        keyboardType="numeric"
        maxLength={1}
        onKeyPress={(event) => onKeyPress(event, 0)}
        value={otpValue[0]}
      />
      <TextInput
        ref={otp1Ref}
        style={styles.otpInput}
        keyboardType="numeric"
        maxLength={1}
        onKeyPress={(event) => onKeyPress(event, 1)}
        value={otpValue[1]}
      />
      <TextInput
        ref={otp2Ref}
        style={styles.otpInput}
        keyboardType="numeric"
        maxLength={1}
        onKeyPress={(event) => onKeyPress(event, 2)}
        value={otpValue[2]}
      />
      <TextInput
        ref={otp3Ref}
        style={styles.otpInput}
        keyboardType="numeric"
        maxLength={1}
        returnKeyType="done"
        onKeyPress={(event) => onKeyPress(event, 3)}
        value={otpValue[3]}
      />
    </View>
  );
};

export default OtpInput;

const styles = StyleSheet.create({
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
});
