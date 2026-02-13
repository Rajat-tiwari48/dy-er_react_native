import React, { useEffect, useState, useRef } from "react";
import { Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { BottomSheet, CustomImage, InputField } from "../../../Component";
import styles from "./styles";
import { Icons, colors, matrics } from "../../../Theme";
import Clipboard from "@react-native-clipboard/clipboard";
import { countryCodes, showMessage, validateMobile } from "../../../Utils";
import Numberverify from "./Numberverify";
import { updateLoaderStatus } from "../../../Redux/Actions/UserAction";
import { useDispatch } from "react-redux";
import { callApi } from "../../../Utils/ApiConfig";
import Colors from "../../../Theme/Colors";

interface country {
  "name": string,
  "dial_code": string,
  "code": string,
}


const MyContactNumberView = (props: any) => {
  const {
    phoneNumber,
    phoneNumber2,
    dialNumber,
    setdialNumber,
    changeProfileData,
    setPhoneNumber,
    setPhoneNumber2,
    setVerifyNum,
    SetPhoneView,
    count,
    editable,
  } = props;

  const [isVerifyModalVisible, setVerifyModalVisible] = useState(false);
  const [currentPhoneNumber, setCurrentPhoneNumber] = useState("");
  const [country, setCountry] = useState<country>({ "name": "India", "dial_code": "+91", "code": "IN" })
  const [isOpen, setOpen] = useState<boolean>(false);
  const [phoneNumber2Text, setPhoneNumber2Text] = useState(phoneNumber2);
  const [shouldFocusSecondInput, setShouldFocusSecondInput] = useState(false);
  const dispatch = useDispatch();

  // Reference to the second TextInput
  const phoneNumber2Ref = useRef<TextInput>(null);

  useEffect(() => {
    setPhoneNumber2Text(phoneNumber2);
    setVerifyNum(phoneNumber2);
  }, [phoneNumber2]);

  useEffect(() => {
    if (shouldFocusSecondInput && phoneNumber2Ref.current) {
      phoneNumber2Ref.current.focus();
      setShouldFocusSecondInput(false); // Reset the state after focusing
    }
  }, [shouldFocusSecondInput]);

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    showMessage("Number Copied to Clipboard");
  };

  const onNext = (number: any) => {
    dispatch(updateLoaderStatus(true));
    let body = { "phoneNumber": number };
    callApi("sendOtpAlternateNumber", "POST", body)
      .then((response) => {
        dispatch(updateLoaderStatus(false));
        if (response.status === "success") {
          setCurrentPhoneNumber(number);
          setVerifyModalVisible(true);
        } else {
          showMessage("Oops, " + response.message);
        }
      })
      .catch((error) => {
        showMessage("Oops, " + error);
        dispatch(updateLoaderStatus(false));
      });
  };

  const handleVerifyPress = (number: string) => {
    if (!validateMobile(number)) {
      showMessage("Please Enter Valid Mobile Number");
    } else {
      onNext(number);
    }
  };

  const handlePhoneNumber2Change = (text: string) => {
    setPhoneNumber2Text(text);
    setVerifyNum(text);
    if (text.length === 0) {
      setPhoneNumber2('');
    }
  };

  const checkVerify = (check: boolean) => {
    if (check) {
      setPhoneNumber2(phoneNumber2Text);
    }
    setVerifyModalVisible(false);
  };

  const handleAddPhoneNumber = () => {
    SetPhoneView();
    setShouldFocusSecondInput(true); // Set state to focus on second input
  };

  const onSelect = (item: country) => {
    setOpen(false)
    setCountry(item)
  }


  return (
    <View style={styles.mobileNumberViewParent}>
      <View style={styles.mobileNumberView}>
        {/* First Phone Number */}
        <View style={styles.mobileNumberSubView}>
          <TouchableOpacity
            style={styles.mobileView}
            onPress={() => setdialNumber(phoneNumber)}
          >
            <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
            <TextInput
              style={styles.mobileText}
              editable={false}
              keyboardType="number-pad"
              onChangeText={(text) => {
                changeProfileData("phoneNumber", text), setPhoneNumber(text);
              }}
              value={phoneNumber}
            />
          </TouchableOpacity>
        </View>

        {/* Second Phone Number */}
        {count >= 2 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={styles.mobileView}
              onPress={() => setdialNumber(phoneNumber2)}
            >
              <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
              <Text style={[ styles.mobileText,{flex:0}]} onPress={()=> {editable?setOpen(true):undefined}}>{country.dial_code}</Text>
              <TextInput
                style={styles.mobileText}
                editable={editable}
                keyboardType="number-pad"
                onChangeText={handlePhoneNumber2Change}
                value={phoneNumber2Text}
                ref={phoneNumber2Ref} // Attach the ref to the second TextInput
              />
            </TouchableOpacity>
            {editable && phoneNumber2Text.length > 0 && (
              <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
                <Text
                  style={[
                    styles.defult_text,
                    {
                      color: colors.baseBlack,
                      fontWeight: "800",
                    },
                  ]}
                  onPress={() => handleVerifyPress(phoneNumber2Text)}
                >
                  {phoneNumber2 === phoneNumber2Text ? "" : "Verify"}
                </Text>
              </View>
            )}
          </View>
        )}

        {editable && count < 2 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: Colors.hex_e2e5e4,
                },
              ]}
              onPress={handleAddPhoneNumber} // Call the function to add and focus on the second number
            >
              <CustomImage source={Icons.plus} style={styles.callIcon} tintColor={colors.pureBlack} />
            

              <TextInput style={styles.mobileText} editable={false} keyboardType="number-pad" value={"Add Phone Number"} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Numberverify
        visible={isVerifyModalVisible}
        onClose={(check: any) => checkVerify(check)}
        phoneNumber={currentPhoneNumber}
      />
      <BottomSheet
        isOpen={isOpen}
        data={countryCodes}
        onSelect={onSelect}
        onClosed={() => setOpen(false)} />
    </View>
  );
};

export default MyContactNumberView;
