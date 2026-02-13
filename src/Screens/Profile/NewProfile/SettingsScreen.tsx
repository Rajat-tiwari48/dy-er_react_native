// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, ScrollView, Switch, Share, Platform, Linking, NativeModules } from "react-native";
// import { useDispatch, useSelector } from "react-redux";
// import { CommonActions, useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import HeaderBack from "./components/HeaderBack";
// import SettingsItem from "./SettingComponent/SettingsItem";
// import SettingsToggleItem from "./SettingComponent/SettingsToggleItem";

// // Icons
// import SyncIcon from "../../../Assets/icn/SyncIcon.svg";
// import RenameIcon from "../../../Assets/icn/RenameIcon.svg";
// import DropletIcon from "../../../Assets/icn/BloodIcon.svg";
// import ClearCallIcon from "../../../Assets/icn/ClearCallIcon.svg";
// import FeedbackIcon from "../../../Assets/icn/FeedbackIcon.svg";
// import ShareIcon from "../../../Assets/icn/ShareFeedbackIcon.svg";
// import DeleteIcon from "../../../Assets/icn/DeleteIcon.svg";
// import TermsIcon from "../../../Assets/icn/Terms&CondIcon.svg";
// import PrivacyIcon from "../../../Assets/icn/PrivacyIcon.svg";
// import LogoutIcon from "../../../Assets/icn/LogOutIcon.svg";
// import { callApi } from "../../../Utils/ApiConfig";
// import FeedbackPopup from "../../Settings/FeedbackPopup";
// import DeleteprofilePopup from "../../Settings/DeleteprofilePopup";
// import CallHistoryClearAlert from "../../../Component/PopUp/CallHistoryClearAlert";
// import LogoutPop from "../../../Component/PopUp/LogoutPop";
// import { GET_CONTACTS } from "../../../Redux/Constants";
// import { setContactsLoaded } from "../../../Redux/Actions/DeviceDataAction";
// import BloodGroupVisibilityPopup from "./SettingComponent/BloodGroupVisibilityScreen";
// import RenameGroupsPopup from "./SettingComponent/RenameGroupsScreen";
// import { updateUserData } from "../../../Redux/Actions/UserAction";
// import BloodGroupVisiblityPopUp from "../../../Component/BloodGroupVisiblityPopUp";




// const SettingsScreen = () => {
//   const navigation = useNavigation<any>();
//   const dispatch = useDispatch();

//   // Redux States
//   const userData = useSelector((state: any) => state?.user?.userData);

//   // Local States
//   const [defaultDialer, setDefaultDialer] = useState(false);
//   const [feedBack, setFeedBack] = useState(false);
//   const [deletePopup, setDeletePopup] = useState(false);
//   const [clearHistoryPopup, setClearHistoryPopup] = useState(false);
//   const [logoutPopup, setLogoutPopup] = useState(false);
//   const [isSyncing, setIsSyncing] = useState(false);
//   const [bloodGroupPopup, setBloodGroupPopup] = useState(false);
//   const [renameGroupPopup, setRenameGroupPopup] = useState(false);
//    const [bloodvisible, setBloodVisible] = useState(false);

//     const [bloodGrpVisiblity, setbloodGrpVisiblity] = useState(
//       userData.bloodGroupVisibility,
//     );

//       const [bloodGroupVisibilityText, setBloodGroupVisibilityText] =
//         useState('All');

//   useEffect(() => {
//     checkDialer();
//   }, []);

//   const data = [
//     {
//       id: 0,
//       title: 'All',
//     },
//     {
//       id: 1,
//       title: 'My contacts',
//     },
//     {
//       id: 2,
//       title: 'Nobody',
//     },
//   ];
//   const checkDialer = async () => {
//     try {
//       const result = await NativeModules.DemoClass.checkDialerB();
//       setDefaultDialer(result);
//     } catch (error) {
//       console.log("Dialer check failed", error);
//     }
//   };

//   const syncContact = async () => {
//     //  setIsSyncing(true); // Start showing the GIF
//      // deleteAllRecords();
//      dispatch(setContactsLoaded(false));
//      dispatch({type: GET_CONTACTS, data: {type: 'RESET'}});

