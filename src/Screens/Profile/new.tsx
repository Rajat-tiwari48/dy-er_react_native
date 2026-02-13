import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Platform,
  NativeModules,
  BackHandler,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImageCropPicker from 'react-native-image-crop-picker';
import Clipboard from '@react-native-clipboard/clipboard';

// --- IMPORTS ---
import { Icons, colors, url } from '../../Theme'; 
import { showMessage, normalizePhoneNumber, bloodGroups } from '../../Utils'; 
import {
  addFavourite,
  updateLoaderStatus,
} from '../../Redux/Actions/UserAction';
import {
  checkContactInLocalDBNum,
  addContactToDB,
  getContactInLocalDBWithNumber
} from '../../LocalDB/ContactDB';
import { GET_USER_DETAIL_SUCCESS, SET_CONTACTS, UPDATE_PROFILE_NUMBER } from '../../Redux/Constants';
import socket from '../../Utils/socket';


// --- UI COMPONENTS ---
import HeaderBack from './NewProfile/components/HeaderBack';
import ProfileHeader from './NewProfile/profileComponents/ProfileHeader';
import PersonalDetails from '../Profile/NewProfile/profileComponents/PersonalDetails';
import PhoneList from '../../Screens/Profile/NewProfile/profileComponents/PhoneList';
import ReminderModal from '../../Component/ReminderModal';
import SpamAlert from '../../Component/PopUp/SpamAlert';
import BlockAlert from '../../Component/PopUp/BlockAlert';
import DeleteAlert from '../../Component/PopUp/DeleteAlert';
import BottomSheet from '../../Component/BottomSheet';
import CompleteGooglePlace from '../../Component/CompleteGooglePlace';
import TimelineTab from './NewProfile/components/MessageChatComponent';

// --- ICONS ---
import LocationIcon from '../../Assets/icn/LocationIcon.svg';
import HomeIcon from '../../Assets/icn/HomeIcon.svg';
import BloodIcon from '../../Assets/icn/BloodGroupIcon.svg';
import EmailIcon from '../../Assets/icn/EditMailIcon.svg';
import UpiIcon from '../../Assets/icn/UpiIcon.svg';
import CallerIcon from '../../Assets/icn/caller.svg';
import CallHistoryIcon from '../../Assets/icn/CallHistoryIcon.svg';
import LikeIcon from '../../Assets/icn/LikeIcon.svg';
import LikeIconFilled from '../../Assets/icn/LikeIconFilled.svg';
import ReminderIcon from '../../Assets/icn/reminderIcon.svg';
import ContactGroupIcon from '../../Assets/icn/ContactGroupIcon.svg';
import MessageIcon from '../../Assets/icn/MessageIcon.svg';
import ShareIcon from '../../Assets/icn/ShareIcon.svg';
import SpamIcon from '../../Assets/icn/SpamIcon.svg';
import BlockIcon from '../../Assets/icn/BlockIcon.svg';
import DeleteIcon from '../../Assets/icn/DeleteIcon1.svg';
import EditEmailIcon from '../../Assets/icn/EditMailIcon.svg';
import { useProfileActions } from './useProfileActions';
import Colors from "../../Theme/Colors";
import { fontSize, fontType } from "../../Theme/Fonts";

const { DemoClass } = NativeModules;

