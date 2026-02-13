import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  BackHandler,
  ActivityIndicator,
  Pressable,
  Image,
  Platform,
  NativeModules,
  Linking,
  StyleSheet
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../../../Theme';
import mainStyle from '../../../Theme/Styles';
import styles from '../../../Component/Styles';
import CustomImage from '../../../Component/CustomImage';
import Button from '../../../Component//Button';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from '../../../Component//CustomButton';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  bloodGroups,
  checkEmail,
  convertToTimestamp,
  getSIMInfo,
  hasLocationPermission,
  showMessage,
} from '../../../Utils';
import {getProfileTimeline, updateLoaderStatus} from '../../../Redux/Actions/UserAction';
import socket from '../../../Utils/socket';
import CompleteGooglePlace from '../../../Component//CompleteGooglePlace';
import CallNote from '../../../Component//CallNote';
import Geolocation from 'react-native-geolocation-service';
import {useNavigation} from '@react-navigation/native';
import CallButton from '../../../Screens/Profile/UserProfileTabs/CallButton';
import ReminderModal from '../../../Component//ReminderModal';
import PersonalDetails from './profileComponents/PersonalDetails';
import { TouchableOpacity } from 'react-native';


//icons
import EmailIcon from '../../../Assets/icn/EmailIcon.svg';
import WebsiteIcon from '../../../Assets/icn/WebsiteIcon.svg';
// import Icon from '../../../Assets/icn/VisitIcon.svg';
import AddressIcon from '../../../Assets/icn/AddressIcon.svg';
import LocationIcon from '../../../Assets/icn/LocationIcon.svg';
import UPIcon from '../../../Assets/icn/UpiIcon.svg';
import CallNoteIcon from '../../../Assets/icn/CallNoteIcon.svg';
import GstIcon from '../../../Assets/icn/GstIcon.svg';
import EditMailIcon from '../../../Assets/icn/EditMailIcon.svg';
import PhoneList, { PhoneItem } from './profileComponents/PhoneList';
import ReminderIcon from '../../../Assets/icn/reminderIcon.svg';
import CallerIcon from '../../../Assets/icn/caller.svg';
import { UPDATE_DEFAULT_NUMBER } from '../../../Redux/Constants';
import Colors from "../../../Theme/Colors";
// import { TouchableOpacity } from 'react-native-gesture-handler';

interface city {
  cityName: string;
  longitude: string | number;
  latitude: string | number;
}
interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const BusinessProfileTab = (props: any) => {
  const {localData, editable, keyboard, onSave, comingFrom} = props;
  console.log('local data==>', JSON.stringify(localData));
  const navigation :any = useNavigation();
  const [select, setSelect] = useState(false);
  const [profileData, setProfileData] = useState(localData.businessUser);
  // console.log('profileData data==>', JSON.stringify(profileData));
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const [callingSim, setCallingSim] = useState(true);


  const {AlarmModule} = NativeModules;



  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const isProfileDetailLoading = useSelector(
    (state: any) => state.user.isProfileDetailLoading,
  );
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);

  const [currentCity, setCurrentCity] = useState(
    localData.businessUser.location,
  );
  const [website, setWebsite] = useState(localData.businessUser.website);
  const [email, setEmail] = useState(localData?.businessUser.officeEmailId);
  const [upi, setUpi] = useState(localData?.businessUser.upiId);
  const [defaultNumber, setDefaultNumber] = useState<string | null>(
  localData?.defaultNumber || localData?.businessUser?.officeContactNumber
);

