import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { CommonActions } from "@react-navigation/native";
import FocusAwareStatusBar from "../../../../Component/FocusAwareStatusBar";
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const CongratsScreen = ({ navigation }: any) => {
  const userData = useSelector((state: any) => state.user.userData);
  const linkData = useSelector((state: any) => state.user.linkData);

  const onNext = () => {
    if (linkData !== null && userData?.id !== linkData?.metaData?.id) {
      if (linkData.isShowBussiness === "true") {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              { name: "BottomTabNavigator", params: { isLoggedIn: true } },
              {
                name: "BusinessProfile",
                params: {
                  data: { ...linkData.metaData.businessUser },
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
            routes: [
              { name: "BottomTabNavigator", params: { isLoggedIn: true } },
              {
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
      }
    } else {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "BottomTabNavigator", params: { isLoggedIn: true } }],
        })
      );
    }
  };

  return (
    <SafeAreaView style={styles.overlay}>
      <FocusAwareStatusBar backgroundColor={Colors.hex_0000007A} barStyle="light-content" />
      <View style={styles.card}>

        <Text style={styles.title}>Congratulations..!</Text>

        <Text style={styles.subTitle}>Enjoy Ad-free services</Text>

        <Text style={styles.text}>
          Make calls, send call notes & location, schedule messages, set reminders,
          view each others status and timelines in an effective and interactive way.
        </Text>

        <Text style={styles.text}>
          You are now eligible to access important contacts around you when you
          are in need,….No matter whether they are in your contact list or not.
        </Text>

        <Text style={styles.text}>
          Enjoy collaboration once again with golden friends through “Magic Search”.
        </Text>

        <Text style={styles.text}>
          Let’s enter a new journey of impressive experience.
        </Text>

        <TouchableOpacity style={styles.button} onPress={onNext}>
          <Text style={styles.buttonText}>Let’s go...!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CongratsScreen;


const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.hex_0000007A,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    width: "100%",
    paddingVertical: 25,
    paddingHorizontal: 18,
  },

  title: {
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    marginBottom: 12,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_3D3D3D,
    marginBottom: 16,
    fontWeight: "500",
  },

  text: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_666666,
    marginBottom: 12,
    lineHeight: 19,
    fontWeight: "400",
  },

  button: {
    marginTop: 10,
    backgroundColor: Colors.hex_2E2D2B,
    borderRadius: 16,
    paddingVertical: 14,
    alignSelf: "center",
    width: "100%",
  },

  buttonText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.white,
    textAlign: "center",
  },
});