//    };
//   const handleSelectedItemBlood = (item: any) => {
//     let body = {type: 3, status: item.id};
//     console.log('body : ', body);

//     callApi('updateSettings', 'POST', body)
//       .then(response => {
//         if (response.status === 'success') {
//           setBloodGroupVisibilityText(item.title);
//           console.log(
//             'response : bloodGroupVisibility',
//             JSON.stringify(response.userData.bloodGroupVisibility),
//           );
//           setBloodVisible(false);
//           AsyncStorage.setItem('userData', JSON.stringify(response.userData));
//           dispatch(updateUserData(response.userData));
//         }
//       })
//       .catch(error => {
//         console.log('error : playerId', error);
//       });
//   };



//   const shareApp = async () => {
//     await Share.share({
//       title: "Checkout Dylr App",
//       message: "Download Dylr: https://play.google.com/store/apps/details?id=com.telephone",
//     });
//   };

//   const logout = () => {
//     AsyncStorage.clear();
//     navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: "Login" }] }));
//   };

//   const deleteProfile = (type: any) => {
//     if (!type) {
//       setDeletePopup(false);
//       return;
//     }
//     callApi("deleteuser", "POST", { type })
//       .then((res) => {
//         if (res.status === "success") {
//           AsyncStorage.clear();
//           navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: "Splash" }] }));
//         }
//       })
//       .catch(console.log);
//   };

//   return (
//     <View style={styles.container}>
//       <HeaderBack title="Settings" />

//       <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

//         {/* --- Default Calling App Toggle --- */}
//         <SettingsToggleItem
//           title="Default Calling App"
//           subtitle="Click to set default calling app"
//           value={defaultDialer}
//           onValueChange={checkDialer}
//         />

//         {/* -------- In App Settings ------- */}
//         <Text style={styles.sectionTitle}>In App Settings</Text>
//         <View style={styles.section}>
//           <SettingsItem title="Sync Contacts" icon={<SyncIcon />} onPress={syncContact} />
//           <SettingsItem title="Rename Groups" icon={<RenameIcon />} onPress={() => navigation.navigate('RenameGroups')} />
//           <SettingsItem
//             title="Blood Group Visibility"
//             icon={<DropletIcon />}
//             onPress={() => setBloodVisible(true)}
//           />
//           <SettingsItem
//             title="Clear Call History"
//             icon={<ClearCallIcon />}
//             onPress={() => setClearHistoryPopup(true)}
//           />
//         </View>

//         {/* -------- Other Settings ------- */}
//         <Text style={styles.sectionTitle}>Other Settings</Text>
//         <View style={styles.section}>
//           <SettingsItem title="Write Feedback" icon={<FeedbackIcon />} onPress={() => setFeedBack(true)} />
//           <SettingsItem title="Share Dylr" icon={<ShareIcon />} onPress={shareApp} />
//           <SettingsItem title="Delete Profile" icon={<DeleteIcon />} onPress={() => navigation.navigate('SelectAccountToDelete')} />
//           <SettingsItem
//             title="Terms & Conditions"
//             icon={<TermsIcon />}
//             onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/term-conditions")}
//           />
//           <SettingsItem
//             title="Privacy Policy"
//             icon={<PrivacyIcon />}
//             onPress={() => Linking.openURL("https://telephoneapi.testenvapp.com/privacy-policy")}
//           />
//           <SettingsItem title="Logout" icon={<LogoutIcon />} onPress={() => setLogoutPopup(true)} />
//         </View>
//       </ScrollView>

//       {/* Popups */}
//       <FeedbackPopup isOpen={feedBack} onPress={() => setFeedBack(false)} />
//       <DeleteprofilePopup isOpen={deletePopup} onPress={deleteProfile} />
//       <CallHistoryClearAlert visible={clearHistoryPopup} onClosed={() => setClearHistoryPopup(false)} />
//       <LogoutPop visible={logoutPopup} onClosed={() => setLogoutPopup(false)} onPress={logout} />
//            <BloodGroupVisiblityPopUp
//         data={data}
//         selectText={'title'}
//         selectedItem={handleSelectedItemBlood} // Use the handler to update state
//         visible={bloodvisible}
//         index={parseInt(bloodGrpVisiblity)}
//         setVisible={setBloodVisible}
//       />
//       <RenameGroupsPopup 
//         visible={renameGroupPopup} 
//         onClose={() => setRenameGroupPopup(false)} 
//       />
//     </View>
//   );
// };