// const [dialNumbers, setDialNumbers] = useState<string | null>(
//   localData?.defaultNumber || localData?.businessUser?.officeContactNumber
// );

  const [phoneNumber, setPhoneNumber] = useState(
    localData?.businessUser.officeContactNumber,
  );
  const [speciality, setSpeciality] = useState(
    localData?.businessUser.description,
  );
    const [dialNumber, setdialNumber] = useState(localData?.businessUser.officeContactNumber);
  
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [officeAddress, setOfficeAddress] = useState(
    localData?.businessUser.officeAddress,
  );
  const [ifscCode, setIfscCode] = useState(localData?.ifscCode);
  const [accountNumber, setAccountNumber] = useState(
    localData?.businessUser.accountNumber,
  );

  const [GSTIN, setGSTIN] = useState(localData?.businessUser.gstIn);
  const [remindPop, setRemindPop] = useState(false);

  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);
  const onChangeSim = () => setCallingSim(prevState => !prevState);

  useEffect(() => {
    const fetchSIMInfo = async () => {
      try {
        const result: any = await getSIMInfo();
        // console.log("result",JSON.stringify(result));

        setSimInfoList(result); // Save in state
      } catch (error) {
        console.error('Failed to fetch SIM Info:', error);
      }
    };
    fetchSIMInfo();
  }, []);

  useEffect(() => {
    setProfileData(profileDetail);
  }, [profileDetail]);

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    // showMessage('Text Copied to Clipboard');
  };

  const changeProfileData = (field: string, value: any) => {
    let obj = {
      ...profileData,
      [field]: value,
    };

    setProfileData(obj);
  };

  const changeCity = (type: string) => {
    console.log('currentCity?.address', comingFrom);
    // openLocationInMaps(currentCity)
    if (comingFrom === 'MyBusinessProfile' && editable) {
      setCityType(type);
      setCityModal(true);
    } else {
      openLocationInMaps(currentCity);
    }
  };

  const openLocationInMaps = (currentCity: any) => {
    const latitude = currentCity.coordinates[1];
    const longitude = currentCity.coordinates[0];
    const label = currentCity.address;
    // const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}&query_place_id=${label}`;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      label,
    )}&query_place_id=${latitude},${longitude}`;

    Linking.openURL(url).catch(err =>
      console.error('Error opening Google Maps', err),
    );
  };

  const confirmShared = (response: any) => {
    setSelect(false);
    if (response.status) {
      showMessage(response.message);
    } else {
      showMessage('Oops!, ' + response.message);
    }

    dispatch(updateLoaderStatus(false));
  };

  const onSelectCity = (details: any) => {
    console.log('google', JSON.stringify(details));
    setCityModal(false);
    if (cityType === 'current') {
      let obj = {
        address: details.formatted_address,
        coordinates: [
          details.geometry.location.lng,
          details.geometry.location.lat,
        ],
      };
      changeProfileData('currentCity', obj);
      setCurrentCity(obj);
    } else {
      let obj = {
        cityName: details.formatted_address,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('homeCity', obj);
    }
  };

  const onSaveChanges = () => {
    if (!editable) return;

    let data = {
      officeEmailId: email,
      upiId: upi,
      officeContactNumber: phoneNumber,
      accountNumber: accountNumber,
      speciality: speciality,
      officeAddress: officeAddress,
      ifscCode: ifscCode,
      website: website,
      gstIn: GSTIN,
      location: currentCity,
    };

    console.log('profileData==>>', JSON.stringify(profileData));
    console.log('dataa==>>', data);
    if (!checkEmail(email)) {
      showMessage('Check your Email ');
    } else {
      onSave(data);
    }

    // Alert.alert("work in progress")
  };

  const confirmInsights = (response: any) => {
    console.log('res for call insights', JSON.stringify(response));
  };

  const CallNumber = () => {
    console.log(' keyboard={keyboard}', keyboard);

    const body = {
      type: 'call',
      receiverId: localData.businessUser._id,
      token: userData.token,
      keyboard: localData.businessUser.category,
    };
    console.log('body call', JSON.stringify(body));

    socket.emit('updateInsights', body, confirmInsights);

    if (Platform.OS === 'android') {
      NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
    }

    // if (Platform.OS === "android") {
    //   if (phoneNumber.length > 0) NativeModules.DemoClass.MakeACall(phoneNumber, "0");
    // }
  };

  const onShareLocation = async () => {
    const result = await hasLocationPermission();
    if (result) {
      Alert.alert(
        'Confirmation message',
        'Do you want to share your current location?',
        [
          {
            text: 'Cancel',
            onPress: () => {},
          },
          {
            text: 'Yes',
            onPress: () => {
              shareLocationNow(result);
            },
          },
        ],
      );
    } else {
      showMessage('Oops!, Location Permission Denied.');
    }
  };

  const isTextDefined = (text: any) => {
    return (
      text !== undefined &&
      text !== null &&
      text !== 'undefined' &&
      text.length > 0
    );
  };

  const onSendCallNote = (callnote: string, type: string) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      const body = {
        type: 'callnote',
        recievers: [localData.businessUser.userId],
        eventData: {
          callnote: callnote,
          type: type,
        },
        token: userData.token,
      };

      socket.emit('ShareContacts', body, confirmShared);
    } else {
      Alert.alert(
        'Important note!',
        localData.firstName +
          ' ' +
          localData.lastName +
          ' ' +
          "doesn't use this app, Are you want to share call note as Text Message?",
        [
          {
            text: 'No',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => sendAsSms(callnote),
            style: 'cancel',
          },
        ],
      );
      // showMessage("User not registered on this app")
    }
  };

  const sendAsSms = (callnote: string) => {
    const text = callnote;
    const url =
      Platform.OS === 'android'
        ? `sms:${localData.phoneNumber}?body=${text}`
        : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;
    Linking.openURL(url);
    setSelect(false);
  };

  const shareLocationNow = (result: any) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      dispatch(updateLoaderStatus(true));
      Geolocation.getCurrentPosition(
        position => {
          const body = {
            type: 'location',
            recievers: [localData.businessUser.userId],
            eventData: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            token: userData.token,
          };

          socket.emit('ShareContacts', body, confirmShared);
        },
        error => {
          showMessage('Oops!, ' + error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    } else {
      showMessage('User not registered.');
    }
  };

  const sendReminder = (note: any, time: any) => {
    console.log('deedeedeed');
    console.log('');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      const body = {
        type: 'reminder',
        recievers: [localData.businessUser.userId],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: localData.phoneNumber,
          firstName: localData.firstName,
          lastName: localData.lastName,
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      // socket.emit('ShareContacts', body, confirmSharedR);
      socket.emit('ShareContacts', body, (response:any) => confirmSharedR(response, body));

    } else {
      const body = {
        type: 'reminder',
        recievers: [],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: localData.phoneNumber,
          firstName: localData.firstName,
          lastName: localData.lastName,
        },
        token: userData.token,
      };
      console.log('body non app user', JSON.stringify(body));

      socket.emit('ShareContacts', body, (response:any) => confirmSharedR(response, body));
    }
  };
  const confirmSharedR = (response: any,eventData:any) => {
    console.log('res', JSON.stringify(response));
    console.log('eventData', JSON.stringify(eventData));

    if (response.status) {
      showMessage(response.message);
      setReminder(eventData);
      dispatch(getProfileTimeline({userId: localData.businessUser.userId}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };
  const normalizeAlternateNumbers = (input: any): string[] => {
    if (!input) return [];

    if (Array.isArray(input)) return input;

    if (typeof input === 'string') {
      try {
        const parsed = JSON.parse(input);
        return Array.isArray(parsed) ? parsed : [input];
      } catch {
        return input.includes(',')
          ? input.split(',').map(i => i.trim())
          : [input];
      }
    }

    return [];
  };
 const handleFavouritePress = (phone: PhoneItem) => {
  const selectedNumber = phone.number;

  const normalizedAlternateNumbers = normalizeAlternateNumbers(
    localData?.alternateNumber ||
      localData?.businessUser?.alternateNumber,
  );

  const updatedData = {
    ...localData,
    defaultNumber: selectedNumber,
    alternateNumber: normalizedAlternateNumbers,
  };

  // UI updates
  setDefaultNumber(selectedNumber);
  setdialNumber(selectedNumber);

  // Native contact update (same as SavedContactProfile)
  if (updatedData.recordID && updatedData.rawContactId) {
    NativeModules.CallModule.updateContact(
      updatedData.recordID,
      updatedData.rawContactId,
      updatedData.firstName || updatedData.businessUser?.buisnessname,
      normalizedAlternateNumbers,
      updatedData,
      () => {
        dispatch({ type: UPDATE_DEFAULT_NUMBER, data: updatedData });
        showMessage('Default number updated');
      },
      () => {
        showMessage('Failed to update default number');
      },
    );
  } else {
    // business profile me native record nahi hota
    dispatch({ type: UPDATE_DEFAULT_NUMBER, data: updatedData });
    showMessage('Default number set');
  }
};

  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const name = localData?.firstName + ' ' + localData?.lastName;
    const triggerAtMillis =  convertToTimestamp(data.eventData.time); // 1 minute from now
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      dialNumber,
    );
    setRemindPop(false);
  };
const userDetails = React.useMemo(
  () => [
    {
      id: 'address',
      label: 'Address',
      value: officeAddress || '-',
      icon: <AddressIcon width={20} height={20} />,
    },
    {
      id: 'location',
      label: 'Location',
      value: currentCity?.address || '-',
      icon: <LocationIcon width={20} height={20} />,
      actionType: currentCity?.address ? 'visit' : undefined,
      actionIcon: currentCity?.address ? (
        <LocationIcon width={18} height={18} />
      ) : undefined,
    },
    {
      id: 'email',
      label: 'Email',
      value: email || '-',
      icon: <EmailIcon width={20} height={20} />,
      copyable: !!email,
    },
    {
      id: 'website',
      label: 'Website',
      value: website || '-',
      icon: <WebsiteIcon width={20} height={20} />,
      actionType: website ? 'visit' : undefined,
      actionIcon: website ? (
        <WebsiteIcon width={18} height={18} />
      ) : undefined,
    },
    {
      id: 'upi',
      label: 'UPI ID',
      value: upi || '-',
      icon: <UPIcon width={20} height={20} />,
      copyable: !!upi,
    },
    {
      id: 'gst',
      label: 'GSTIN',
      value: GSTIN || '-',
      icon: <GstIcon width={20} height={20} />,
      copyable: !!GSTIN,
    },
  ],
  [officeAddress, currentCity, email, website, upi, GSTIN],
);

const phoneNumbers = React.useMemo(() => {
  const numbers: any[] = [];

  if (phoneNumber) {
    numbers.push({
      id: 'primary',
      number: phoneNumber,
      isPrimary: true,
    });
  }

  return numbers;
}, [phoneNumber]);



  return (
    <>
      <ScrollView
        style={{flex: 1} }
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* <View style={[styles.bioDetailContainer, styles.desDetail]}>
          <Text
            style={[ styles.specialityText,]}>
            {speciality.trim()}{' '}
          </Text>
          {/* {localData.averageRating > 0 &&

          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:'2%',marginHorizontal:'5%'}}>
          <Pressable style={[styles.ratingContainer,{}]} 
                           onPress={() => navigation.navigate('ReviewsDetailScreen', { data:localData })}>
                  <Text style={[styles.rating,{paddingVertical:'2%',}]}>
                  {localData.averageRating.toFixed(1)}{" ★"}
                  </Text>
                  <Text style={styles.reviews}>({localData.ratingsCount})</Text>
                </Pressable>
              {localData.businessUser.distance && 
                <Pressable style={[styles.ratingContainer,{marginLeft:'5%'}]} >
                  <Text style={[styles.rating,{paddingVertical:'2%', backgroundColor:colors.color2,color:colors.pureBlack}]}>
                  {((localData.businessUser.distance / 1000).toFixed(2))}{' km away'}
                  </Text>
                 
                </Pressable>
                }
          </View>
             } */}
        {/* </View>  */}
        

        {/* {comingFrom !== 'MyBusinessProfile' && (
          <View style={styles.callOptionTabView}>
            <CallButton
              onCall={CallNumber}
              simInfo={simInfoList}
              callingSim={callingSim}
              onChangeSim={onChangeSim}
            />
            
            <Pressable
              style={styles.callTabView}
              onPress={() => setSelect(true)}>
              <CustomImage
                source={Icons.resend}
                style={styles.tabIcon}
                tintColor={colors.white}
              />
              <Text style={styles.tabLabel}>Call Note</Text>
            </Pressable>
            <Pressable style={styles.callTabView} onPress={() => setRemindPop(true)}>
                <CustomImage source={Icons.clock} style={styles.tabIcon} />
                <Text style={styles.tabLabel}>Remind me</Text>
              </Pressable>

            <Pressable
              style={styles.callTabView}
              onPress={() => onShareLocation()}>
              <CustomImage
                source={Icons.location}
                style={styles.locationIcon}
              />
              <Text style={styles.tabLabel}>Location</Text>
            </Pressable>
          </View>
        )} */}
        {/* =====================
   ABOUT BUSINESS
===================== */}
<View style={newStyles.containerAbout}>
  <Text style={newStyles.titleAbout}>About Business</Text>

  <Text style={newStyles.valueAbout}>
    {localData?.businessUser?.category ||
      localData?.businessUser?.description ||
      '-'}
  </Text>
</View>
        {/* Action Buttons Section */}
<View style={newStyles.containers}>
  <TouchableOpacity style={newStyles.card} onPress={CallNumber}>
    <CallerIcon width={20} height={20} />
    <Text style={newStyles.text}>Call</Text>
  </TouchableOpacity>

  <TouchableOpacity style={newStyles.card} onPress={() => setSelect(true)}>
    <CallerIcon width={20} height={20} />
    <Text style={newStyles.text}>Call Note</Text>
  </TouchableOpacity>

  <TouchableOpacity style={newStyles.card} onPress={() => setRemindPop(true)}>
    <ReminderIcon width={20} height={20} />
    <Text style={newStyles.text}>Remind me</Text>
  </TouchableOpacity>

  <TouchableOpacity style={newStyles.card} onPress={onShareLocation}>
    <LocationIcon width={20} height={20} />
    <Text style={newStyles.text}>Location</Text>
  </TouchableOpacity>
</View>


                {phoneNumbers.length > 0 && (
  <PhoneList
    phones={phoneNumbers}
    defaultNumber={defaultNumber}
    onCopy={item => {
      Clipboard.setString(item.number);
      showMessage('Number copied');
    }}
      onFavouritePress={handleFavouritePress}
  />
)}

        {localData?.profile ? (
          <>
 <PersonalDetails
  title="Business Details"
  details={userDetails}
  onCopy={item => {
    if (item.value) {
      Clipboard.setString(item.value);
      showMessage(`${item.label} copied`);
    }
  }}
  onActionPress={item => {
    if (item.actionType === 'visit' && item.value) {
      Linking.openURL(item.value);
    }
  }}
/>


          </>
        ) : (
          <View
            style={[
              mainStyle.container,
              mainStyle.screenContainer,
              {height: (matrics.screenHeight * 20) / 100},
            ]}>
            {isProfileDetailLoading && (
              <ActivityIndicator size={'large'} color={colors.baseBlack} />
            )}
          </View>
        )}



        {comingFrom === 'myContact' && editable && (
          <View style={{flex: 1, justifyContent: 'flex-end'}}>
            <Button
              title={'Save Changes'}
              buttonExtStyle={styles.callHistoryBtn}
              titleExtStyle={styles.callHistoryLabel}
              onPress={onSaveChanges}
            />
          </View>
        )}

        {editable && (
          <>
            <View style={{flex: 1, justifyContent: 'flex-end'}}>
              <Button
                title={'Save Changes'}
                buttonExtStyle={styles.callHistoryBtn}
                titleExtStyle={styles.callHistoryLabel}
                onPress={onSaveChanges}
              />
            </View>
          </>
        )}
      </ScrollView>

      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <CompleteGooglePlace
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
      <CallNote
        isOpen={select}
        onClosed={() => setSelect(false)}
        onPress={(note: any, type: any) => onSendCallNote(note, type)}
      />
    </>
  );
};



const newStyles = StyleSheet.create({
  container: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    marginBottom: 12,
    color: colors.pureBlack,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_eee,
  },
  // icon: {
  //   marginRight: 12,
  // },
  textWrapper: {
    flex: 1,
  },
  label: {
    fontSize: fontSize.font13,
    color: Colors.f5,
    fontFamily: fontType.NunitoRegular,
  },
  value: {
    fontSize: fontSize.font14,
    color: colors.pureBlack,
    fontFamily: fontType.NunitoSemiBold,
    marginTop: 2,
  },
  link: {
    color: Colors.hex_35628f,
    textDecorationLine: 'underline',
  },
  copy: {
    fontSize: fontSize.font13,
    color: Colors.hex_35628f,
    fontFamily: fontType.NunitoSemiBold,
  },
  






  /* =========================
     OPTIONAL VARIANTS (if needed later)
  ========================== */

  cardPrimary: {
    borderColor: colors.color2,
  },

  cardDanger: {
    borderColor: Colors.hex_ff4d4d,
  },
  containers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  card: {
    width: '48%', // 2-column layout
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.grayDark,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: Colors.hex_2E2E2E,
    marginRight: 10,
  },
  text: {
    fontSize: fontSize.font14,
    fontWeight: '500',
    color: Colors.hex_2E2E2E,
    fontFamily: fontType.Manrope,
    marginLeft: 15,
  },
    containerAbout: {
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
  },

  titleAbout: {
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.Manrope,
    marginBottom: 4,
  },

  valueAbout: {
    fontSize: fontSize.font16,
    color: Colors.hex_2E2E2E,
    fontFamily: fontType.Manrope,
    fontWeight: '600',
  },
  
});
export default BusinessProfileTab;

