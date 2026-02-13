import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import FocusAwareStatusBar from "../../../../Component/FocusAwareStatusBar";
import { BottomSheet } from "../../../../Component";
import { useDispatch, useSelector } from "react-redux";
import { bloodGroups, checkEmail, showMessage } from "../../../../Utils";
import { callApiFormdata } from "../../../../Utils/ApiConfig";
import { updateLoaderStatus, updateUserData } from "../../../../Redux/Actions/UserAction";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const SignupPart2 = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { userData, linkData } = useSelector((state: any) => state.user);

  const [email, setEmail] = useState("");
  const [upi, setUpi] = useState("");
  const [bloodGroup, setBloodGroup] = useState("Select");
  const [isOpen, setOpen] = useState(false);

  const emailRef = useRef<TextInput | null>(null);
  const upiRef = useRef<TextInput | null>(null);

  // handler for BottomSheet selection
  const onSelect = (item: any) => {
    setOpen(false);
    if (item && item.name) {
      setBloodGroup(item.name);
    }
  };

  // ---------------- VALIDATION ----------------
  const validate = () => {
    if (!email) return showMessage("Please enter your Email Id");
    if (!checkEmail(email)) return showMessage("Please enter a valid Email Id");
    if (bloodGroup === "Select") return showMessage("Please select your Blood Group");
    return true;
  };

  // ---------------- SAVE BUTTON ----------------
  const onNext = () => {
    console.log("userData", userData);
    console.log("save pressed");
    if (!validate()) return;

    dispatch(updateLoaderStatus(true));

    let numbers: any = [];
    numbers.push(userData.phoneNumber);

    let formData = new FormData();
    formData.append("firstName", userData.firstName.trim());
    formData.append("lastName", userData.lastName.trim());
    formData.append("country", userData.country);
    formData.append("phoneNumber", userData.phoneNumber);
    formData.append("designation", userData.designation.trim());
    formData.append("company", userData.company.trim());
    formData.append("currentCity", JSON.stringify(userData.currentCity));
    formData.append("homeCity", JSON.stringify(userData.homeCity));
    formData.append("alternateNumber", JSON.stringify(numbers));
    formData.append("emailId", email.trim());
    formData.append("upiId", upi.trim());
    formData.append("bloodGroup", bloodGroup);

    if (linkData !== null) {
      formData.append(
        "ref_code",
        linkData.isShowBussiness === "true"
          ? linkData?.metaData?.businessUser?.refCode
          : linkData?.metaData?.refCode
      );
    }

    if (userData.profile?.path) {
      const file = {
        uri: userData.profile.path,
        type: userData.profile.mime,
        name: userData.profile.path.split("/").pop(),
      };
      formData.append("profile", file as any);
    }

    callApiFormdata("createUser", "POST", formData)
      .then((res) => {
        dispatch(updateLoaderStatus(false));
        if (res.status === "success") {
          const payload = {
            ...res.data,
            designation: userData.designation,
            company: userData.company,
            alternateNumber: JSON.stringify(numbers),
            emailId: email.trim(),
            upiId: upi.trim(),
            bloodGroup,
            token: res.token,
          };

          dispatch(updateUserData(payload));
          AsyncStorage.setItem("userData", JSON.stringify(payload));

          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "CongratsScreen" }],
            })
          );
        }
      })
      .catch((err) => {
        dispatch(updateLoaderStatus(false));
        showMessage("Oops " + err);
        console.log("error", err);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <FocusAwareStatusBar backgroundColor={Colors.f5} barStyle="dark-content" />

      <Text style={styles.title}>
        Hi! {userData.firstName} {userData.lastName}
      </Text>
      <Text style={styles.subtitle}>Welcome to DylerApp</Text>

      {/* -------- MOBILE NUMBER READONLY ---------- */}
      <Text style={styles.label}>Mobile Number</Text>
      <View style={styles.inputReadonly}>
        <Text style={styles.readonly}>{userData.phoneNumber}</Text>
      </View>

      {/* -------- EMAIL ---------- */}
      <Text style={styles.label}>Email Id</Text>
      <TextInput
        placeholder="john.doe@example.com"
        placeholderTextColor={Colors.hex_9B9B9B}
        keyboardType="email-address"
        style={styles.input}
        onChangeText={setEmail}
        ref={emailRef}
      />

      {/* -------- UPI ---------- */}
      <Text style={styles.label}>UPI Id (optional)</Text>
      <TextInput
        placeholder="Enter your UPI Id"
        placeholderTextColor={Colors.hex_9B9B9B}
        style={styles.input}
        onChangeText={setUpi}
        ref={upiRef}
      />

      {/* -------- BLOOD GROUP ---------- */}
      <Text style={styles.label}>Select Blood Group (optional)</Text>

      <View style={styles.radioContainer}>
        <View style={styles.column}>
          {bloodGroups.slice(0, 3).map((item: any) => (
            <TouchableOpacity
              key={item.name}
              style={styles.radioRow}
              onPress={() => setBloodGroup(item.name)}
            >
              <View
                style={[
                  styles.circle,
                  bloodGroup === item.name && styles.circleFilled,
                ]}
              />
              <Text style={styles.radioText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.column}>
          {bloodGroups.slice(3, 6).map((item: any) => (
            <TouchableOpacity
              key={item.name}
              style={styles.radioRow}
              onPress={() => setBloodGroup(item.name)}
            >
              <View
                style={[
                  styles.circle,
                  bloodGroup === item.name && styles.circleFilled,
                ]}
              />
              <Text style={styles.radioText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* -------- BUTTONS ---------- */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={onNext}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* BOTTOM SHEET */}
      <BottomSheet
        isOpen={isOpen}
        data={bloodGroups}
        onSelect={onSelect}
        onClosed={() => setOpen(false)}
        showSearchBar={false}
      />
    </SafeAreaView>
  );
};

export default SignupPart2;

// ----------- STYLES (Screenshot Exact Match) -----------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.f5,
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    marginBottom: 4,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_3D3D3D,
    marginBottom: 10,
    fontWeight: "500",
  },

  label: {
    fontSize: fontSize.font14,
    color: Colors.hex_666666,
    marginBottom: 6,
    marginTop: 14,
    fontFamily: fontType.manrope_semibold,
  },

  input: {
    height: 48,
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: fontSize.font15,
    borderWidth: 1.3,
    borderColor: Colors.hex_d9d9d9,
    fontFamily: fontType.manrope_regular,
  },

  inputReadonly: {
    height: 48,
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    justifyContent: "center",
    borderWidth: 1.3,
    borderColor: Colors.hex_d9d9d9,
  },

  readonly: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_000,
  },

  radioContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  column: { width: "48%" },

  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  circle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.hex_666666,
    marginRight: 8,
  },

  circleFilled: { backgroundColor: Colors.hex_000, borderColor: Colors.hex_0000, borderWidth: 1 },

  radioText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_666666,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 35,
    justifyContent: "space-between",
  },

  cancelBtn: {
    width: "47%",
    borderWidth: 1.3,
    borderColor: Colors.hex_3D3E3B,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    backgroundColor: Colors.white,
  },

  saveBtn: {
    width: "47%",
    backgroundColor: Colors.hex_3D3E3B,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  cancelText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_3D3E3B,
  },

  saveText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.white,
  },
});
