import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch, Share, Platform, Linking, NativeModules } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { CommonActions, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import HeaderBack from "./components/HeaderBack";
import SettingsItem from "./SettingComponent/SettingsItem";
import SettingsToggleItem from "./SettingComponent/SettingsToggleItem";

// Icons
import SyncIcon from "../../../Assets/icn/SyncIcon.svg";
import RenameIcon from "../../../Assets/icn/RenameIcon.svg";
import DropletIcon from "../../../Assets/icn/BloodIcon.svg";
import ClearCallIcon from "../../../Assets/icn/ClearCallIcon.svg";
import FeedbackIcon from "../../../Assets/icn/FeedbackIcon.svg";
import ShareIcon from "../../../Assets/icn/ShareFeedbackIcon.svg";
import DeleteIcon from "../../../Assets/icn/DeleteIcon.svg";
import TermsIcon from "../../../Assets/icn/Terms&CondIcon.svg";
import PrivacyIcon from "../../../Assets/icn/PrivacyIcon.svg";
import LogoutIcon from "../../../Assets/icn/LogOutIcon.svg";
import { callApi } from "../../../Utils/ApiConfig";
import FeedbackPopup from "../../Settings/FeedbackPopup";
import DeleteprofilePopup from "../../Settings/DeleteprofilePopup";
import CallHistoryClearAlert from "../../../Component/PopUp/CallHistoryClearAlert";
import LogoutPop from "../../../Component/PopUp/LogoutPop";


const SettingsScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  // Redux States
  const userData = useSelector((state: any) => state?.user?.userData);

  // Local States
  const [defaultDialer, setDefaultDialer] = useState(false);
  const [feedBack, setFeedBack] = useState(false);
  const [deletePopup, setDeletePopup] = useState(false);
  const [clearHistoryPopup, setClearHistoryPopup] = useState(false);
  const [logoutPopup, setLogoutPopup] = useState(false);

  useEffect(() => {
    checkDialer();
  }, []);

  const checkDialer = async () => {
    try {
      const result = await NativeModules.DemoClass.checkDialerB();
      setDefaultDialer(result);
    } catch (error) {
      console.log("Dialer check failed", error);
    }
  };

  const syncContacts = () => {
    dispatch({ type: "GET_CONTACTS", data: { type: "RESET" } });
  };

  const shareApp = async () => {
    await Share.share({
      title: "Checkout Dylr App",
      message: "Download Dylr: https://play.google.com/store/apps/details?id=com.telephone",
    });
  };

  const logout = () => {
    AsyncStorage.clear();
    navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: "Login" }] }));
  };

  const deleteProfile = (type: any) => {
    if (!type) {
      setDeletePopup(false);
      return;
    }
    callApi("deleteuser", "POST", { type })
      .then((res) => {
        if (res.status === "success") {
          AsyncStorage.clear();
          navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: "Splash" }] }));
        }
      })
      .catch(console.log);
  };

  return (
    <View style={styles.container}>
      <HeaderBack title="Settings" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- Default Calling App Toggle --- */}
        <SettingsToggleItem
          title="Default Calling App"
          subtitle="Click to set default calling app"
          value={defaultDialer}
          onValueChange={checkDialer}
        />

        {/* -------- In App Settings ------- */}
        <Text style={styles.sectionTitle}>In App Settings</Text>
        <View style={styles.section}>
          <SettingsItem title="Sync Contacts" icon={<SyncIcon />} onPress={syncContacts} />
          <SettingsItem title="Rename Groups" icon={<RenameIcon />} onPress={() => navigation.navigate('RenameGroups')} />
          <SettingsItem
            title="Blood Group Visibility"
            icon={<DropletIcon />}
            onPress={() => navigation.navigate("BloodGroupVisibility")}
          />
          <SettingsItem
            title="Clear Call History"
            icon={<ClearCallIcon />}
            onPress={() => setClearHistoryPopup(true)}
          />
        </View>

        {/* -------- Other Settings ------- */}
        <Text style={styles.sectionTitle}>Other Settings</Text>
        <View style={styles.section}>
          <SettingsItem title="Write Feedback" icon={<FeedbackIcon />} onPress={() => setFeedBack(true)} />
          <SettingsItem title="Share Dylr" icon={<ShareIcon />} onPress={shareApp} />
          <SettingsItem title="Delete Profile" icon={<DeleteIcon />} onPress={() => navigation.navigate('SelectAccountToDelete')} />
          <SettingsItem
            title="Terms & Conditions"
            icon={<TermsIcon />}
            onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/term-conditions")}
          />
          <SettingsItem
            title="Privacy Policy"
            icon={<PrivacyIcon />}
            onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/privacy-policy")}
          />
          <SettingsItem title="Logout" icon={<LogoutIcon />} onPress={() => setLogoutPopup(true)} />
        </View>
      </ScrollView>

      {/* Popups */}
      <FeedbackPopup isOpen={feedBack} onPress={() => setFeedBack(false)} />
      <DeleteprofilePopup isOpen={deletePopup} onPress={deleteProfile} />
      <CallHistoryClearAlert visible={clearHistoryPopup} onClosed={() => setClearHistoryPopup(false)} />
      <LogoutPop visible={logoutPopup} onClosed={() => setLogoutPopup(false)} onPress={logout} />
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 50 },
  sectionTitle: {
    fontSize: 14,
    color: "#777",
    marginBottom: 6,
    fontWeight: "600",
    marginTop: 18,
  },
  section: {
    backgroundColor: "#F7F8FA",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 24,
  },
});

