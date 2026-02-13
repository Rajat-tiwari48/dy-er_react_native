import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Share,
  TouchableOpacity,
  FlatList,
  Alert,
  NativeModules,
  Platform,
  Switch,
  ScrollView,
  Linking,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { colors, fontSize, fontType, Images, matrics } from '../../Theme';
import Settingheader from './Settingheader';
import Settingpopup from './Settingpopup';
import DeleteprofilePopup from './DeleteprofilePopup';
import { deleteAllRecords } from '../../LocalDB/ContactDB';
import { GET_CONTACTS } from '../../Redux/Constants';
import Settingbutton from './Settingbutton';
import Image from '../../Component/Image';
import FeedbackPopup from './FeedbackPopup';
import { callApi } from '../../Utils/ApiConfig';
import {
  updateSwitchProfile,
  updateUserData,
} from '../../Redux/Actions/UserAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showMessage } from '../../Utils';
import {
  setContactsLoaded,
  updateGroupNames,
} from '../../Redux/Actions/DeviceDataAction';
import PickerModal from '../../Component/PickerModal';
import NotificationSounds, {
  playSampleSound,
  stopSampleSound,
} from 'react-native-notification-sounds';
import SoundModal from '../../Component/SoundModal';
import { Gifs, Icons } from '../../Theme/Constants';
import BloodGroupVisiblityPopUp from '../../Component/BloodGroupVisiblityPopUp';
// import ToggleSwitch from 'toggle-switch-react-native';
import CallHistoryClearAlert from '../../Component/PopUp/CallHistoryClearAlert';
import LogoutPop from '../../Component/PopUp/LogoutPop';
import Colors from "../../Theme/Colors";

