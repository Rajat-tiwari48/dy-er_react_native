import React, { useEffect, useRef, useState } from "react";
import { Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { CustomImage } from "../../../Component";
import styles from "./styles";
import { Icons, colors, matrics } from "../../../Theme";
import Clipboard from "@react-native-clipboard/clipboard";
import { showMessage, validateMobile } from "../../../Utils";
import Numberverify from "./Numberverify";
import { updateLoaderStatus } from "../../../Redux/Actions/UserAction";
import { useDispatch } from "react-redux";
import { callApi } from "../../../Utils/ApiConfig";
import Colors from "../../../Theme/Colors";

const SavedContactNumberView = (props: any) => {
  const {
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

  const phoneRefs = {
    2: useRef(null),
    3: useRef(null),
    4: useRef(null),
  };


   const [shouldFocusSecondInput, setShouldFocusSecondInput] = useState(null);
  
    // Reference to the second TextInput
    const phoneNumber2Ref = useRef<TextInput>(null);

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    // showMessage("Number Copied to Clipboard");
  };

 useEffect(() => {
    if (shouldFocusSecondInput && phoneRefs[shouldFocusSecondInput]?.current) {
      phoneRefs[shouldFocusSecondInput].current.focus();
      setShouldFocusSecondInput(null); // Reset focus index
    }
  }, [shouldFocusSecondInput]);

  const handleAddPhoneNumber = () => {
    if (count < 4) {
      SetPhoneView(); // Increment count in parent
      setShouldFocusSecondInput(count + 1); // Set focus for new input
    }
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
              editable={editable}
              keyboardType="number-pad"
              onChangeText={(text) => {
                changeProfileData("phoneNumber", text), setPhoneNumber(text);
              }}
              value={phoneNumber}
            />
            {dialNumber === phoneNumber && (
              <Pressable onPress={() => onCopyText(phoneNumber)}>
                <CustomImage source={Icons.copyText} style={[styles.callIcon,]} tintColor={colors.pureBlack} />
              </Pressable>
            )}

          </TouchableOpacity>
          <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
            {defaultNumber === phoneNumber && (
              <CustomImage source={Icons.tick} style={[styles.callIcon, { marginRight: 5, width: (matrics.screenAverage * 2) / 100, }]} tintColor={colors.gray} />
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
        </View>

        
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
                ref={phoneRefs[2]}
                onChangeText={(text) => {
                  setPhoneNumber2(text);
                }}
                value={phoneNumber2}
              />
              {dialNumber === phoneNumber2 && (
                <Pressable onPress={() => onCopyText(phoneNumber2)}>
                  <CustomImage source={Icons.copyText} style={styles.callIcon} tintColor={colors.pureBlack} />
                </Pressable>
              )}
            </TouchableOpacity>
            {phoneNumber2.length > 0 && (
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
        {count >= 3 && (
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
                ref={phoneRefs[3]}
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
            {phoneNumber3.length > 0 && (
              <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
                {defaultNumber === phoneNumber3 && (
                  <CustomImage source={Icons.checkdefult} style={[styles.callIcon, { marginRight: 0 }]} tintColor={colors.gray} />
                )}
                <Text
                  style={[
                    styles.defult_text,
                    {
                      color: defaultNumber === phoneNumber3 ? colors.gray : colors.baseBlack,
                      fontWeight: defaultNumber === phoneNumber3 ? "500" : "800",
                    },
                  ]}
                  onPress={() => {
                    defaultNumber === phoneNumber3 ? null : setdefaultNumber(phoneNumber3);
                  }}
                >
                  {defaultNumber === phoneNumber3 ? "Default" : "Make Default"}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Fourth Phone Number */}
        {count >= 4 && (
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
                ref={phoneRefs[4]}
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
            {phoneNumber4.length > 0 && (
              <View style={[styles.count, { flexDirection: "row", justifyContent: "center" }]}>
                {defaultNumber === phoneNumber4 && (
                  <CustomImage source={Icons.checkdefult} style={[styles.callIcon, { marginRight: 0 }]} tintColor={colors.gray} />
                )}
                <Text
                  style={[
                    styles.defult_text,
                    {
                      color: defaultNumber === phoneNumber4 ? colors.gray : colors.baseBlack,
                      fontWeight: defaultNumber === phoneNumber4 ? "500" : "800",
                    },
                  ]}
                  onPress={() => {
                    defaultNumber === phoneNumber4 ? null : setdefaultNumber(phoneNumber4);
                  }}
                >
                  {defaultNumber === phoneNumber4 ? "Default" : "Make Default"}
                </Text>
              </View>
            )}
          </View>
        )}

        {editable && count < 4 && (
          <View style={styles.mobileNumberSubView}>
            <TouchableOpacity
              style={[
                styles.mobileView,
                {
                  backgroundColor: Colors.hex_e2e5e4,
                },
              ]}
              onPress={() => handleAddPhoneNumber()}
            >
              <CustomImage source={Icons.plus} style={styles.callIcon} tintColor={colors.pureBlack} />
              <TextInput style={styles.mobileText} editable={false} keyboardType="number-pad" value={"Add Phone Number"} />
            </TouchableOpacity>
          </View>
        )}
      </View>

    </View>
  );
};

export default SavedContactNumberView;