const SavedContactProfile = (props: any) => {
  const { navigation } = props;
  const { data, timeline = false, comingFrom } = props.route.params;
  const dispatch = useDispatch();

  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const rawGroupNames = useSelector((state: any) => state.deviceData.groupNames);

  const groupNames = Array.isArray(rawGroupNames) && rawGroupNames.length > 0 
    ? rawGroupNames 
    : [{id: 1, name: 'Public'}, {id: 2, name: 'Friends'}, {id: 3, name: 'Family'}, {id: 4, name: 'Work'}];

  // --- DETERMINING USER TYPE ---
  // If 'isDylrUser' is explicitly passed OR if profileDetail has a valid status, treat as Dylr User.
  const isDylrUser = data?.isDylrUser || (profileDetail?.userStatus && profileDetail.userStatus !== 'fail');

  // --- STATE INITIALIZATION ---
  const [data2, setData2] = useState(data);
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(false);


  // Helper to resolve name from various possible sources
const resolveName = (obj: any) => {
     if (!obj) return '';

     // 1. Priority: Explicit Names passed from List
     if (obj.name && obj.name !== obj.phoneNumber && obj.name.trim().length > 0) return obj.name;
     if (obj.displayName && obj.displayName !== obj.phoneNumber && obj.displayName.trim().length > 0) return obj.displayName;

     // 2. Priority: DB Logic (FirstName + LastName)
     // This matches your 'getNameforContact' logic:
     if (obj.firstName && obj.firstName.length > 0) {
        if (obj.lastName && obj.lastName.length > 0) {
            return (obj.firstName + ' ' + obj.lastName).trim();
        } else {
            return obj.firstName.trim();
        }
     }

     // 3. Fallbacks for Native Contacts (iOS/Android)
     if (obj.givenName) return (obj.givenName + ' ' + (obj.familyName || '')).trim();

     return '';
  };
  

  const [username, setUsername] = useState(() => resolveName(data));
  const [designation, setDesignation] = useState(profileDetail?.designation || data?.designation || '');
  const [company, setCompany] = useState(profileDetail?.company || data?.company || '');
  const [profile, setProfile] = useState(data?.profile ? `${url.ImageURL}${data.profile}` : null);

  const [emailId, setEmailId] = useState(data?.emailId || '');
  const [upiId, setUpiId] = useState(data?.upiId || '');
  const [bloodGroup, setBloodGroup] = useState(data?.bloodGroup || '');
  
  const [selectedGroup, setSelectedGroup] = useState(() => {
      if(data?.groups) {
         try {
            return Array.isArray(data.groups) ? data.groups[0] : (typeof data.groups === 'string' ? JSON.parse(data.groups)[0] : { id: 1, name: 'Public' });
         } catch(e) { return { id: 1, name: 'Public' }; }
      }
      return { id: 1, name: 'Public' };
  });

  const [currentCity, setCurrentCity] = useState(data?.currentCity || { cityName: '', latitude: '', longitude: '' });
  const [homeCity, setHomeCity] = useState(data?.homeCity || { cityName: '', latitude: '', longitude: '' });
  const [dialNumber, setDialNumber] = useState<string | null>(null);
  
  // Modals & Popups
  const [showBloodModal, setBloodModal] = useState(false);
  const [showGroupModal, setGroupModal] = useState(false);
  const [showCityModal, setCityModal] = useState(false);
  const [cityType, setCityType] = useState('current');

  const [remindPop, setRemindPop] = useState(false);
  const [showSpam, setShowSpam] = useState(false);
  const [showBlock, setShowBlock] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [spamButtonType, setSpamButtonType] = useState<'spam' | 'unspam'>(
    'spam',
  );

  const [blockButtonType, setBlockButtonType] = useState<'block' | 'unblock'>(
    'block',
  );
  // --- LIFECYCLE ---

 useEffect(() => {
    if (!socket.connected) socket.connect();
    
    const phoneNumber = data.phoneNumber || data.defaultNumber;
    setDialNumber(String(phoneNumber));

    // A. PERFORM DB LOOKUP USING PHONE NUMBER
    // This replicates the logic from your 'getNameforContact' function
    let dbData = null;
    
    // Try exact match
    dbData = getContactInLocalDBWithNumber(phoneNumber);
    
    // Try normalized match if exact failed
    if (!dbData) {
        const normalized = normalizePhoneNumber(phoneNumber);
        dbData = getContactInLocalDBWithNumber(normalized);
        if(!dbData) dbData = getContactInLocalDBWithNumber(`+91${normalized}`);
        if(!dbData) dbData = getContactInLocalDBWithNumber(`0${normalized}`);
    }

    if (dbData) {
        // --- CASE 1: FOUND IN DB (Saved Contact) ---
        setSaved(true);
        setEditable(false);
        setData2(dbData); // Update local data with DB data

        // Set Name exactly like your list logic
        if (dbData.firstName && dbData.firstName.length > 0) {
            const fullName = dbData.lastName 
                ? dbData.firstName + ' ' + dbData.lastName 
                : dbData.firstName;
            setUsername(fullName.trim());
        } else {
            setUsername(dbData.name || '');
        }

        // Set other fields from DB
        setDesignation(dbData.designation || '');
        setCompany(dbData.company || '');
        setEmailId(dbData.emailId || '');
        setUpiId(dbData.upiId || '');
        setBloodGroup(dbData.bloodGroup || '');
        if(dbData.profile) setProfile(`${url.ImageURL}${dbData.profile}`);
        if(dbData.homeCity) setHomeCity(dbData.homeCity);
        if(dbData.currentCity) setCurrentCity(dbData.currentCity);
        if(dbData.groups) {
             try {
                const g = JSON.parse(dbData.groups);
                setSelectedGroup(Array.isArray(g) ? g[0] : g);
             } catch(e){}
        }

    } else {
        // --- CASE 2: NOT IN DB (Unsaved) ---
        setSaved(false);
        setEditable(true); // Open in Edit Mode
        
        // If passed data has a name (e.g. from Truecaller/Server), use it as initial value
        if (data.name && data.name !== phoneNumber) {
            setUsername(data.name);
        } else if (data.firstName) {
            setUsername((data.firstName + ' ' + (data.lastName || '')).trim());
        }

        // If Dylr User, pre-fill from params
        if (isDylrUser) {
             setDesignation(data.designation || '');
             setCompany(data.company || '');
             // ... other dylr fields
        }
    }

    // Dispatch Redux action just to keep store in sync, but we rely on local state
    dispatch({ type: GET_USER_DETAIL_SUCCESS, data: data });

  }, []);
  // Sync Name if Data2 updates
 useEffect(() => {
     const newName = resolveName(data2);
     if (newName && newName.length > 0 && newName !== username) {
         setUsername(newName);
     }
  }, [data2]);

  // --- DATA SYNC ---
useEffect(() => {
    if (isDylrUser && profileDetail && Object.keys(profileDetail).length > 0) {
      setData2(prev => ({ ...prev, ...profileDetail }));
      
      const newName = resolveName(profileDetail);
      if (newName) setUsername(newName);

      if (!designation) setDesignation(profileDetail.designation || '');
      if (!company) setCompany(profileDetail.company || '');
      if (profileDetail.userStatus) setData2(prev => ({...prev, userStatus: profileDetail.userStatus}));
    }
  }, [profileDetail, isDylrUser]);

  const actions = useProfileActions(data2, dialNumber, navigation);

  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data.phoneNumber || data.defaultNumber);
    if (!normalizedNumber) return false;
    if (checkContactInLocalDBNum(normalizedNumber)) return true;
    if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) return true;
    if (checkContactInLocalDBNum(`0${normalizedNumber}`)) return true;
    return false;
  };

  const getSafeImageSource = (img?: any) => {
    if (typeof img === 'number') return img;
    if (typeof img === 'string' && img.length > 0) {
       if (img.startsWith('http') || img.startsWith('file') || img.startsWith('/')) {
         return { uri: img };
       }
    }
    return require('../../Assets/Images/dummy1.png');
  };

  const openGallery = () => {
    if (!isEditable) return;
    ImageCropPicker.openPicker({ mediaType: 'photo', cropping: true, freeStyleCropEnabled: true })
      .then(image => setProfile(image.path));
  };

    console.log("data2", data2);