const SettingScreen = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isDeleteProfileOpen, setIsDeleteProfileOpen] = useState(false);
  const [feedBack, setfeedBack] = useState(false);
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const { CallLogModule } = NativeModules;

  const { TokenModule } = NativeModules;
  const [soundsList, setSoundsList] = useState({});
  const userData = useSelector((state: any) => state.user.userData);
  const [callHistoryPopup, setCallHistroyPopup] = useState(false);
  const [logoutPop, setLogoutPopup] = useState(false);

  const groups = useSelector((state: any) => state.deviceData.groups);
  const isContactsLoaded = useSelector(
    (state: any) => state.deviceData.isContactsLoaded,
  ); // Get the value from Redux state

  // const [isActive, setIsActive] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false); // State to manage sync progress
  const [defaultDialer, setDialer] = useState(false);
  const [notify, setnotify] = useState(false);
  const [lostcontact, setlostcontact] = useState(userData.lostContact);
  const [missedcall, setmissedcall] = useState(false);
  const [unsavedcontact, setunsavedcontact] = useState(false);
  const [visible, setVisible] = useState(false);
  const [bloodvisible, setBloodVisible] = useState(false);

  const [bloodGrpVisiblity, setbloodGrpVisiblity] = useState(
    userData.bloodGroupVisibility,
  );
  const [personalProfileVisibility, setpersonalProfileVisibility] = useState(
    userData.personalProfileVisibility,
  );
  const [locationNotification, setLocationNotification] = useState(
    userData.locationNotification,
  );
  const [personalProfileVisibilityText, setPersonalProfileVisibilityText] =
    useState('All');
  const [bloodGroupVisibilityText, setBloodGroupVisibilityText] =
    useState('All');
  const [visibleSound, setVisibleSound] = useState(false);
  const isChecked = useSelector(
    (state: any) => state.deviceData.isRegisteredUserChecked,
  );

  const data = [
    {
      id: 0,
      title: 'All',
    },
    {
      id: 1,
      title: 'My contacts',
    },
    {
      id: 2,
      title: 'Nobody',
    },
  ];

  useEffect(() => {
    // console.log('userData', JSON.stringify(userData));

    getToggleValue();
  }, []);

  useEffect(() => {
    NotificationSounds.getNotifications('ringtone').then(sounds => {
      // console.warn('SOUNDS', JSON.stringify(sounds));
      setSoundsList(sounds);
    });
  }, []);

  const getToggleValue = async () => {
    try {
      const value = await AsyncStorage.getItem('toggleValue');
      if (value !== null) {
        setunsavedcontact(JSON.parse(value));
      }
    } catch (error) {
      console.error('Error getting toggle value:', error);
    }
  };

  const toggleButton = () => {
    setIsActive(!isActive);
  };
  const toggleButton2 = () => {
    setnotify(!notify);
  };
  const toggleButton3 = () => {
    setlostcontact(!lostcontact);
  };
  const toggleButton4 = () => {
    setmissedcall(!missedcall);
  };
  const toggleButton5 = async (status: boolean) => {
    setunsavedcontact(!status);
    TokenModule.setUnsavedBLock(!status + '');
    try {
      await AsyncStorage.setItem('toggleValue', JSON.stringify(!status));
    } catch (error) {
      console.error('Error setting toggle value:', error);
    }
  };

  const settings = [
    {
      id: 0,
      title: 'Default Calling App',
      hasToggle: true,
      btn: isActive,
      hasLeftIcon: Icons.add,
    },
    { id: 1, title: 'Sync Contacts', hasIcon: true, icon: Images.reload },
    { id: 2, title: 'Manage Groups' },
    // {
    //   id: 3,
    //   title: 'Personal Profile Visibility',
    //   hasText: true,
    //   text: personalProfileVisibilityText,
    //   onPress: () => setVisible(true),
    // },
    {
      id: 4,
      title: 'Blood Group Visiblity',
      hasText: true,
      text: bloodGroupVisibilityText,
      onPress: () => setBloodVisible(true),
    },
    // {
    //   id: 5,
    //   title: 'Notify when contacts visit your city',
    //   hasToggle: true,
    //   btn: locationNotification,
    // },
    // {id: 6, title: 'Find Lost Contacts', hasToggle: true, btn: lostcontact},
    // {
    //   id: 7,
    //   title: 'Reminders For missed Calls',
    //   hasToggle: true,
    //   btn: missedcall,
    // },
    // {id: 8, title: 'Follow-up Ringtone', hasText: true, text: 'Default'},
    // {id: 9, title: 'Spam List', onPress: () => navigation.navigate('Spamlist')},
    // {
    //   id: 10,
    //   title: 'Blocked List',
    //   onPress: () => navigation.navigate('Blocklist'),
    // },
    // {
    //   id: 11,
    //   title: 'Block Unsaved contacts',
    //   hasToggle: true,
    //   btn: unsavedcontact,
    // },
    // {id: 12, title: 'Import Contacts'},
    // {id: 13, title: 'Export Contacts'},
    { id: 15, title: 'Clear call History' },

    // {id: 17, title: 'Rate us on play store'},
    { id: 18, title: 'Write Feedback', onPress: () => setfeedBack(true) },
    { id: 20, title: 'Share Dylr', onPress: () => onShare() },
    {
      id: 16,
      title: 'Delete Profile',
      onPress: () => setIsDeleteProfileOpen(true),
    },
    { id: 19, title: 'Logout', onPress: () => onLogout() },
  ];
  const [secondsPassed, setSecondsPassed] = useState(0);

  useEffect(() => {
    // Optionally handle anything after the contacts are loaded
    console.log('isContactsLoaded before', isContactsLoaded);

    if (isContactsLoaded) {
      console.log('Contacts are loaded, ready to go!');

      setIsSyncing(false);
      // showMessage("Sync successfull");
      dispatch(setContactsLoaded(false));
    }
  }, [isContactsLoaded]);

  const syncContact = async () => {
    setIsSyncing(true); // Start showing the GIF
    // deleteAllRecords();
    dispatch(setContactsLoaded(false));
    dispatch({ type: GET_CONTACTS, data: { type: 'RESET' } });
    // const timeout = setTimeout(() => {

    //   setIsSyncing(false);
    //   showMessage("Sync successfull");
    //   // showMessage('Contact syncing');
    // }, 10000); // 3 seconds for sync

    // return () => clearTimeout(timeout);

    // const interval = setInterval(() => {
    //   setSecondsPassed(prev => prev + 1);  // Increment the counter every second
    //   console.log('Checking sync...');  // Here you can check the syncing process or any logic
    //   console.log("ischecked",isContactsLoaded);

    //   // Example condition: If syncing takes more than 10 seconds, stop
    //   if (secondsPassed >= 10) {
    //     setIsSyncing(false);  // Mark syncing as complete
    //     showMessage('Sync successful');  // Show message when sync is complete
    //     clearInterval(interval);  // Clear the interval after 10 seconds
    //   }
    // }, 1000); // 1000 ms = 1 second

    // Cleanup on unmount to prevent memory leaks
    // return () => clearInterval(interval);
  };

  useEffect(() => {
    const checkDialer = async () => {
      try {
        const result = await NativeModules.DemoClass.checkDialerB();
        console.log('result', result);
        setDialer(result);
        // setIsDefaultDialer(result);
      } catch (err) {
        console.error('Error checking default dialer:', err);
        // setError(err);
      }
    };

    checkDialer();
  }, []); // Empty dependency array ensures this runs only once after the component mounts

  // Set initial values based on user data
  useEffect(() => {
    console.log('userData.prsnl profile', userData.personalProfileVisibility);
    console.log('userData.bld visiblity', userData.bloodGroupVisibility);

    const initialPersonalVisibility = data.find(
      item => item.id === parseInt(userData.personalProfileVisibility),
    );
    if (initialPersonalVisibility) {
      setPersonalProfileVisibilityText(initialPersonalVisibility.title);
    }

    const initialBloodVisibility = data.find(
      item => item.id === parseInt(userData.bloodGroupVisibility),
    );
    if (initialBloodVisibility) {
      setBloodGroupVisibilityText(initialBloodVisibility.title);
    }
  }, [userData.personalProfileVisibility, userData.bloodGroupVisibility]);

  const toggleStatus = (type: any) => {
    let body = { type: type };
    console.log('body : ', body);

    callApi('updateSettings', 'POST', body)
      .then(response => {
        console.log('response : ', JSON.stringify(response));
        if (response.status === 'success') {
          AsyncStorage.setItem('userData', JSON.stringify(response.userData));
          console.log('userData', JSON.stringify(response));

          dispatch(updateUserData(response.userData));
        }
      })
      .catch(error => {
        console.log('error : updateSettings', error);
      });
  };

  const handleSelectedItem = (item: any) => {
    let body = { type: 4, status: item.id };
    console.log('body : ', body);

    callApi('updateSettings', 'POST', body)
      .then(response => {
        // console.log('response : ', JSON.stringify(response));
        if (response.status === 'success') {
          setPersonalProfileVisibilityText(item.title);
          console.log(
            'response : prsnl profile',
            JSON.stringify(response.userData.personalProfileVisibility),
          );

          console.log('userData', JSON.stringify(response.userData));

          setVisible(false);
          AsyncStorage.setItem('userData', JSON.stringify(response.userData));

          dispatch(updateUserData(response.userData));
        }
      })
      .catch(error => {
        console.log('error : updateSettings', error);
      });
  };

  const handleSelectedItemBlood = (item: any) => {
    let body = { type: 3, status: item.id };
    console.log('body : ', body);

    callApi('updateSettings', 'POST', body)
      .then(response => {
        if (response.status === 'success') {
          setBloodGroupVisibilityText(item.title);
          console.log(
            'response : bloodGroupVisibility',
            JSON.stringify(response.userData.bloodGroupVisibility),
          );
          setBloodVisible(false);
          AsyncStorage.setItem('userData', JSON.stringify(response.userData));
          dispatch(updateUserData(response.userData));
        }
      })
      .catch(error => {
        console.log('error : playerId', error);
      });
  };

  const checkDialer = async () => {
    try {
      const result = await NativeModules.DemoClass.checkDialer(); // Call the native method and wait for the result
      console.log('Is Default Dialer:', result); // You can set the state based on the result
      setDialer(result);
      // Handle the result, e.g., updating state:
      // setIsDefaultDialer(result); // If you want to store it in a state variable
    } catch (err) {
      console.error('Error checking default dialer:', err);
      // Handle error if needed
    }
  };

  const _onPress = (item: any) => {
    switch (item.id) {
      case 0:
        if (Platform.OS === 'android') {
          checkDialer();
        }
        break;
      case 1:
        syncContact();
        break;
      case 5:
        toggleStatus(1);
        setLocationNotification(!locationNotification);
        break;
      case 7:
        // toggleStatus(missedcall)
        break;
      case 6:
        toggleStatus(2);
        setlostcontact(!lostcontact);
        break;
      case 2:
        setIsOpen(true);
        break;
      case 9:
        navigation.navigate('Spamlist', { type: 'spam' });
        break;
      case 10:
        navigation.navigate('Spamlist', { type: 'block' });
        break;
      case 16:
        setIsDeleteProfileOpen(true);
        break;
      case 15:
        setCallHistroyPopup(true)
        break;
      case 11:
        toggleButton5(unsavedcontact);
        break;
      case 3:
        setVisible(true);
        break;
      case 4:
        setBloodVisible(true);
        break;
      case 8:
        setVisibleSound(true);
        break;
      case 19:
        setLogoutPopup(true)

        break;
      case 20:
        onShare();
        break;
      case 21:
        Linking.openURL('https://telephoneapi.testenvapp.com/term-conditions')
        break;

      case 22:
        Linking.openURL('https://telephoneapi.testenvapp.com/privacy-policy')
        break;


      default:
        break;
    }
  };

  async function DeleteHistpry() {
    try {
      const result = await CallLogModule.deleteAllCallHistory();

      // if (result.status === "true") {
      // navigation.goBack()
      // }
      showMessage(result);
      // showMessage({
      //   message: result,
      //   type: "success",
      //   duration: 2000})
    } catch (error) {
      console.error(`Failed to delete call log entries for number`, error);
    }
    // Alert.alert("delete history")
  }

  const renderItem = ({ item, index }: any) => (
    <TouchableOpacity onPress={() => _onPress(item)}>
      <View style={styles.box1}>
        {item.hasLeftIcon && (
          <Image
            source={item.hasLeftIcon} // Use the GIF or static icon
            type="1"
            style={[styles.nextarrow, { marginRight: '4%' }]}
            resizeMode="contain"
          />
        )}
        <View style={styles.box2}>
          <Text style={styles.textstyle}>{item.title}</Text>
          {item.title == 'Default Calling App' && (
            <Text style={styles.textstyle2}>
              {'Click to set default calling app'}
            </Text>
          )}
        </View>
        {item.hasToggle && (
          <Switch
            trackColor={{ false: Colors.hex_a6a5a7, true: Colors.hex_4abc96 }}
            thumbColor={item.btn ? Colors.hex_fff : Colors.hex_f4f3f4}
            ios_backgroundColor={Colors.hex_3e3e3e}
            style={{ transform: [{ scaleX: 1.1 }, { scaleY: 1.1 }] }}
            onValueChange={() => _onPress(item)}
            value={defaultDialer}
          />
        )}
        {item.hasIcon && (
          <TouchableOpacity
            onPress={() => _onPress(item)}
            style={styles.container22}>
            <Image
              source={isSyncing && item.id === 1 ? Gifs.sync : item.icon} // Use the GIF or static icon
              type="1"
              style={styles.nextBtnImage2}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        {/*  {item.hasText && (
          <TouchableOpacity onPress={item.onPress} style={styles.container2}>
            <Text style={styles.every}>{item.text}</Text>
          </TouchableOpacity>
        )} */}
        {item.title != 'Default Calling App' &&
          item.title != 'Sync Contacts' && (
            <Image
              source={Icons.next} // Use the GIF or static icon
              type="1"
              style={styles.nextarrow}
              resizeMode="contain"
            />
          )}
      </View>
      {!['Default Calling App', 'Clear call History', 'Logout'].includes(
        item.title,
      ) && (
          <View
            style={{
              borderBottomWidth: 0.22,
              marginHorizontal: '5%',
              borderBottomColor: colors.lightGray,
            }}
          />
        )}
    </TouchableOpacity>
  );

  const DeleteProfile = (type: any) => {
    if (type === '') {
      setIsDeleteProfileOpen(false);
      return;
    }

    let body = {
      type: type,
    };
    callApi('deleteuser', 'POST', body)
      .then(response => {
        console.log('deleteuser', JSON.stringify(response));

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
              }),
            );
          } else {
            onLogout();
          }

          showMessage(response.message);
          //   showMessage({
          //     message: response.message,
          //     type: "success",
          //     duration: 2000})
        }
      })

      .catch(error => { });
  };

  const onLogout = () => {
    // setSelect(true)
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      }),
    );
    AsyncStorage.clear();
  };
  const SetGroup = (data: any, isCanceled: boolean) => {
    console.log('iscanceed', data);
    if (!isCanceled) {
      dispatch(updateGroupNames(data));
    }

    setIsOpen(false);
  };

  const onShare = async () => {
    try {
      const result = await Share.share({
        title: 'Checkout Dylr : ',
        message:
          'Check out Dylr app: https://play.google.com/store/apps/details?id=com.telephone&hl=en_IN',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error: any) {
      console.error('Error sharing content:', error.message);
    }
  };

  return (
    <>
      <View style={{ height: '100%' }}>
        <Text style={styles.header}>{'Settings'}</Text>

        <ScrollView>
          <View style={styles.section}>
            <FlatList
              data={[
                {
                  id: 0,
                  title: 'Default Calling App',
                  hasToggle: true,
                  btn: isActive,
                },
              ]}
              renderItem={renderItem}
              scrollEnabled={false}
              keyExtractor={item => item.id.toString()}
            />
          </View>
          <Text style={[styles.headerText, {}]}>{'In App Settings'}</Text>
          <View style={styles.section}>
            <FlatList
              data={[
                {
                  id: 1,
                  title: 'Sync Contacts',
                  hasIcon: true,
                  icon: Images.reload,
                  hasLeftIcon: Icons.dialer,
                },
                { id: 2, title: 'Rename Groups', hasLeftIcon: Icons.rename },
                {
                  id: 4,
                  title: 'Blood Group Visiblity',
                  hasText: true,
                  text: bloodGroupVisibilityText,
                  onPress: () => setBloodVisible(true),
                  hasLeftIcon: Icons.blood_drop,
                },
                {
                  id: 15,
                  title: 'Clear call History',
                  hasLeftIcon: Icons.call_history,
                },
              ]}
              renderItem={renderItem}
              scrollEnabled={false}
              keyExtractor={item => item.id.toString()}
            />
          </View>
          <Text style={[styles.headerText, {}]}>{'Other Settings'}</Text>
          <View style={[styles.section, { marginBottom: '15%' }]}>
            <FlatList
              data={[
                {
                  id: 18,
                  title: 'Write Feedback',
                  onPress: () => setfeedBack(true),
                  hasLeftIcon: Icons.review,
                },
                {
                  id: 20,
                  title: 'Share Dylr',
                  onPress: () => onShare(),
                  hasLeftIcon: Icons.share_app,
                },
                {
                  id: 16,
                  title: 'Delete Profile',
                  onPress: () => setIsDeleteProfileOpen(true),
                  hasLeftIcon: Icons.profile_delete,
                },
                {
                  id: 21,
                  title: 'Terms & Conditions',
                  onPress: () => Linking.openURL('https://telephoneapi.testenvapp.com/privacy-policy'),
                  hasLeftIcon: Icons.terms,
                },
                {
                  id: 22,
                  title: 'Privacy Policy',
                  onPress: () => Linking.openURL('https://telephoneapi.testenvapp.com/privacy-policy'),
                  hasLeftIcon: Icons.insurance,
                },
                {
                  id: 19,
                  title: 'Logout',
                  onPress: () => onLogout(),
                  hasLeftIcon: Icons.logout,
                },
              ]}
              renderItem={renderItem}
              scrollEnabled={false}
              keyExtractor={item => item.id.toString()}
            />

          </View>
          {/* <View style={{marginVertical: '12%',marginHorizontal:'10%', width: (matrics.screenWidth * 70) / 100,}}>
          <FlatList
            data={settings}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
          />
         
        </View> */}


        </ScrollView>
      </View>

      <Settingpopup
        isOpen={isOpen}
        groups={groups}
        onPress={(data: any, isCanceled: boolean) => SetGroup(data, isCanceled)}
      />
      <DeleteprofilePopup
        isOpen={isDeleteProfileOpen}
        onPress={(type: any) => {
          DeleteProfile(type);
        }}
      />
      <FeedbackPopup isOpen={feedBack} onPress={() => setfeedBack(false)} />

      <PickerModal
        data={data}
        selectText={'title'}
        selectedItem={handleSelectedItem} // Use the handler to update state
        visible={visible}
        index={parseInt(personalProfileVisibility)}
        setVisible={setVisible}
      />
      <BloodGroupVisiblityPopUp
        data={data}
        selectText={'title'}
        selectedItem={handleSelectedItemBlood} // Use the handler to update state
        visible={bloodvisible}
        index={parseInt(bloodGrpVisiblity)}
        setVisible={setBloodVisible}
      />

      <SoundModal
        data={soundsList}
        selectText={'title'}
        selectedItem={(item: any) => {
          console.log('Selected Item', item);
        }}
        visible={visibleSound}
        setVisible={setVisibleSound}
      />
      <CallHistoryClearAlert
        visible={callHistoryPopup}
        onClosed={() => setCallHistroyPopup(false)}
        onPress={() => {
          if (Platform.OS === 'android') {
            DeleteHistpry()
          }
        }}
      />

      <LogoutPop
        visible={logoutPop}
        onClosed={() => setLogoutPopup(false)}
        onPress={() => { onLogout(); }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: (matrics.screenHeight * 85) / 100,
  },

  section: {
    marginVertical: 10,
    marginHorizontal: 10,
    paddingRight: 20,
    backgroundColor: Colors.hex_fff,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },

  flashMessage: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: '10%',
    marginHorizontal: 10,
    borderRadius: 10,
    backgroundColor: Colors.hex_333, // Customize background color
  },
  flashTitle: {
    fontSize: fontSize.font16, // Customize font size
    fontWeight: 'bold', // Customize font weight
    textAlign: 'center', // Center text horizontally
    color: Colors.hex_fff, // Customize text color
    flex: 1,
  },
  flashDescription: {
    fontSize: fontSize.font14, // Customize font size
    textAlign: 'center', // Center text horizontally
    color: Colors.hex_ddd, // Customize text color
    flex: 1,
  },

  container2: {
    alignSelf: 'flex-end',
    marginLeft: 0,
  },
  star: {
    height: (matrics.screenHeight * 3) / 100,
    width: (matrics.screenHeight * 2.2) / 100,
    resizeMode: 'contain',
  },
  container33: {
    width: (matrics.screenHeight * 1) / 100,
    flexDirection: 'row',
    marginLeft: (matrics.screenHeight * 3.5) / 100,
  },
  container22: {
    alignSelf: 'flex-end',
    marginLeft: 0,
  },
  nextBtnImage2: {
    width: (matrics.screenHeight * 3) / 100,
    height: (matrics.screenHeight * 3) / 100,
    resizeMode: 'contain',
    tintColor: Colors.hex_999999,
  },
  nextarrow: {
    width: (matrics.screenHeight * 2.5) / 100,
    height: (matrics.screenHeight * 2.5) / 100,
    resizeMode: 'contain',
  },
  button: {
    width: (matrics.screenHeight * 4) / 100,
    height: (matrics.screenHeight * 2) / 100,
    borderRadius: (matrics.screenHeight * 3) / 100,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderWidth: 2,
    borderColor: Colors.lightBlack,
  },
  activeButton: {
    alignItems: 'flex-end',
    borderColor: colors.pureBlack,
  },

  dot: {
    width: (matrics.screenHeight * 1.2) / 100,
    height: (matrics.screenHeight * 1.2) / 100,
    borderRadius: (matrics.screenHeight * 5) / 100,
    backgroundColor: Colors.lightBlack,
    margin: 2,
  },

  activeDot: {
    backgroundColor: 'black',
  },
  box1: {
    flexDirection: 'row',
    paddingTop: '5%',
    paddingLeft: '5%',
    marginBottom: '3%',
  },
  box2: { alignSelf: 'flex-start', flex: 1 },
  textstyle: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
  },
  headerText: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    marginLeft: '7%',
    paddingTop: '3%',
    paddingBottom: '1%',
  },
  privacy_policy: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'center',
    paddingTop: '3%',
    paddingBottom: '1%',
  },
  textstyle2: {
    color: colors.pureBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
  },
  every: {
    color: colors.pureBlack,
    fontWeight: '700',
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
  },
  header: {
    color: 'black',
    paddingLeft: (matrics.screenHeight * 8) / 100,
    paddingTop: (matrics.screenHeight * 10) / 100,
    fontSize: fontSize.font22,
    fontWeight: 'bold',
    paddingBottom: 5,
  },
});

export default SettingScreen;
