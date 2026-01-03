import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from "react-native";
import { BottomSheet } from "../../../../Component";
import { Icons } from "../../../../Theme";
import { countryCodes, showMessage, validateMobile } from "../../../../Utils";
import { callApi } from "../../../../Utils/ApiConfig";
import { useDispatch } from "react-redux";
import { updateLoaderStatus, updateUserData } from "../../../../Redux/Actions/UserAction";
import Image from "../../../../Component/Image";

interface country {
  name: string;
  dial_code: string;
  code: string;
}

const Login = ({ navigation }: any) => {

  const dispatch = useDispatch();

  const [isOpen, setOpen] = useState(false);
  const [country, setCountry] = useState<country>({
    name: "India",
    dial_code: "+91",
    code: "IN",
  });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");

  const lastNameRef: any = useRef(null);
  const mobileRef: any = useRef(null);

  const validateInput = () => {
    if (!firstName.trim()) return showMessage("Please Enter First Name");
    if (!lastName.trim()) return showMessage("Please Enter Last Name");
    if (!mobile) return showMessage("Please Enter Mobile Number");

    if (!validateMobile(mobile)) {
      showMessage("Please Enter Valid Mobile Number");
      return false;
    }

    return true;
  };

  const onNext = () => {
    if (!validateInput()) return;

    dispatch(updateLoaderStatus(true));

    const body = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      country: country.name,
      dial_code: country.dial_code,
      phoneNumber: country.dial_code + mobile,
    };

    callApi("sendSms", "POST", body)
      .then((res) => {
        dispatch(updateLoaderStatus(false));

        if (res.status === "success") {
          dispatch(updateUserData(body));
          navigation.navigate("Verify");
        } else {
          showMessage("Oops, " + res.message);
        }
      })
      .catch((err) => {
        dispatch(updateLoaderStatus(false));
        showMessage("Oops, " + err);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Section */}
      <Text style={styles.headerText}>Welcome!</Text>
      <Text style={styles.subHeader}>Let’s Get You Started</Text>

      {/* FIRST NAME */}
      <Text style={styles.label}>First Name</Text>
      <TextInput
        placeholder="Enter your first name"
        placeholderTextColor="#A1A1A1"
        style={styles.input}
        returnKeyType="next"
        onSubmitEditing={() => lastNameRef.current.focus()}
        onChangeText={setFirstName}
      />

      {/* LAST NAME */}
      <Text style={styles.label}>Last Name</Text>
      <TextInput
        ref={lastNameRef}
        placeholder="Enter your last name"
        placeholderTextColor="#A1A1A1"
        style={styles.input}
        returnKeyType="next"
        onSubmitEditing={() => mobileRef.current.focus()}
        onChangeText={setLastName}
      />

      {/* COUNTRY PICKER */}
      <Text style={styles.label}>Select Country</Text>
      <TouchableOpacity style={styles.dropdown} onPress={() => setOpen(true)}>
        <Text style={styles.dropdownText}>{country.name}</Text>
        <Image source={Icons.downarrow} style={styles.iconDown} />
      </TouchableOpacity>

      {/* MOBILE NUMBER */}
      <Text style={styles.label}>Mobile Number</Text>

      <View style={styles.inlineInfo}>
        <Image source={Icons.info} style={{ width: 14, height: 14 }} />
        <Text style={styles.infoText}>An OTP will sent to your entered mobile number</Text>
      </View>

      <View style={styles.phoneField}>
        <Text style={styles.code}>{country.dial_code}</Text>
        <TextInput
          ref={mobileRef}
          placeholder="##########"
          placeholderTextColor="#A1A1A1"
          style={styles.mobileInput}
          keyboardType="numeric"
          maxLength={10}
          onChangeText={setMobile}
        />
      </View>

      <Text style={styles.smsNote}>SMS charges may apply</Text>

      {/* BUTTON */}
      <TouchableOpacity style={styles.btn} onPress={onNext}>
        <Text style={styles.btnText}>Sign In</Text>
      </TouchableOpacity>

      {/* FOOTER */}
      <Text style={styles.footer}>
        By signing in, I agree to the{" "}
        <Text style={styles.link} onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/term-conditions")}>
          Terms & Conditions
        </Text>{" "}
        and{" "}
        <Text style={styles.link} onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/privacy-policy")}>
          Privacy Policy
        </Text>
      </Text>

      {/* COUNTRY SELECTOR */}
      <BottomSheet
        isOpen={isOpen}
        data={countryCodes}
        onSelect={(item: country) => {
          setOpen(false);
          setCountry(item);
        }}
        onClosed={() => setOpen(false)}
      />
    </SafeAreaView>
  );
};

export default Login;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 28,
    justifyContent: "center",
  },

  headerText: {
    fontSize: 14,
    fontFamily: "Manrope-Medium",
    color: "#3D3D3D",
    marginBottom: 1,
    fontWeight: "500",
  },

  subHeader: {
    fontSize: 16,
    fontFamily: "Manrope-Bold",
    color: "#3D3D3D",
    marginBottom: 20,
    fontWeight: "700",
  },

  label: {
    fontSize: 14,
    fontFamily: "Manrope-SemiBold",
    color: "#6C6C6C",
    marginBottom: 2,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    marginBottom: 10,
    color: "#3D3D3D",
    borderColor: "#E0E0E0",
    borderWidth: 1,
  },

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderColor: "#E0E0E0",
    borderWidth: 1,
  },

  dropdownText: {
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    color: "#3D3D3D",
  },

  iconDown: {
    width: 16,
    height: 16,
  },

  inlineInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  infoText: {
    marginLeft: 6,
    fontSize: 10.5,
    color: "#777",
    fontFamily: "Manrope-Regular",
  },

  phoneField: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 2,
    alignItems: "center",
    marginBottom: 4,
    borderColor: "#E0E0E0",
    borderWidth: 1,
  },

  code: {
    fontSize: 14,
    fontFamily: "Manrope-SemiBold",
    marginRight: 10,
    color: "#3D3D3D",
  },

  mobileInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    color: "#3D3D3D",
  },

  smsNote: {
    alignSelf: "flex-end",
    fontSize: 11,
    fontFamily: "Manrope-Regular",
    color: "#777",
    marginBottom: 20,
  },

  btn: {
    backgroundColor: "#2E2B2D",
    paddingVertical: 15,
    borderRadius: 26,
    alignItems: "center",
  },

  btnText: {
    color: "#FFF",
    fontSize: 17,
    fontFamily: "Manrope-SemiBold",
  },

  footer: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 11,
    fontFamily: "Manrope-Regular",
    color: "#6A6A6A",
  },

  link: {
    color: "#000",
    fontFamily: "Manrope-SemiBold",
    textDecorationLine: "underline",
  },
});