console.log("data", data);

  let numbr = checkAllNumbersInDB(data.phoneNumber);
    let datah = getContactInLocalDBWithNumber(numbr);
    console.log("datah", datah);
  

  const handleBackPress = () => {
      if (comingFrom === 'recentscreen' && props.route.params?.onGoBack) {
        props.route.params.onGoBack();
      }
      navigation.goBack();
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
        handleBackPress();
        return true;
    });
    return () => backHandler.remove();
  }, []);

  // --- MODAL HANDLERS ---
  const changeCity = (type: string) => {
    if (isEditable) {
      setCityType(type);
      setCityModal(true);
    }
  };

  const onSelectCity = (details: any) => {
    setCityModal(false);
    let obj = {
      cityName: details.formatted_address || details.name,
      longitude: details.geometry.location.lng,
      latitude: details.geometry.location.lat,
    };
    if (cityType === 'current') setCurrentCity(obj);
    else setHomeCity(obj);
  };

  const onSelectBlood = (item: any) => {
    setBloodModal(false);
    setBloodGroup(item.name);
  };

  const onSelectGroup = (item: any) => {
    setGroupModal(false);
    setSelectedGroup(item);
  };

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    showMessage('Copied');
  };

  // --- SAVE LOGIC ---
  const onSaveOrUpdate = () => {
    if (!username || username.length === 0) {
      showMessage('Please enter name');
      return;
    }
    dispatch(updateLoaderStatus(true));

    const nameParts = username.split(' ');
    const fName = nameParts[0];
    const lName = nameParts.slice(1).join(' ') || '';
    
    let array2 = [];
    if(dialNumber) array2.push(dialNumber);
    else if(data2.phoneNumber) array2.push(data2.phoneNumber);

    const newContact = {
      ...data2,
      firstName: fName,
      lastName: lName,
      name: username,
      displayName: username,
      phoneNumber: dialNumber || data2.phoneNumber || '',
      alternateNumber: array2,
      designation: designation,
      company: company,
      emailId: emailId,
      upiId: upiId,
      bloodGroup: bloodGroup,
      currentCity: currentCity,
      homeCity: homeCity,
      profile: profile || '',
      isFavourite: false,
      groups: JSON.stringify([selectedGroup]),
      userId: data2.userId || '',
      recordID: data2.recordID || Date.now().toString(),
      isDylrUser: isDylrUser // Store this flag if needed
    };

    if (isSaved) {
         // --- UPDATE EXISTING ---
         if(NativeModules.CallModule.updateContact) {
             NativeModules.CallModule.updateContact(
                newContact.recordID,
                newContact.rawContactId || '',
                username,
                array2,
                newContact,
                (success: any) => {
                      dispatch({type: UPDATE_PROFILE_NUMBER, data: newContact});
                      addContactToDB(newContact);
                      showMessage('Contact Updated');
                      setData2(newContact);
                      setEditable(false);
                      dispatch(updateLoaderStatus(false));
                },
                (err: any) => {
                    console.error(err);
                    dispatch(updateLoaderStatus(false));
                }
             );
         }
    } else {
         // --- SAVE NEW ---
         NativeModules.CallModule.createContact(
            username,
            array2,
            newContact,
            (success: any) => {
                addContactToDB(newContact); 
                const updatedContacts = [...contactData, newContact].sort((a, b) =>
                    (a.firstName || '').localeCompare(b.firstName || ''),
                );
                dispatch({ type: SET_CONTACTS, data: updatedContacts });
                showMessage('Contact Saved Successfully');
                setSaved(true);
                setEditable(false);
                setData2(newContact);
                dispatch(updateLoaderStatus(false));
            },
            (err: any) => {
                console.error(err);
                showMessage('Failed to save contact.');
                dispatch(updateLoaderStatus(false));
            }
         );
    }
  };

  const onCall = () => {
      if (Platform.OS === 'android') DemoClass.MakeACall(String(dialNumber), '0');
      else Linking.openURL(`tel:${dialNumber}`);
  };

  const shareContact = () => {
    navigation.navigate('SelectContact', { data: data2, comingFrom: 'profile' });
  };

  const addToFavourite = () => {
    dispatch(addFavourite(profileDetail));
  };

  const phoneNumbers: PhoneItem[] = (Array.isArray(data2?.alternateNumber) ? data2.alternateNumber : [data2?.phoneNumber]).filter(n=>n).map((num, index) => ({
    id: `${index}`,
    number: num,
  }));

  if (timeline) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
        <TimelineTab localData={data2} comingFrom="CompleteProfile" />
      </SafeAreaView>
    );
  }

  // --- RENDER HELPERS ---

  // Determine if we should show secondary fields (Company/Designation)
  // If user is saved OR is a Dylr user -> Show
  // If user is unsaved AND not a Dylr user -> Hide
  const shouldShowDetails = isSaved || isDylrUser;

  return (
    <SafeAreaView style={newStyles.container}>
      <View style={{flex:1}}>
        <HeaderBack
          title={isSaved ? "User Profile" : "Add Contact"}
          backgroundColor={Colors.f5}
          color={Colors.hex_292929}
          // height={72}
          onBackPress={handleBackPress}
        />

        <ScrollView 
            style={newStyles.scrollView} 
            contentContainerStyle={{paddingBottom: 100}} 
            keyboardShouldPersistTaps="handled"
        >
           <ProfileHeader
            avatarSource={getSafeImageSource(profile)}
            name={username}
            subtitle={designation && company ? `${designation} at ${company}` : designation || company || ''}
            isEditing={isEditable}
            onEditToggle={() => {
                if(isSaved) setEditable(!isEditable);
            }}
            onAvatarPress={openGallery}
            
            namePlaceholder="Enter Name Here"
            designationPlaceholder="Designation"
            companyPlaceholder="Organization"

            // LOGIC: If unsaved non-Dylr user, pass null to hide input fields in Header
            designationValue={shouldShowDetails ? designation : null}
            companyValue={shouldShowDetails ? company : null}

            onNameChange={(val) => setUsername(val)}
            onDesignationChange={(val) => setDesignation(val)}
            onCompanyChange={(val) => setCompany(val)}

            icons={!isEditable ? [
              { key: 'like', Icon: profileDetail?.isFavourite ? LikeIconFilled : LikeIcon, onPress: addToFavourite },
              { key: 'share', Icon: ShareIcon, onPress: shareContact },
              { key: 'message', Icon: MessageIcon, onPress: () => navigation.setParams({ timeline: true }) },
            ] : []} 
          />

          {!isEditable && (
             <View style={newStyles.containerstatus}>
               <Text style={newStyles.label}>Status</Text>
               <Text style={newStyles.value}>
                 {profileDetail?.userStatus || data2?.userStatus || (isDylrUser ? "Available" : "Not a Dyler User")}
               </Text>
             </View>
          )}

          {!isEditable && (
            <View style={newStyles.containers}>
              <TouchableOpacity style={newStyles.card} onPress={onCall}>
                <CallerIcon width={20} height={20} />
                <Text style={newStyles.text}>Call</Text>
              </TouchableOpacity>
              <TouchableOpacity style={newStyles.card} onPress={() => navigation.navigate('CallHistory', { data: { filter: { phoneNumbers: dialNumber } } })}>
                <CallHistoryIcon width={20} height={20} />
                <Text style={newStyles.text}>History</Text>
              </TouchableOpacity>
              <TouchableOpacity style={newStyles.card} onPress={() => setRemindPop(true)}>
                <ReminderIcon width={20} height={20} />
                <Text style={newStyles.text}>Remind</Text>
              </TouchableOpacity>
              <TouchableOpacity style={newStyles.card}>
                <LocationIcon width={20} height={20} />
                <Text style={newStyles.text}>Location</Text>
              </TouchableOpacity>
            </View>
          )}

          {phoneNumbers.length > 0 && (
             <PhoneList phones={phoneNumbers} defaultNumber={dialNumber} />
          )}

          {/* PERSONAL DETAILS LOGIC:
            - If Saved: Show
            - If Not Saved But Dylr User: Show (Autofilled)
            - If Not Saved And Non-Dylr User: Hide Completely 
          */}
          {shouldShowDetails && (
              <PersonalDetails
                title={isEditable ? "Edit Details" : "User Details"}
                editable={isEditable}
                details={[
                    {
                        id: 'group',
                        label: 'Contact Group',
                        value: selectedGroup?.name || 'Public',
                        icon: <ContactGroupIcon width={18} height={18} />,
                        actionType: 'edit', 
                    },
                    {
                        id: 'bloodGroup',
                        label: 'Blood Group',
                        value: bloodGroup || '-',
                        icon: <BloodIcon width={18} height={18} />,
                        actionType: 'edit',
                    },
                    {
                        id: 'homeCity',
                        label: 'Home City',
                        value: homeCity?.cityName || '-',
                        icon: <HomeIcon width={18} height={18} />,
                        isAddress: true,
                    },
                    {
                        id: 'currentCity',
                        label: 'Lives In',
                        value: currentCity?.cityName || '-',
                        icon: <LocationIcon width={18} height={18} />,
                        isAddress: true,
                    },
                    {
                        id: 'emailId',
                        label: 'Email Id',
                        value: emailId || '-',
                        icon: <EmailIcon width={18} height={18} />,
                        actionIcon: isEditable ? <EditEmailIcon width={18} height={18} /> : undefined,
                        copyable: true,
                    },
                    {
                        id: 'upiId',
                        label: 'UPI Id',
                        value: upiId || '-',
                        icon: <UpiIcon width={18} height={18} />,
                        copyable: true,
                    },
                ]}
                onCopy={(item) => onCopyText(item.value)}
                onChangeText={(id, value) => {
                    if (id === 'emailId') setEmailId(value);
                    if (id === 'upiId') setUpiId(value);
                }}
                onActionPress={(item) => {
                    if (!isEditable) return;
                    if (item.id === 'bloodGroup') setBloodModal(true);
                    if (item.id === 'group') setGroupModal(true);
                    if (item.id === 'homeCity') changeCity('home');
                    if (item.id === 'currentCity') changeCity('current');
                }}
              />
          )}

          {!isEditable && isSaved && (
             <View style={newStyles.containerbutton}>
               <TouchableOpacity style={newStyles.outlineButton} onPress={() => { setSpamButtonType('spam'); setShowSpam(true); }}>
                 <SpamIcon width={20} height={20} style={newStyles.iconOrange} />
                 <Text style={newStyles.outlineText}>Spam</Text>
               </TouchableOpacity>
               <TouchableOpacity style={newStyles.outlineButtonRed} onPress={() => { setBlockButtonType('block'); setShowBlock(true); }}>
                 <BlockIcon width={20} height={20} style={newStyles.iconRed} />
                 <Text style={newStyles.outlineTextRed}>Block</Text>
               </TouchableOpacity>
               <TouchableOpacity style={newStyles.deleteButtonnew} onPress={() => setShowDelete(true)}>
                 <DeleteIcon width={20} height={20} style={newStyles.iconWhite} />
                 <Text style={newStyles.deleteText}>Delete</Text>
               </TouchableOpacity>
             </View>
          )}

        </ScrollView>

        {isEditable && (
          <View style={newStyles.bottomSaveWrapper}>
            <TouchableOpacity style={newStyles.bottomSaveBtn} onPress={onSaveOrUpdate}>
              <Text style={newStyles.bottomSaveText}>
                 {isSaved ? "Update Contact" : "Save Contact"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* --- MODALS --- */}
      <BottomSheet
          isOpen={showBloodModal}
          data={bloodGroups}
          onSelect={onSelectBlood}
          onClosed={() => setBloodModal(false)}
          showSearchBar={false}
      />

      <BottomSheet
          isOpen={showGroupModal}
          data={groupNames}
          onSelect={onSelectGroup}
          onClosed={() => setGroupModal(false)}
          showSearchBar={false}
          displayKey="name" 
      />

      <CompleteGooglePlace
          isOpen={showCityModal}
          onClosed={() => setCityModal(false)}
          onPress={(details) => onSelectCity(details)}  
      />

            <ReminderModal
        isOpen={remindPop}

        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <SpamAlert
        visible={showSpam}
        buttonType={spamButtonType}
        onClosed={() => setShowSpam(false)}
        onPress={() => {
          actions.spamUser(spamButtonType);
          setShowSpam(false);
        }}
      />

      <BlockAlert
        visible={showBlock}
        buttonType={blockButtonType}
        onClosed={() => setShowBlock(false)}
        onPress={() => {
          setShowBlock(false);
          actions.blockUser(blockButtonType);
        }}
      />

      <DeleteAlert
        visible={showDelete}
        onClosed={() => setShowDelete(false)}
        onPress={() => actions.deleteContact()}
      />
    </SafeAreaView>
  );
};

const newStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  scrollView: { flex: 1 },
  containerstatus: { paddingHorizontal: 16, marginBottom: 8 },
  label: { fontSize: fontSize.font14, color: Colors.hex_828282, marginBottom: 4 },
  value: { fontSize: fontSize.font16, color: Colors.hex_292929, fontWeight: '500' },
  containers: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 16 },
  card: { width: '48%', height: 54, borderRadius: 14, borderWidth: 1, borderColor: Colors.grayDark, backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  text: { fontSize: fontSize.font14, fontWeight: '500', color: Colors.hex_2E2E2E, marginLeft: 15, fontFamily: fontType.Manrope },
  containerbutton: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 28, marginBottom: 24 },
  outlineButton: { width: '31%', height: 78, borderRadius: 18, borderWidth: 1.5, borderColor: Colors.hex_FF8A3D, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.white },
  outlineButtonRed: { width: '31%', height: 78, borderRadius: 18, borderWidth: 1.5, borderColor: Colors.hex_ff4d4d, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.white },
  deleteButtonnew: { width: '31%', height: 78, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.hex_ff4d4d },
  iconOrange: { tintColor: Colors.hex_ff4d4d, marginBottom: 6 },
  iconRed: { tintColor: Colors.hex_ff4d4d, marginBottom: 6 },
  iconWhite: { tintColor: Colors.white, marginBottom: 6 },
  outlineText: { fontSize: fontSize.font14, fontWeight: '500', color: Colors.hex_ff4d4d, fontFamily: fontType.Manrope },
  outlineTextRed: { fontSize: fontSize.font14, fontWeight: '500', color: Colors.hex_ff4d4d, fontFamily: fontType.Manrope },
  deleteText: { fontSize: fontSize.font14, fontWeight: '600', color: Colors.white, fontFamily: fontType.Manrope },
  bottomSaveWrapper: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.hex_fff, padding: 12, borderTopWidth: 1, borderColor: Colors.hex_E6E6E6 },
  bottomSaveBtn: { backgroundColor: Colors.hex_111, paddingVertical: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  bottomSaveText: { color: Colors.hex_fff, fontSize: fontSize.font16, fontWeight: '600', fontFamily: fontType.Manrope },
});

export default SavedContactProfile;