// export default SettingsScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.hex_fff },
//   scrollContent: { paddingHorizontal: 16, paddingBottom: 50 },
//   sectionTitle: {
//     fontSize: fontSize.font14,
//     color: Colors.hex_777,
//     marginBottom: 6,
//     fontWeight: "600",
//     marginTop: 18,
//   },
//   section: {
//     backgroundColor: Colors.hex_F7F8FA,
//     borderRadius: 20,
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     marginBottom: 24,
//   },
// });

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Share,
  Platform,
  Linking,
  NativeModules,
  Image,
  StatusBar
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { CommonActions, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FocusAwareStatusBar } from "../../../Component";

// Components
import HeaderBack from "./components/HeaderBack";
import SettingsItem from "./SettingComponent/SettingsItem";
import SettingsToggleItem from "./SettingComponent/SettingsToggleItem";
import { Gifs } from "../../../Theme/Constants";

// Icons
import SyncIcon from "../../../Assets/icn/SyncIcon.svg";
import RenameIcon from "../../../Assets/icn/RenameIcon.svg";
import DropletIcon from "../../../Assets/icn/BloodIcon.svg";
import ClearCallIcon from "../../../Assets/icn/ClearCallIcon.svg";
import LocationIcon from "../../../Assets/icn/LocationIcon.svg"; // Added assuming standard naming
import FeedbackIcon from "../../../Assets/icn/FeedbackIcon.svg";
import ShareIcon from "../../../Assets/icn/ShareFeedbackIcon.svg";
import DeleteIcon from "../../../Assets/icn/DeleteIcon.svg";
import TermsIcon from "../../../Assets/icn/Terms&CondIcon.svg";
import PrivacyIcon from "../../../Assets/icn/PrivacyIcon.svg";
import LogoutIcon from "../../../Assets/icn/LogOutIcon.svg";
import ArrowIcon from "../../../Assets/icn/arrowIcon.svg"; // Existing import

// Logic & Utils
import { callApi } from "../../../Utils/ApiConfig";
import { showMessage } from '../../../Utils';
import { GET_CONTACTS } from "../../../Redux/Constants";
import {
  setContactsLoaded,
  updateGroupNames
} from "../../../Redux/Actions/DeviceDataAction";
import {
  updateUserData,
  updateSwitchProfile
} from "../../../Redux/Actions/UserAction";

// Popups
import FeedbackPopup from "../../Settings/FeedbackPopup";
import DeleteprofilePopup from "../../Settings/DeleteprofilePopup";
import CallHistoryClearAlert from "../../../Component/PopUp/CallHistoryClearAlert";
import LogoutPop from "../../../Component/PopUp/LogoutPop";
import BloodGroupVisiblityPopUp from "../../../Component/BloodGroupVisiblityPopUp";
import Settingpopup from "../../Settings/Settingpopup";
import { goBack } from "../../../Navigation/NavigationService";
import Colors from "../../../Theme/Colors";
import { fontSize } from "../../../Theme/Fonts";

const SettingsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { CallLogModule, DemoClass } = NativeModules;

  // --- Redux State ---
  const userData = useSelector((state) => state.user.userData);
  const groups = useSelector((state) => state.deviceData.groups);
  const isContactsLoaded = useSelector((state) => state.deviceData.isContactsLoaded);

  // --- Local State ---
  const [defaultDialer, setDefaultDialer] = useState(false);

  // Visibility States
  const [bloodvisible, setBloodVisible] = useState(false);
  const [bloodGrpVisiblity, setbloodGrpVisiblity] = useState(userData.bloodGroupVisibility);
  const [bloodGroupVisibilityText, setBloodGroupVisibilityText] = useState('All');

  // Popup States
  const [feedBack, setFeedBack] = useState(false);
  const [isDeleteProfileOpen, setIsDeleteProfileOpen] = useState(false);
  const [callHistoryPopup, setCallHistroyPopup] = useState(false);
  const [logoutPop, setLogoutPopup] = useState(false);
  const [isGroupRenameOpen, setIsGroupRenameOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Data for Blood Group Picker
  const data = [
    { id: 0, title: 'All' },
    { id: 1, title: 'My contacts' },
    { id: 2, title: 'Nobody' },
  ];

  // --- Effects ---

  useEffect(() => {
    checkDialer();
  }, []);

  useEffect(() => {
    const initialBloodVisibility = data.find(
      (item) => item.id === parseInt(userData.bloodGroupVisibility)
    );
    if (initialBloodVisibility) {
      setBloodGroupVisibilityText(initialBloodVisibility.title);
    }
  }, [userData.bloodGroupVisibility]);

  useEffect(() => {
    if (isContactsLoaded) {
      console.log('Contacts are loaded, ready to go!');
      setIsSyncing(false);
      dispatch(setContactsLoaded(false));
    }
  }, [isContactsLoaded]);

  // --- Logic Functions ---

  const checkDialer = async () => {
    try {
      const result = await DemoClass.checkDialerB();
      setDefaultDialer(result);
    } catch (error) {
      console.error("Dialer check failed", error);
    }
  };

  const syncContact = async () => {
    setIsSyncing(true);
    dispatch(setContactsLoaded(false));
    dispatch({ type: GET_CONTACTS, data: { type: 'RESET' } });
  };

  const handleSelectedItemBlood = (item) => {
    let body = { type: 3, status: item.id };
    callApi('updateSettings', 'POST', body)
      .then(response => {
        if (response.status === 'success') {
          setBloodGroupVisibilityText(item.title);
          setBloodVisible(false);
          AsyncStorage.setItem('userData', JSON.stringify(response.userData));
          dispatch(updateUserData(response.userData));
        }
      })
      .catch(error => {
        console.log('error : updateSettings Blood', error);
      });
  };

  const DeleteHistpry = async () => {
    try {
      const result = await CallLogModule.deleteAllCallHistory();
      showMessage(result);
      setCallHistroyPopup(false);
    } catch (error) {
      console.error(`Failed to delete call log entries`, error);
    }
  };

  const DeleteProfile = (type) => {
    if (type === '') {
      setIsDeleteProfileOpen(false);
      return;
    }

    let body = { type: type };
    callApi('deleteuser', 'POST', body)
      .then(response => {
        if (response.status === 'success') {
          setIsDeleteProfileOpen(false);
          if (type === 'businessUser') {
            AsyncStorage.setItem('profile', 'user');
            dispatch(updateSwitchProfile('user'));
            dispatch(updateUserData(response.data));
            AsyncStorage.setItem('userData', JSON.stringify(response.data));
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'Splash' }],
              })
            );
          } else {
            onLogout();
          }
          showMessage(response.message);
        }
      })
      .catch(error => {
        console.log('Error deleting profile', error);
      });
  };

  const onLogout = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
    AsyncStorage.clear();
  };

  const onShare = async () => {
    try {
      const result = await Share.share({
        title: 'Checkout Dylr : ',
        message: 'Check out Dylr app: https://play.google.com/store/apps/details?id=com.telephone&hl=en_IN',
      });
    } catch (error) {
      console.error('Error sharing content:', error.message);
    }
  };

  const SetGroup = (data, isCanceled) => {
    if (!isCanceled) {
      dispatch(updateGroupNames(data));
    }
    setIsGroupRenameOpen(false);
  };

  // --- Render ---

  return (
    <View style={styles.container}>
      <FocusAwareStatusBar
        backgroundColor={Colors.hex_FFF}
        barStyle="dark-content"
        translucent={false}
      />
      <HeaderBack title="Settings" backgroundColor={Colors.hex_FFF} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* --- Default Calling App Toggle --- */}
        <SettingsToggleItem
          title="Default Calling App"
          subtitle="Click to set default calling app"
          value={defaultDialer}
          onValueChange={() => {
            if (Platform.OS === 'android') {
              checkDialer();
            }
          }}
        />

        {/* -------- In App Settings ------- */}
        <Text style={styles.sectionTitle}>In App Settings</Text>
        <View style={styles.section}>
          <SettingsItem
            title="Sync Contacts"
            // 1. Left icon stays static
            icon={<SyncIcon />}

            // 2. Right icon swaps between Arrow and Loader
            rightIcon={
              isSyncing ? (
                <Image
                  source={Gifs.sync}
                  style={styles.loaderIcon}
                  resizeMode="contain"
                />
              ) : (
                <ArrowIcon />
              )
            }

            // 3. Disable click while syncing
            onPress={isSyncing ? null : syncContact}
          />
          <SettingsItem
            title="Rename Groups"
            icon={<RenameIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setIsGroupRenameOpen(true)}
          />
          <SettingsItem
            title="Blood Group Visibility"
            icon={<DropletIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setBloodVisible(true)}
          />
          <SettingsItem
            title="Clear Call History"
            icon={<ClearCallIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setCallHistroyPopup(true)}
          />
          {/* New Item: Manage Location History */}
          <SettingsItem
            title="Manage Location History"
            icon={<LocationIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => navigation.navigate('LocationNotification')} // Add your specific navigation or logic here
          />
        </View>

        {/* -------- Other Settings ------- */}
        <Text style={styles.sectionTitle}>Other Settings</Text>
        <View style={styles.section}>
          <SettingsItem
            title="Write Feedback"
            icon={<FeedbackIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setFeedBack(true)}
          />
          <SettingsItem
            title="Share Dylr"
            icon={<ShareIcon />}
            rightIcon={<ArrowIcon />}
            onPress={onShare}
          />
          <SettingsItem
            title="Delete Profile"
            icon={<DeleteIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setIsDeleteProfileOpen(true)}
          />
          <SettingsItem
            title="Terms & Conditions"
            icon={<TermsIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => Linking.openURL('https://telephoneapi.testenvapp.com/term-conditions')}
          />
          <SettingsItem
            title="Privacy Policy"
            icon={<PrivacyIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => Linking.openURL('https://telephoneapi.testenvapp.com/privacy-policy')}
          />
          <SettingsItem
            title="Logout"
            icon={<LogoutIcon />}
            rightIcon={<ArrowIcon />}
            onPress={() => setLogoutPopup(true)}
          />
        </View>
      </ScrollView>

      {/* --- Popups / Modals --- */}
      <FeedbackPopup
        isOpen={feedBack}
        onPress={() => setFeedBack(false)}
        onClose={() => setFeedBack(false)}
      />

      <Settingpopup
        isOpen={isGroupRenameOpen}
        groups={groups}
        onPress={(data, isCanceled) => SetGroup(data, isCanceled)}
      />

      <DeleteprofilePopup
        isOpen={isDeleteProfileOpen}
        onPress={(type) => DeleteProfile(type)}
      />

      <BloodGroupVisiblityPopUp
        data={data}
        selectText={'title'}
        selectedItem={handleSelectedItemBlood}
        visible={bloodvisible}
        index={parseInt(bloodGrpVisiblity)}
        setVisible={setBloodVisible}
      />

      <CallHistoryClearAlert
        visible={callHistoryPopup}
        onClosed={() => setCallHistroyPopup(false)}
        onPress={() => {
          if (Platform.OS === 'android') {
            DeleteHistpry();
          }
        }}
      />

      <LogoutPop
        visible={logoutPop}
        onClosed={() => setLogoutPopup(false)}
        onPress={onLogout}
      />

    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.hex_fff },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 50 },
  sectionTitle: {
    fontSize: fontSize.font14,
    color: Colors.hex_777,
    marginBottom: 6,
    fontWeight: "600",
  },
  loaderIcon: {
    width: 24,   // Adjust based on your icon size
    height: 24,
  },
  section: {
    backgroundColor: Colors.hex_F7F8FA,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 20,
  },
});