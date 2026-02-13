// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';
// import PhoneSection from '../profileComponents/PhoneSection';
// import PersonalDetails, {
//   DetailItem,
// } from '../profileComponents/PersonalDetails';

// interface ProfileSectionProps {
//   aboutBusiness?: string;
//   phoneNumber: string;
//   details: DetailItem[];
//   onAboutSubmit?: (value: string) => void;
//   onAboutReset?: () => void;
//   onCopyDetail?: (item: DetailItem) => void;
//   onCopyPhone?: (phoneNumber: string) => void;
// }

// const ProfileSection: React.FC<ProfileSectionProps> = ({
//   aboutBusiness = '',
//   phoneNumber,
//   details,
//   onAboutSubmit,
//   onAboutReset,
//   onCopyDetail,
//   onCopyPhone,
// }) => {
//   const [about, setAbout] = useState(aboutBusiness);

//   return (
//     <View style={styles.container}>
//       {/* About Business */}
//       <Text style={styles.sectionTitle}>About Business</Text>
//       <View style={styles.aboutContainer}>
//         <TextInput
//           style={styles.textInput}
//           placeholder="Art & Entertainment Studio"
//           placeholderTextColor={Colors.hex_999}
//           value={about}
//           onChangeText={setAbout}
//         />
//         <View style={styles.buttonRow}>
//           <TouchableOpacity style={styles.resetButton} onPress={onAboutReset}>
//             <Text style={styles.resetText}>Reset</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.submitButton}
//             onPress={() => onAboutSubmit?.(about)}>
//             <Text style={styles.submitText}>Submit</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Phone Section */}
//       <PhoneSection phoneNumber={phoneNumber} onCopy={onCopyPhone} />

//       {/* Business Details */}
//       <PersonalDetails
//         title="Business Details"
//         details={details}
//         onCopy={onCopyDetail}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     // paddingHorizontal: 16,
//     marginTop: 10,
//   },
//   sectionTitle: {
//     fontWeight: '500',
//     fontSize: fontSize.font16,
//     color: Colors.hex_7A7A7A,
//     marginBottom: 10,
//     paddingHorizontal: 16,
//     fontFamily: fontType.Manrope,
//   },
//   aboutContainer: {
//     backgroundColor: Colors.f5,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: Colors.hex_eee,
//     padding: 10,
//     marginBottom: 16,
//     shadowColor: Colors.hex_000,
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 1,
//     marginHorizontal: 16,
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: Colors.hex_999999,
//     borderRadius: 10,
//     padding: 20,
//     fontSize: fontSize.font15,
//     color: Colors.hex_3D3D3D,
//     marginBottom: 12,
//     backgroundColor: Colors.white,
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 10,
//   },
//   resetButton: {
//     flex: 1,
//     backgroundColor: Colors.hex_fff,
//     borderWidth: 1,
//     borderColor: Colors.hex_3D3D3D,
//     borderRadius: 12,
//     paddingVertical: 10,
//     alignItems: 'center',
//   },
//   submitButton: {
//     flex: 1,
//     backgroundColor: Colors.hex_3D3D3D,
//     borderRadius: 12,
//     paddingVertical: 10,
//     alignItems: 'center',
//   },
//   resetText: {
//     fontSize: fontSize.font16,
//     fontWeight: '500',
//     color: Colors.hex_2E2E2E,
//   },
//   submitText: {
//     fontSize: fontSize.font16,
//     fontWeight: '500',
//     color: Colors.hex_fff,
//   },
// });

// export default ProfileSection;

import React, {useEffect, useState, useMemo} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Platform,
  NativeModules,
  Linking,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {colors} from '../../../../Theme';
import mainStyle from '../../../../Theme/Styles';

// --- Redux & Utils ---
import {useDispatch, useSelector} from 'react-redux';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  checkEmail,
  convertToTimestamp,
  getSIMInfo,
  showMessage,
} from '../../../../Utils';
import {getProfileTimeline, updateLoaderStatus} from '../../../../Redux/Actions/UserAction';
import socket from '../../../../Utils/socket';
import {useNavigation} from '@react-navigation/native';

