import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import FocusAwareStatusBar from "../../../../Component/FocusAwareStatusBar";
import { Icons, Images } from "../../../../Theme";
import { GooglePlaces } from "../../../../Component";
import ImageCropPicker from "react-native-image-crop-picker";
import { useDispatch, useSelector } from "react-redux";
import { updateUserData } from "../../../../Redux/Actions/UserAction";
import { showMessage } from "../../../../Utils";
import Image from "../../../../Component/Image";
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const SignupPart1 = ({ navigation }: any) => {

  const dispatch = useDispatch();
  const { userData } = useSelector((state: any) => state.user);

  const [profile, setProfile] = useState({ mime: "", path: "" });
  const [isOpen, setOpen] = useState(false);
  const [designation, setDesignation] = useState("");
  const [company, setCompany] = useState("");
  const [cityType, setCityType] = useState("current");
  const [checkPro, setCheckPro] = useState(false);

  const [currentCity, setCurrentCity] = useState({
    cityName: "",
    latitude: "",
    longitude: "",
  });

  const [homeCity, setHomeCity] = useState({
    cityName: "",
    latitude: "",
    longitude: "",
  });

  const companyRef = useRef<any>(null);

  // ---------------- IMAGE PICKER -----------------
  const openGallery = () => {
    ImageCropPicker.openPicker({
      mediaType: "photo",
      cropping: true,
    })
      .then((img) => {
        setProfile(img);
        setCheckPro(false);
      })
      .catch(() => {});
  };

  // ---------------- CITY SELECT -----------------
  const onSelectCity = (val: any) => {
    setOpen(false);

    const obj = {
      cityName: val.formatted_address,
      latitude: val.geometry.location.lat,
      longitude: val.geometry.location.lng,
    };

    cityType === "current" ? setCurrentCity(obj) : setHomeCity(obj);
  };

  // ---------------- VALIDATION -----------------
  const validate = () => {
    if (!profile.mime) {
      showMessage("Please upload profile picture");
      setCheckPro(true);
      return false;
    }
    if (!designation) return showMessage("Enter designation");
    if (!company) return showMessage("Enter company name");
    if (!currentCity.cityName) return showMessage("Select current city");
    if (!homeCity.cityName) return showMessage("Select hometown");
    return true;
  };

  // ---------------- NEXT -----------------
  const next = () => {
    if (!validate()) return;

    const payload = {
      ...userData,
      profile,
      designation,
      company,
      currentCity,
      homeCity,
    };

    dispatch(updateUserData(payload));
    navigation.navigate("SignupPart2");
  };

  return (
    <SafeAreaView style={styles.container}>
      <FocusAwareStatusBar backgroundColor={Colors.f5} barStyle="dark-content" />

      <Text style={styles.title}>Hi! {userData.firstName} {userData.lastName}</Text>
      <Text style={styles.subtitle}>Welcome to DylerApp</Text>

      {/* Profile Image Square */}
      <Pressable
        style={[styles.profileBox, { borderColor: checkPro ? "red" : Colors.hex_000 }]}
        onPress={openGallery}
      >
        <Image
          source={profile.mime ? { uri: profile.path } : Images.dummy1}
          style={styles.profileImage}
          type={profile.mime ? "" : "1"}
        />
      </Pressable>

      {/* Inputs */}
      <View style={styles.fieldBox}>
        <Text style={styles.label}>Designation</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your post"
          placeholderTextColor={Colors.hex_999}
          onChangeText={setDesignation}
        />
      </View>

      <View style={styles.fieldBox}>
        <Text style={styles.label}>Company/Organization</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your organization name"
          placeholderTextColor={Colors.hex_999}
          onChangeText={setCompany}
          ref={companyRef}
        />
      </View>

      <View style={styles.fieldBox}>
        <Text style={styles.label}>Current City</Text>
        <Pressable
          style={styles.input}
          onPress={() => {
            setCityType("current");
            setOpen(true);
          }}
        >
          <Text style={[styles.inputText, { color: currentCity.cityName ? Colors.hex_000 : Colors.hex_999 }]}>
            {currentCity.cityName || "Where do you currently live?"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.fieldBox}>
        <Text style={styles.label}>Home Town</Text>
        <Pressable
          style={styles.input}
          onPress={() => {
            setCityType("home");
            setOpen(true);
          }}
        >
          <Text style={[styles.inputText, { color: homeCity.cityName ? Colors.hex_000 : Colors.hex_999 }]}>
            {homeCity.cityName || "What's your home town?"}
          </Text>
        </Pressable>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>

        <TouchableOpacity style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextBtn} onPress={next}>
          <Text style={styles.nextText}>Next  →</Text>
        </TouchableOpacity>

      </View>

      <GooglePlaces
        isOpen={isOpen}
        onClosed={() => setOpen(false)}
        onPress={onSelectCity}
      />

    </SafeAreaView>
  );
};

export default SignupPart1;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.f5,
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: fontSize.font20,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_3D3D3D,
    marginBottom: 4,
    fontWeight: "700",
    
  },

  subtitle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_regular,
    color: Colors.hex_3D3D3D,
    marginBottom: 20,
    fontWeight: "500",
  },

  profileBox: {
    width: 90,
    height: 90,
    borderRadius: 10,
    borderWidth: 1.4,
    alignSelf: "flex-start",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.hex_fff,
    marginBottom: 20,
  },

  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },

  fieldBox: { marginBottom: 8 },

  label: {
    fontSize: fontSize.font14,
    marginBottom: 4,
    color: Colors.hex_666666,
    fontFamily: fontType.manrope_semibold,
  },

  input: {
    backgroundColor: Colors.white,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 16,
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_regular,
  },

  inputText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_regular,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.hex_000,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: Colors.hex_fff,
    alignItems: "center",
    marginRight: 10,
  },

  cancelText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_medium,
    color: Colors.hex_000,
  },

  nextBtn: {
    flex: 1.2,
    backgroundColor: Colors.hex_2E2D2B,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },

  nextText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
  },
});
