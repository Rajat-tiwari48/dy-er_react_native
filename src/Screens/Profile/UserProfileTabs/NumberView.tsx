import React, { useState } from "react";
import { Alert, Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Button, CustomImage } from "../../../Component";
import styles from "./styles";
import { Icons, colors } from "../../../Theme";
import Clipboard from "@react-native-clipboard/clipboard";
import { showMessage, validateMobile } from "../../../Utils";
import Numberverify from "./Numberverify";
import { updateLoaderStatus } from "../../../Redux/Actions/UserAction";
import { useDispatch } from "react-redux";
import { callApi } from "../../../Utils/ApiConfig";
import Colors from "../../../Theme/Colors";

const NumberView = (props: any) => {
  const {
    comingFrom,
    phoneNumber,
    phoneNumber2,
    phoneNumber3,
    phoneNumber4,
    defaultNumber,
    dialNumber,
    setdialNumber,
    changeProfileData,
    setPhoneNumber,
    setPhoneNumber2,
    setPhoneNumber3,
    setPhoneNumber4,
    SetPhoneView,
    count,
    setdefaultNumber,
    editable,
  } = props;

  const [isVerifyModalVisible, setVerifyModalVisible] = useState(false);
  const [currentPhoneNumber, setCurrentPhoneNumber] = useState("");
  const [phoneNumber2Text, setPhoneNumber2Text] = useState(phoneNumber2 );
  const dispatch = useDispatch();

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
        if (response.status == "success") {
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
    // setPhoneNumber2(text);
  };

  return (
    <View style={styles.mobileNumberViewParent}>
      <View style={styles.mobileNumberView}>
        {/* First Phone Number */}
        <View style={styles.mobileNumberSubView}>
          <TouchableOpacity
            style={[
              styles.mobileView,
              {
                backgroundColor: dialNumber === phoneNumber ? Colors.hex_d7d9d8 : Colors.hex_e2e5e4,
              },
            ]}
            onPress={() => setdialNumber(phoneNumber)}
          >
            <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
            <TextInput
              style={styles.mobileText}
              editable={comingFrom !== "myContact" && editable}
              keyboardType="number-pad"
              onChangeText={(text) => {
                changeProfileData("phoneNumber", text), setPhoneNumber(text);
              }}
              value={phoneNumber}
            />
            {dialNumber === phoneNumber && (
              <Pressable onPress={() => onCopyText(phoneNumber)}>
                <CustomImage source={Icons.copyText} style={styles.callIcon} tintColor={colors.pureBlack} />
              </Pressable>
            )}
          </TouchableOpacity>
          {comingFrom !== "myContact" && (
            <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
              {defaultNumber === phoneNumber && (
                <CustomImage source={Icons.checkdefult} style={[styles.callIcon, { marginRight: 0 }]} tintColor={colors.gray} />
              )}
              <Text
                style={[
                  styles.defult_text,
                  {
                    color: defaultNumber === phoneNumber ? colors.gray : colors.baseBlack,
                    fontWeight: defaultNumber === phoneNumber ? "500" : "800",
                  },
                ]}
                onPress={() => {
                  defaultNumber === phoneNumber ? null : setdefaultNumber(phoneNumber);
                }}
              >
                {defaultNumber === phoneNumber ? "Default" : "Make Default"}
              </Text>
            </View>
          )}
        </View>

        {/* Second Phone Number */}
        {count >= 2 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: dialNumber === phoneNumber2 ? Colors.hex_d7d9d8 : Colors.hex_e2e5e4,
                },
              ]}
              onPress={() => setdialNumber(phoneNumber2)}
            >
              <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
              <TextInput
                style={styles.mobileText}
                editable={editable}
                keyboardType="number-pad"
                onChangeText={handlePhoneNumber2Change}
                value={phoneNumber2Text}
              />
              {dialNumber === phoneNumber2 && (
                <Pressable onPress={() => onCopyText(phoneNumber2)}>
                  <CustomImage source={Icons.copyText} style={styles.callIcon} tintColor={colors.pureBlack} />
                </Pressable>
              )}
            </TouchableOpacity>
            {comingFrom === "myContact" && editable && phoneNumber2Text.length > 0 && (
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
                  {phoneNumber2 === phoneNumber2Text?"":"Verify"}
                </Text>
              </View>
            )}
            {comingFrom !== "myContact" && phoneNumber2Text.length > 0 && (
              <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
                {defaultNumber === phoneNumber2 && (
                  <CustomImage source={Icons.checkdefult} style={[styles.callIcon, { marginRight: 0 }]} tintColor={colors.gray} />
                )}
                <Text
                  style={[
                    styles.defult_text,
                    {
                      color: defaultNumber === phoneNumber2 ? colors.gray : colors.baseBlack,
                      fontWeight: defaultNumber === phoneNumber2 ? "500" : "800",
                    },
                  ]}
                  onPress={() => {
                    defaultNumber === phoneNumber2 ? null : setdefaultNumber(phoneNumber2);
                  }}
                >
                  {defaultNumber === phoneNumber2 ? "Default" : "Make Default"}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Third Phone Number */}
        {comingFrom !== "myContact" && count >= 3 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: dialNumber === phoneNumber3 ? Colors.hex_d7d9d8 : Colors.hex_e2e5e4,
                },
              ]}
              onPress={() => setdialNumber(phoneNumber3)}
            >
              <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
              <TextInput
                style={styles.mobileText}
                editable={editable}
                keyboardType="number-pad"
                onChangeText={(text) => {
                  setPhoneNumber3(text);
                }}
                value={phoneNumber3}
              />
              {dialNumber === phoneNumber3 && (
                <Pressable onPress={() => onCopyText(phoneNumber3)}>
                  <CustomImage source={Icons.copyText} style={styles.callIcon} tintColor={colors.pureBlack} />
                </Pressable>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Fourth Phone Number */}
        {comingFrom !== "myContact" && count >= 4 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: dialNumber === phoneNumber4 ? Colors.hex_d7d9d8 : Colors.hex_e2e5e4,
                },
              ]}
              onPress={() => setdialNumber(phoneNumber4)}
            >
              <CustomImage source={Icons.callIcon} style={styles.callIcon} tintColor={colors.pureBlack} />
              <TextInput
                style={styles.mobileText}
                editable={editable}
                keyboardType="number-pad"
                onChangeText={(text) => {
                  setPhoneNumber4(text);
                }}
                value={phoneNumber4}
              />
              {dialNumber === phoneNumber4 && (
                <Pressable onPress={() => onCopyText(phoneNumber4)}>
                  <CustomImage source={Icons.copyText} style={styles.callIcon} tintColor={colors.pureBlack} />
                </Pressable>
              )}
            </TouchableOpacity>
          </View>
        )}

        {editable && ((comingFrom === "myContact" && count < 2) || (comingFrom !== "myContact" && count < 4)) && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: Colors.hex_e2e5e4,
                },
              ]}
              onPress={() => SetPhoneView()}
            >
              <CustomImage source={Icons.plus} style={styles.callIcon} tintColor={colors.pureBlack} />
              <TextInput style={styles.mobileText} editable={false} keyboardType="number-pad" value={"Add Phone Number"} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Numberverify visible={isVerifyModalVisible} onClose={() => setVerifyModalVisible(false)} phoneNumber={currentPhoneNumber} />
    </View>
  );
};

export default NumberView;