// --- Components ---
import CompleteGooglePlace from '../../../../Component/CompleteGooglePlace';
import CallNote from '../../../../Component/CallNote';
import ReminderModal from '../../../../Component/ReminderModal';
import PhoneList, { PhoneItem } from '../profileComponents/PhoneList'; 
import PersonalDetails, { DetailItem } from '../profileComponents/PersonalDetails'; 

// --- Requested Icons ---
import EmailIcon from '../../../../Assets/icn/EmailIcon.svg';
import WebsiteIcon from '../../../../Assets/icn/WebsiteIcon.svg';
import AddressIcon from '../../../../Assets/icn/AddressIcon.svg';
import LocationIcon from '../../../../Assets/icn/LocationIcon.svg';
import UPIcon from '../../../../Assets/icn/UpiIcon.svg';
import GstIcon from '../../../../Assets/icn/GstIcon.svg';
import VisitIcon from '../../../../Assets/icn/VisitIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const BusinessProfileTab = (props: any) => {
  const {localData, editable, onSave, comingFrom,scrollEnabled} = props;
  const navigation: any = useNavigation();
  const [select, setSelect] = useState(false);
  const [profileData, setProfileData] = useState(localData.businessUser);
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  
  const {AlarmModule} = NativeModules;
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const isProfileDetailLoading = useSelector(
    (state: any) => state.user.isProfileDetailLoading,
  );

  // --- State Initialization ---
  const [currentCity, setCurrentCity] = useState(
    localData.businessUser.location || 
    localData.businessUser.currentCity || 
    localData.currentCity || 
    "-"
  );
  
  const [website, setWebsite] = useState(localData?.businessUser?.website || "");
  const [email, setEmail] = useState(localData?.businessUser?.officeEmailId || localData?.emailId || ""); 
  const [upi, setUpi] = useState(localData?.businessUser?.upiId || "");
  const [phoneNumber, setPhoneNumber] = useState(
    localData?.businessUser?.officeContactNumber || localData?.phoneNumber || ""
  );
  
  const [aboutText, setAboutText] = useState(
    localData?.businessUser?.description || ""
  );
  
  const [dialNumber] = useState(localData?.businessUser?.officeContactNumber);
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [officeAddress, setOfficeAddress] = useState(
    localData?.businessUser?.officeAddress || ""
  );
  const [ifscCode] = useState(localData?.ifscCode || "");
  const [accountNumber] = useState(
    localData?.businessUser?.accountNumber || "",
  );
  const [GSTIN, setGSTIN] = useState(localData?.businessUser?.gstIn || "");
  const [remindPop, setRemindPop] = useState(false);

  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);

  useEffect(() => {
    if(localData?.businessUser) {
        setAboutText(localData.businessUser.description || ""); 
        setWebsite(localData.businessUser.website || "");
        setGSTIN(localData.businessUser.gstIn || "");
        setOfficeAddress(localData.businessUser.officeAddress || "");
        setUpi(localData.businessUser.upiId || "");
        setEmail(localData.businessUser.officeEmailId || localData.emailId || "");
        setCurrentCity(localData.businessUser.location || localData.businessUser.currentCity || localData.currentCity || "");
    }
  }, [localData]);


  const onCopyText = (text: string) => {
    if(!text || text === '-') return;
    Clipboard.setString(text);
    showMessage('Text Copied to Clipboard');
  };

  const changeCity = (type: string) => {
    if (comingFrom === 'MyBusinessProfile' && editable) {
      setCityType(type);
      setCityModal(true);
    } else {
      openLocationInMaps(currentCity);
    }
  };

  const openLocationInMaps = (currentCity: any) => {
    if(!currentCity || currentCity === '-') return;
    const label = typeof currentCity === 'object' ? (currentCity.address || currentCity.cityName) : currentCity;
    const query = typeof currentCity === 'object' && currentCity.coordinates 
      ? `${currentCity.coordinates[1]},${currentCity.coordinates[0]}` 
      : label;

    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

    Linking.openURL(url).catch(err =>
      console.error('Error opening Google Maps', err),
    );
  };
  const openWebsite = (url: string) => {
    if(!url || url === '-') return;
    let targetUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        targetUrl = 'https://' + url;
    }
    Linking.openURL(targetUrl).catch(err => 
        console.error("Couldn't load page", err)
    );
  };

  const onSelectCity = (details: any) => {
    setCityModal(false);
    if (cityType === 'current') {
      let obj = {
        address: details.formatted_address,
        cityName: details.formatted_address, 
        coordinates: [
          details.geometry.location.lng,
          details.geometry.location.lat,
        ],
      };
      setCurrentCity(obj);
    }
  };

  const onSaveChanges = (forceUpdate?: boolean) => {
    if (!editable && !forceUpdate) return;

    let data = {
      officeEmailId: email,
      upiId: upi,
      officeContactNumber: phoneNumber,
      accountNumber: accountNumber,
      officeAddress: officeAddress,
      ifscCode: ifscCode,
      website: website,
      gstIn: GSTIN,
      location: currentCity,
      description: aboutText,
    };

    if (email && !checkEmail(email)) {
      showMessage('Check your Email ');
    } else {
      onSave(data);
    }
  };

  const confirmSharedR = (response: any, eventData: any) => {
    if (response.status) {
      showMessage(response.message);
      setReminder(eventData);
      if(localData.businessUser.userId) dispatch(getProfileTimeline({userId: localData.businessUser.userId}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };

  const setReminder = (data: any) => {
    const name = localData?.firstName + ' ' + localData?.lastName;
    const triggerAtMillis = convertToTimestamp(data.eventData.time);
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      dialNumber,
    );
    setRemindPop(false);
  };

  const sendReminder = (note: any, time: any) => {
     if (!socket.connected) { showMessage('Oops, Socket not connected'); return; }
     const body = { type: 'reminder', recievers: localData.businessUser.userId ? [localData.businessUser.userId] : [], eventData: { callnote: note, time: time, phoneNumber: localData.phoneNumber, firstName: localData.firstName, lastName: localData.lastName }, token: userData.token };
     socket.emit('ShareContacts', body, (response: any) => confirmSharedR(response, body));
  };

  const onSendCallNote = (callnote: string, type: string) => {
     if (!socket.connected) { showMessage('Oops, Socket not connected'); return; }
     // ... logic
  };

  const phoneData: PhoneItem[] = useMemo(() => ([
    {
      id: '1',
      number: phoneNumber,
      isPrimary: true,
    }
  ]), [phoneNumber]);

  const handlePhoneChange = (phones: PhoneItem[]) => {
    if (phones.length > 0) {
      setPhoneNumber(phones[0].number);
    }
  };

  const businessDetailsData: DetailItem[] = useMemo(() => ([
    {
      id: 'address',
      label: 'Address',
      value: officeAddress,
      icon: <AddressIcon width={22} height={22} />,
    },
    {
      id: 'location',
      label: 'Location',
      value: currentCity,
      isAddress: true,
      icon: <LocationIcon width={22} height={22} />,
      onPress: () => openLocationInMaps(currentCity),
    },
    {
      id: 'upiId',
      label: 'UPI Id',
      value: upi,
      copyable: true,
      icon: <UPIcon width={22} height={22} />,
    },
    {
      id: 'email',
      label: 'Email Id',
      value: email,
      copyable: true,
      icon: <EmailIcon width={22} height={22} />,
    },
    {
      id: 'website',
      label: 'Website',
      value: website,
      icon: <WebsiteIcon width={22} height={22} />,
      actionIcon: <VisitIcon width={22} height={22} />,
      onPress: () => openWebsite(website), // Click text
    },
    {
      id: 'gstIn',
      label: 'GSTIN',
      value: GSTIN,
      icon: <GstIcon width={22} height={22} />,
    },
  ]), [officeAddress, currentCity, upi, email, website, GSTIN]);

  const handleDetailChange = (id: string, text: string) => {
    switch (id) {
      case 'address': setOfficeAddress(text); break;
      case 'upiId': setUpi(text); break;
      case 'email': setEmail(text); break;
      case 'website': setWebsite(text); break;
      case 'gstIn': setGSTIN(text); break;
    }
  };

  const handleDetailAction = (item: DetailItem) => {
    if (item.id === 'location') {
      changeCity('current');
    }
  };

  return (
    <>
      <ScrollView
        style={mainStyle.screenContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        // contentContainerStyle={{paddingBottom:20 }}
        contentContainerStyle={{paddingBottom: 20 }}
        scrollEnabled={scrollEnabled !== false}
        nestedScrollEnabled={true}>
        
        {/* --- SECTION 1: ABOUT BUSINESS --- */}
        <View style={localStyles.sectionContainer}>
          <Text style={localStyles.sectionTitle}>About Business</Text>
          
          {/* ✅ WRAPPER: Grey background container */}
          <View style={localStyles.grayWrapper}>
            
            {/* Input Box: White background with border */}
         {editable ? (
                <TextInput
                  style={localStyles.whiteInputBox}
                  value={aboutText} 
                  editable={true} 
                  multiline={true}
                  onChangeText={setAboutText}
                  placeholder={"Enter business details or speciality"}
                  placeholderTextColor={Colors.hex_999}
                />
            ) : (
                <View style={[localStyles.whiteInputBox, { justifyContent: 'center' }]}>
                    <Text style={localStyles.readOnlyText}>
                        {aboutText && aboutText.length > 0 ? aboutText : "No description added."}
                    </Text>
                </View>
            )}

            {/* Buttons inside the grey wrapper */}
            {/* <View style={localStyles.buttonRow}> */}
              {/* <TouchableOpacity 
                style={localStyles.resetBtn} 
                onPress={() => {
                    setAboutText(localData?.businessUser?.description || '');
                }}>
                <Text style={localStyles.resetBtnText}>Reset</Text>
              </TouchableOpacity> */}
              
              {/* <TouchableOpacity 
                style={localStyles.submitBtn} 
                onPress={() => onSaveChanges(true)}> 
                <Text style={localStyles.submitBtnText}>Submit</Text>
              </TouchableOpacity> */}
            {/* </View> */}

          </View>
        </View>

        {/* --- SECTION 2: PHONE LIST --- */}
        <PhoneList
          title="Phone"
          phones={phoneData}
          editable={editable}
          onChange={handlePhoneChange}
          onCopy={(item) => onCopyText(item.number)}
          showFavourite={false} 
        />

        {/* --- SECTION 3: BUSINESS DETAILS --- */}
        <PersonalDetails
          title="Business Details"
          details={businessDetailsData}
          editable={editable}
          onChangeText={handleDetailChange}
          onActionPress={handleDetailAction}
          onCopy={(item) => onCopyText(typeof item.value === 'string' ? item.value : '')}
        />

        {/* Loading State */}
        {isProfileDetailLoading && (
          <ActivityIndicator size={'large'} color={colors.baseBlack} style={{marginTop: 20}} />
        )}

        {/* Global Save Changes Button */}
        {editable && (
          <View style={localStyles.saveButtonContainer}>
            <TouchableOpacity 
              style={localStyles.saveButton} 
              onPress={() => onSaveChanges(false)}
              activeOpacity={0.8}
            >
              <Text style={localStyles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>

      {/* --- MODALS --- */}
      <CompleteGooglePlace
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <CallNote
        isOpen={select}
        onClosed={() => setSelect(false)}
        onPress={(note: any, type: any) => onSendCallNote(note, type)}
      />
    </>
  );
};

export default BusinessProfileTab;

const localStyles = StyleSheet.create({
  sectionContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    marginBottom: 10,
    fontFamily: fontType.manrope_medium,
  },
  // ✅ New Container Style for #F5F5F5 background
  grayWrapper: {
    backgroundColor: Colors.f5,
    borderRadius: 20,
    padding: 16,
  },
  // ✅ New Style for the white input box inside
  whiteInputBox: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.hex_999,
    padding: 15,
    minHeight: 60,
    fontSize: fontSize.font15,
    color: Colors.hex_333,
    fontWeight: '400',
    textAlignVertical: 'top',
    fontFamily: fontType.manrope_regular,
    marginBottom: 15, // Space between input and buttons
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  readOnlyText: {
    fontSize: fontSize.font15,
    color: Colors.hex_333,
    fontFamily: fontType.manrope_regular,
    lineHeight: 22,
  },
  resetBtn: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_333,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  resetBtnText: {
    color: Colors.hex_333,
    fontSize: fontSize.font16,
    fontWeight: '600',
    fontFamily: fontType.manrope_semibold,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: Colors.hex_333,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  submitBtnText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '600',
    fontFamily: fontType.manrope_semibold,
  },
  saveButtonContainer: {
    paddingHorizontal: 16,
    marginTop: 30,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: Colors.hex_333, 
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '700',
    fontFamily: fontType.manrope_bold,
  },
});