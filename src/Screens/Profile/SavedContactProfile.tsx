// import React, {useEffect, useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   TextInput,
//   Platform,
//   NativeModules,
//   BackHandler,
//   Keyboard,
//   ActivityIndicator,
//   StatusBar,
// } from 'react-native';
// import { Image, Linking, StyleSheet } from 'react-native';
// import FeatherIcon from 'react-native-vector-icons/Feather';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import {
//   Button,
//   CustomButton,
//   CustomImage,
//   ProfileImage,
//   TabView,
// } from '../../Component';
// import {Icons, Images, colors, matrics, url} from '../../Theme';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   addFavourite,
//   editProfile,
//   getProfileTimeline,
//   updateLoaderStatus,
//   updateSwitchProfile,
// } from '../../Redux/Actions/UserAction';
// import Contacts from 'react-native-contacts';
// import {getDisplayName, normalizePhoneNumber, showMessage} from '../../Utils';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {
//   addContactToDB,
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../LocalDB/ContactDB';
// import {
//   GET_USER_DETAIL_SUCCESS,
//   SET_CONTACTS,
//   UPDATE_PROFILE_NUMBER,
// } from '../../Redux/Constants';
// import ImageCropPicker from 'react-native-image-crop-picker';
// import UserProfileTab from './UserProfileTabs/UserProfileTab';
// import BusinessProfileTab from '../../Component/BusinessProfileTab';
// import TimelineTab from '../../Component/TimelineTab';
// import socket from '../../Utils/socket';
// import {GLOBAL_VARIABLE} from '../../Navigation/StackNavigator';
// import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';

// const SavedContactProfile = (props: any) => {
//   const {navigation} = props;
//   const {data, timeline, comingFrom} = props.route.params;
//   const dispatch = useDispatch();
//   const [data2, setData2] = useState(data);
//   const [activeIndex, setActiveIndex] = useState(timeline ? 1 : 0);
//   const [isEditable, setEditable] = useState(false);
//   const [isSaved, setSaved] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [username, setUsername] = useState(
//     data?.firstName + ' ' + data?.lastName,
//   );
//   const [comingFromState, setComingFromState] = useState(comingFrom);
//   const [designation, setDesignation] = useState(data?.designation);
//   const [company, setCompany] = useState(data?.company);
//   const [isOpen, setOpen] = useState(false);
//   const [profile, setProfile] = useState(url.ImageURL + data?.profile);
//   const userData = useSelector((state: any) => state.user.userData);
//   const [isEditButtonVisible, setEditButtonVisible] = useState(true);
//   const [updatetext, setUpdatetext] = useState('');
//   const profileDetail = useSelector((state: any) => state.user.profileDetail);
//   const contactData = useSelector((state: any) => state.deviceData.contactData);
//   const usernameRef: any = useRef(null);

//   console.log('Saved contact profile Data', JSON.stringify(data));
//   console.log('Saved contact comingFrom ', comingFrom);

//   useEffect(() => {
//     if (comingFrom == 'scanner') {
//       setUsername(getNameforContact(data));
//     } else {
//       setUsername(getDisplayName(data2));
//     }

//     if (!socket.connected) socket.connect();
//     dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});
//     console.log('number saved or not ', checkAllNumbersInDB(data));

//     if (GLOBAL_VARIABLE) {
//       setSaved(true);
//       if (comingFrom === 'savedContact' && data.userId) {
//         dispatch(getProfileTimeline({userId: data.userId}));
//       }
//     } else {
//       if (checkAllNumbersInDB(data)) {
//         setSaved(true);
//         if (comingFrom === 'oldfriend') {
//           setComingFromState('savedContact');
//         }
//       } else {
//         setSaved(false);
//       }
//     }
//   }, []);

//   const getNameforContact = (item: any) => {
//     console.log('item getNameforContact', JSON.stringify(item));
//     let numbr = checkAllNumbersInDB2(item.phoneNumber);
//     let data = getContactInLocalDBWithNumber(numbr);

//     if (data != undefined) {
//       if (data.firstName) {
//         if (data.firstName.length > 0) {
//           if (data.lastName) {
//             return data.firstName + ' ' + data.lastName;
//           } else {
//             return data.firstName;
//           }
//         } else {
//           return data.phoneNumber;
//         }
//       } else {
//         return data.phoneNumber;
//       }
//     } else {
//       return item.firstName + ' ' + item.lastName;
//     }
//   };

//   const getPhoneNumbers = () => {
//     let nums = [];
//     if (data2.phoneNumber) nums.push({ label: 'Mobile', number: data2.phoneNumber });

//     if (data2.alternateNumber) {
//         let alts = [];
//         try {
//             alts = typeof data2.alternateNumber === 'string' ? JSON.parse(data2.alternateNumber) : data2.alternateNumber;
//         } catch(e) { alts = [data2.alternateNumber]; }

//         if(Array.isArray(alts)){
//             alts.forEach(n => nums.push({ label: 'Other', number: n }));
//         }
//     }
//     return nums;
//   };

//   const openMap = () => {
//     const locationData = data2.currentCity || data2.homeCity;
//     if (!locationData) { showMessage("No location available"); return; }

//     let address = typeof locationData === 'object' ? (locationData.description || JSON.stringify(locationData)) : locationData;
//     const mapUrl = Platform.select({
//       ios: `maps:0,0?q=${address}`,
//       android: `geo:0,0?q=${address}`
//     });
//     Linking.openURL(mapUrl);
//   };

//   const updateContact = async (
//     recordID: string,
//     rawID: string,
//     newDisplayName: string,
//     phoneNumbers: any,
//     myData: any,
//   ) => {
//     console.log('newDisplayName', myData);

//     try {
//       const response = await new Promise((resolve, reject) => {
//         NativeModules.CallModule.updateContact(
//           recordID,
//           rawID,
//           newDisplayName,
//           phoneNumbers,
//           myData,
//           (successMessage: any) => resolve(successMessage),
//           (errorMessage: any) => reject(errorMessage),
//         );
//       });
//       console.log(response);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const checkAllNumbersInDB2 = (data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);

//     if (checkContactInLocalDBNum(normalizedNumber)) {
//       return normalizedNumber;
//     }
//     if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//       return `+91${normalizedNumber}`;
//     }
//     if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//       return `0${normalizedNumber}`;
//     }

//     return false;
//   };

//   const checkAllNumbersInDB = (data: any) => {
//     console.log('data numbe cchec', JSON.stringify(data.alternateNumber));
//     let alternateNumberArray: string[];
//     if (typeof data.alternateNumber === 'string') {
//       try {
//         const parsed = JSON.parse(data.alternateNumber);
//         if (Array.isArray(parsed)) {
//           alternateNumberArray = parsed;
//         } else {
//           alternateNumberArray = [data.alternateNumber];
//         }
//       } catch (error) {
//         console.error(
//           'Failed to parse alternateNumber, treating as single number:',
//           error,
//         );
//         alternateNumberArray = [data.alternateNumber];
//       }
//     } else if (Array.isArray(data.alternateNumber)) {
//       alternateNumberArray = data.alternateNumber;
//     } else {
//       alternateNumberArray = [];
//     }
//     console.log('alternateNumberArray', JSON.stringify(alternateNumberArray));

//     for (const number of alternateNumberArray) {
//       console.log('numb', number);

//       const normalizedNumber = normalizePhoneNumber(number);
//       if (checkContactInLocalDBNum(normalizedNumber)) {
//         return true;
//       }
//       if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//         return true;
//       }
//       if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//         return true;
//       }
//     }
//     return false;
//   };

//   useEffect(() => {
//     if (isEditable) usernameRef.current.focus();
//   }, [isEditable]);

//   const onClickEdit = () => {
//     setEditable(prevState => !prevState);
//   };

//   const openGallery = () => {
//     if (!isEditable) return;
//     ImageCropPicker.openPicker({
//       mediaType: 'photo',
//       cropping: true,
//       freeStyleCropEnabled: true,
//     }).then(image => {
//       setProfile(image.path);
//     });
//   };

//   const handleBackPress = () => {
//     if (comingFrom === 'recentscreen') {
//       console.log('coming from', comingFrom + ' ' + updatetext);

//       if (props.route.params?.onGoBack) {
//         props.route.params.onGoBack(updatetext);
//       }
//     }
//     navigation.goBack();
//   };

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       () => {
//         handleBackPress();
//         return true;
//       },
//     );

//     return () => backHandler.remove();
//   }, []);

//   const onSaveChanges = (data: any) => {
//     console.log('checck', JSON.stringify(data));
//     console.log('checck 2', JSON.stringify(data2));
//     console.log('alternateNumber', data?.alternateNumber);
//     console.log('username', username);

//     if (comingFrom !== 'myContact') {
//       setLoading(true);
//       const name = username.split(' ');
//       console.log(data?.phoneNumber);

//       let myData = {...data2};
//       myData.firstName = username;
//       myData.lastName = '';
//       myData.alternateNumber = JSON.stringify(data?.alternateNumber);

//       console.log('data2', data2);
//       console.log('mydata', myData);

//       updateContact(
//         data2.recordID,
//         data2.rawContactId,
//         username,
//         data?.alternateNumber,
//         myData,
//       ).then(response => {
//         console.log('response' + response);
//         setUpdatetext('update text');

//         setData2(myData);
//         setEditable(false);
//         dispatch({type: UPDATE_PROFILE_NUMBER, data: myData});

//         showMessage('Contact Updated');
//         setLoading(false);
//       });
//     } else {
//       let formData = new FormData();
//       const name = username.split(' ');
//       formData.append('firstName', name[0]);
//       formData.append('lastName', name[1] ? name[1] : '');
//       formData.append('designation', designation);
//       formData.append('company', company);
//       formData.append('currentCity', JSON.stringify(data.currentCity));
//       formData.append('homeCity', JSON.stringify(data.homeCity));
//       formData.append('phoneNumber', data.phoneNumber);
//       formData.append('alternateNumber', JSON.stringify(data?.alternateNumber));
//       formData.append('emailId', data.emailId);
//       formData.append('upiId', data.upiId);
//       formData.append('bloodGroup', data.bloodGroup);
//       if (profile !== url.ImageURL + profileDetail.profile) {
//         let img: any = {
//           name: 'checkkkkk.jpg',
//           type: 'image/jpeg',
//           uri: profile,
//         };
//         formData.append('profile', img);
//       }
//       dispatch(editProfile(formData));
//       setEditable(false);
//     }
//   };

//   const addToFavourite = () => {
//     dispatch(addFavourite(profileDetail));
//   };

//   const shareContact = () => {
//     navigation.navigate('SelectContact', {data: data, comingFrom: 'profile'});
//   };

//   const handleTabChange = (index: any) => {
//     setActiveIndex(index);
//     console.log('index', index);

//     if (index === 0) {
//       setEditButtonVisible(true);
//     } else {
//       setEditButtonVisible(false);
//     }

//     if (data.profileType === 3) {
//       if (index === 1) {
//         if (isEditable) {
//           setEditable(false);
//         }
//         setUsername(data.businessUser.buisnessname);
//         setDesignation('');
//         setCompany(data.businessUser.category);
//         setProfile(url.ImageURL + data?.businessUser.profile);
//       } else {
//         setUsername(data?.firstName + ' ' + data?.lastName);
//         setProfile(url.ImageURL + data?.profile);
//         setDesignation(data?.designation);
//         setCompany(data?.company);
//       }
//     }
//   };

//   const onSaveContact = () => {
//     dispatch(updateLoaderStatus(true));
//     if (username.length == 0) {
//       showMessage('Please enter name');
//       return;
//     }

//     const name = username.split(' ');
//     let array2 = [];
//     array2.push(profileDetail?.phoneNumber);

//     const newContact = {
//       firstName: name[0],
//       lastName: name.slice(1).join(' ') || '',
//       phoneNumber: profileDetail?.phoneNumber ?? '',
//       alternateNumber: array2 ?? [],
//       userId: profileDetail?._id ?? '',
//       profile: profileDetail?.profile ?? '',
//       userStatus: profileDetail?.userStatus ?? '',
//       currentCity: profileDetail?.currentCity ?? '',
//       isAlreadyRegistered: profileDetail?.isAlreadyRegistered ?? false,
//       homeCity: profileDetail?.homeCity ?? '',
//       designation: profileDetail?.designation ?? '',
//       company: profileDetail?.company ?? '',
//       emailId: profileDetail?.emailId ?? '',
//       upiId: profileDetail?.upiId ?? '',
//       bloodGroup: profileDetail?.bloodGroup ?? '',
//       userQr: profileDetail?.userQr ?? '',
//       isFavourite: profileDetail?.isFavourite ?? false,
//       isBuniness: profileDetail?.isBuniness ?? false,
//       businessUser: profileDetail?.businessUser ?? '',
//       profileType: profileDetail?.profileType ?? 0,
//       type: profileDetail?.type ?? '',
//       defaultNumber: profileDetail?.phoneNumber ?? '',
//       groups: '[{"id": 1, "name": "Public"}]',
//     };

//     setData2(newContact);
//     console.log(JSON.stringify(newContact));

//     createContact(username, array2, newContact)
//       .then(response => {
//         console.log('response', response);
//         showMessage('Contact Saved.');
//         setSaved(true);
//         const updatedContacts = [...contactData, newContact].sort((a, b) =>
//           (a.firstName || '').localeCompare(b.firstName || ''),
//         );

//         dispatch({type: SET_CONTACTS, data: updatedContacts});
//         dispatch(updateLoaderStatus(false));

//         navigation.goBack();
//         showMessage('Contact Created.');
//       })
//       .catch(error => {
//         console.error('Error updating contact:', error);
//         showMessage('Failed to create contact.');
//       });
//   };

//   const createContact = async (
//     newDisplayName: string,
//     phoneNumbers: any,
//     newContact: any,
//   ) => {
//     console.log('newDisplayName', newDisplayName);

//     try {
//       const response = await new Promise((resolve, reject) => {
//         NativeModules.CallModule.createContact(
//           newDisplayName,
//           phoneNumbers,
//           newContact,
//           (successMessage: any) => resolve(successMessage),
//           (errorMessage: any) => reject(errorMessage),
//         );
//       });
//       console.log('new Contact added response' + response);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const AskToContact = () => {
//     if (!socket.connected) {
//       showMessage('Oops!, Socket not connected');
//       return;
//     }

//     const body = {
//       type: 'friendRequest',
//       recievers: [data._id],
//       eventData: {
//         firstName: data.firstName,
//         lastName: data.lastName,
//         profile: data.profile,
//         userId: data._id,
//         phoneNumber: data.phoneNumber,
//         alternateNumber: data.alternateNumber,
//         status: 'pending',
//       },
//       token: userData.token,
//     };
//     setData2((prevData: any) => ({
//       ...prevData,
//       isFriendRequestSent: 'pending',
//     }));
//     socket.emit('ShareContacts', body, confirmSingleShared);
//   };

//   const confirmSingleShared = (response: any) => {
//     showMessage('Connection Request send successfully');
//   };

//   const onExchangeContact = () => {
//     if (!socket.connected) {
//       socket.connect();
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//     const body = {
//       recievers: data.id,
//       type: 'exchangeRequest',
//       eventData: {
//         firstName: userData?.firstName,
//         lastName: userData?.lastName,
//         phoneNumber: userData?.phoneNumber,
//         alternateNumber: userData?.alternateNumber,
//         userId: userData?._id,
//         profile: userData?.profile,
//         userStatus: '',
//         currentCity: userData?.currentCity,
//         isAlreadyRegistered: true,
//         homeCity: userData?.homeCity,
//         designation: userData?.designation,
//         company: userData?.company,
//         emailId: userData?.emailId,
//         upiId: userData?.upiId,
//         bloodGroup: userData?.bloodGroup,
//         userQr: userData?.userQr,
//         isFavourite: false,
//         isBuniness: false,
//       },
//       token: userData.token,
//     };
//     console.log('boydddy', body);

//     onSaveContact();
//     socket.emit('createExchangeContact', body, confirmShared);
//   };

//   const confirmShared = (response: any) => {
//     console.log('response at: ', JSON.stringify(response));
//   };

//   const [isKeyboardVisible, setKeyboardVisible] = useState(false);

//   useEffect(() => {
//     const keyboardDidShowListener = Keyboard.addListener(
//       'keyboardDidShow',
//       () => {
//         setKeyboardVisible(true);
//       },
//     );

//     const keyboardDidHideListener = Keyboard.addListener(
//       'keyboardDidHide',
//       () => {
//         setKeyboardVisible(false);
//       },
//     );

//     return () => {
//       keyboardDidShowListener.remove();
//       keyboardDidHideListener.remove();
//     };
//   }, []);

//   const phoneList = getPhoneNumbers();

// return (
//   <SafeAreaView style={styles.container}>
//     <StatusBar barStyle="dark-content" backgroundColor={Colors.hex_fafafa} />

//     {/* Header */}
//     <View style={styles.header}>
//       <TouchableOpacity onPress={handleBackPress}>
//         <FeatherIcon name="arrow-left" size={22} />
//       </TouchableOpacity>

//       <Text style={styles.headerTitle}>User Profile</Text>

//       <TouchableOpacity>
//         <MaterialCommunityIcons name="message-text-outline" size={22} />
//       </TouchableOpacity>
//     </View>

//     <ScrollView showsVerticalScrollIndicator={false}>
//       {/* Profile */}
//       <View style={styles.profileWrap}>
//         <Image
//           source={{ uri: profile }}
//           style={styles.avatar}
//         />

//         {isSaved && (
//           <View style={styles.topIcons}>
//             <TouchableOpacity onPress={addToFavourite}>
//               <MaterialCommunityIcons
//                 name={profileDetail?.isFavourite ? 'heart' : 'heart-outline'}
//                 size={22}
//                 color={profileDetail?.isFavourite ? Colors.hex_FF4D4F : Colors.hex_000}
//               />
//             </TouchableOpacity>

//             <TouchableOpacity onPress={shareContact}>
//               <MaterialCommunityIcons
//                 name="share-variant-outline"
//                 size={22}
//               />
//             </TouchableOpacity>
//           </View>
//         )}
//       </View>

//       {/* Name */}
//       <View style={styles.center}>
//         <Text style={styles.name}>{username}</Text>
//         {(designation || company) && (
//           <Text style={styles.subText}>
//             {designation}{company ? ` at ${company}` : ''}
//           </Text>
//         )}
//       </View>

//       {/* Status */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Status</Text>
//         <Text style={styles.value}>
//           {data2?.userStatus || 'Perform lead roles in Hollywood Web Series'}
//         </Text>
//       </View>

//       {/* Actions */}
//       <View style={styles.actionRow}>
//         <Action icon="phone-outline" label="Call" />
//         <Action icon="history" label="Call History" />
//         <Action icon="clock-outline" label="Remind me" />
//         <Action icon="map-marker-outline" label="Location" />
//       </View>

//       {/* Phone */}
//       <View style={styles.card}>
//         <Text style={styles.label}>Phone</Text>

//         {phoneList.map((p, i) => (
//           <View key={i} style={styles.row}>
//             <View style={styles.rowLeft}>
//               <MaterialCommunityIcons name="phone-outline" size={20} />
//               <Text style={styles.rowText}>{p.number}</Text>
//               <MaterialCommunityIcons name="content-copy" size={18} />
//             </View>

//             <MaterialCommunityIcons
//               name={i === 0 ? 'star' : 'star-outline'}
//               size={20}
//               color={i === 0 ? Colors.hex_000 : Colors.hex_ccc}
//             />
//           </View>
//         ))}
//       </View>

//       {/* User Details */}
//       <View style={styles.card}>
//         <Text style={styles.label}>User Details</Text>

//         <Detail label="Contact Group" value="Friends, Office" />
//         {data2?.bloodGroup && <Detail label="Blood Group" value={data2.bloodGroup} />}
//         {data2?.currentCity && <Detail label="Lives In" value={data2.currentCity} />}
//         {data2?.homeCity && <Detail label="Home City" value={data2.homeCity} />}
//         {data2?.upiId && <Detail label="UPI Id" value={data2.upiId} />}
//         {data2?.emailId && <Detail label="Email Id" value={data2.emailId} />}
//       </View>

//       {/* Bottom Actions */}
//       <View style={styles.bottomRow}>
//         <BottomBtn label="Spam" icon="alert-circle-outline" />
//         <BottomBtn label="Block" icon="block-helper" />
//         <BottomBtn label="Delete" icon="trash-can-outline" danger />
//       </View>
//     </ScrollView>
//   </SafeAreaView>
// );

// };

// const Action = ({ icon, label }) => (
//   <View style={styles.actionBtn}>
//     <MaterialCommunityIcons name={icon} size={22} />
//     <Text style={styles.actionText}>{label}</Text>
//   </View>
// );

// const Detail = ({ label, value }) => (
//   <View style={styles.detailRow}>
//     <Text style={styles.detailLabel}>{label}</Text>
//     <Text style={styles.detailValue} numberOfLines={1}>{value}</Text>
//   </View>
// );

// const BottomBtn = ({ label, icon, danger }) => (
//   <View style={[styles.bottomBtn, danger && styles.danger]}>
//     <MaterialCommunityIcons
//       name={icon}
//       size={20}
//       color={danger ? Colors.hex_fff : Colors.hex_FF4D4F}
//     />
//     <Text style={[styles.bottomText, danger && { color: Colors.hex_fff }]}>
//       {label}
//     </Text>
//   </View>
// );

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.hex_fafafa },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 16,
//   },

//   headerTitle: { fontSize: fontSize.font16, fontWeight: '600' },

//   profileWrap: { alignItems: 'center', marginTop: 20 },
//   avatar: { width: 90, height: 90, borderRadius: 45 },

//   topIcons: {
//     position: 'absolute',
//     right: 20,
//     top: 20,
//     flexDirection: 'row',
//     gap: 14,
//   },

//   center: { alignItems: 'center', marginVertical: 12 },
//   name: { fontSize: fontSize.font22, fontWeight: '700' },
//   subText: { fontSize: fontSize.font14, color: Colors.hex_666 },

//   card: {
//     backgroundColor: Colors.hex_fff,
//     marginTop: 10,
//     padding: 16,
//   },

//   label: { fontSize: fontSize.font13, color: Colors.hex_999, marginBottom: 8 },
//   value: { fontSize: fontSize.font14, color: Colors.hex_333 },

//   actionRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     padding: 16,
//     justifyContent: 'space-between',
//   },

//   actionBtn: {
//     width: '48%',
//     flexDirection: 'row',
//     padding: 14,
//     borderRadius: 8,
//     backgroundColor: Colors.hex_fff,
//     marginBottom: 10,
//     alignItems: 'center',
//   },

//   actionText: { marginLeft: 10 },

//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//   },

//   rowLeft: { flexDirection: 'row', gap: 10 },
//   rowText: { fontSize: fontSize.font15 },

//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 10,
//   },

//   detailLabel: { color: Colors.hex_666 },
//   detailValue: { fontWeight: '500' },

//   bottomRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 16,
//   },

//   bottomBtn: {
//     width: '31%',
//     alignItems: 'center',
//     padding: 14,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.hex_FF4D4F,
//   },

//   bottomText: { marginTop: 4, color: Colors.hex_FF4D4F },

//   danger: {
//     backgroundColor: Colors.hex_FF4D4F,
//     borderColor: Colors.hex_FF4D4F,
//   },
// });

// export default SavedContactProfile;

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  Platform,
  NativeModules,
  BackHandler,
  Keyboard,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {
  Button,
  CustomButton,
  CustomImage,
  ProfileImage,
  TabView,
} from '../../Component';
import { Icons, Images, colors, matrics, url } from '../../Theme';
import styles from './Styles';
import { useDispatch, useSelector } from 'react-redux';
import {
  addFavourite,
  editProfile,
  getProfileTimeline,
  updateLoaderStatus,
  updateSwitchProfile,
} from '../../Redux/Actions/UserAction';
import Contacts, { PhoneNumber } from 'react-native-contacts';
import { getDisplayName, normalizePhoneNumber, showMessage } from '../../Utils';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  addContactToDB,
  checkContactInLocalDBNum,
  getContactInLocalDBWithNumber,
} from '../../LocalDB/ContactDB';
import {
  GET_USER_DETAIL_SUCCESS,
  SET_CONTACTS,
  UPDATE_PROFILE_NUMBER,
  UPDATE_DEFAULT_NUMBER,
} from '../../Redux/Constants';
import ImageCropPicker from 'react-native-image-crop-picker';
import UserProfileTab from './UserProfileTabs/UserProfileTab';
import BusinessProfileTab from '../../Component/BusinessProfileTab';
// import TimelineTab from '../../Component/TimelineTab';
import socket from '../../Utils/socket';
import { GLOBAL_VARIABLE } from '../../Navigation/StackNavigator';
import HeaderBack from './NewProfile/components/HeaderBack';
import ProfileHeader from './NewProfile/profileComponents/ProfileHeader';
import PersonalDetails, {
  DetailItem,
} from '../Profile/NewProfile/profileComponents/PersonalDetails';
import PhoneList, {
  PhoneItem,
} from '../../Screens/Profile/NewProfile/profileComponents/PhoneList';
import Clipboard from '@react-native-clipboard/clipboard';
import { Linking, Alert } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { hasLocationPermission, convertToTimestamp } from '../../Utils';
import ReminderModal from '../../Component/ReminderModal';
import SpamAlert from '../../Component/PopUp/SpamAlert';
import BlockAlert from '../../Component/PopUp/BlockAlert';
import DeleteAlert from '../../Component/PopUp/DeleteAlert';
import { useProfileActions } from './useProfileActions';

const { DemoClass, AlarmModule } = NativeModules;

// Icons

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
import TimelineTab from './NewProfile/components/MessageChatComponent';
import Colors from "../../Theme/Colors";
import { fontSize, fontType } from "../../Theme/Fonts";

const SavedContactProfile = (props: any) => {
  const [callingSim, setCallingSim] = useState(true);
  const [dialNumber, setDialNumber] = useState<string | null>(null);

  const [showReminder, setShowReminder] = useState(false);
  const [showSpam, setShowSpam] = useState(false);
  const [showBlock, setShowBlock] = useState(false);
  const [phones, setPhones] = useState<PhoneItem[]>([]);
  const [showDelete, setShowDelete] = useState(false);
  const [spamButtonType, setSpamButtonType] = useState<'spam' | 'unspam'>(
    'spam',
  );

  const [blockButtonType, setBlockButtonType] = useState<'block' | 'unblock'>(
    'block',
  );

  const { navigation } = props;
  const { data, timeline = false, comingFrom } = props.route.params;
  const dispatch = useDispatch();
  const [data2, setData2] = useState(data);
  const [activeIndex, setActiveIndex] = useState(timeline ? 1 : 0);
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(false);

  const [loading, setLoading] = useState(false);
  const [remindPop, setRemindPop] = useState(false);

  const [comingFromState, setComingFromState] = useState(comingFrom);

  // const [designation, setDesignation] = useState(data?.designation);
  // const [company, setCompany] = useState(data?.company);
  const [defaultNumber, setdefaultNumber] = useState(data2?.defaultNumber);
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const rawGroupNames = useSelector((state: any) => state.deviceData.groupNames);

  const groupNames = Array.isArray(rawGroupNames) && rawGroupNames.length > 0
    ? rawGroupNames
    : [{ id: 1, name: 'Public' }, { id: 2, name: 'Friends' }, { id: 3, name: 'Family' }, { id: 4, name: 'Work' }];

  // --- DETERMINING USER TYPE ---
  // If 'isDylrUser' is explicitly passed OR if profileDetail has a valid status, treat as Dylr User.
  const isDylrUser = data?.isDylrUser || (profileDetail?.userStatus && profileDetail.userStatus !== 'fail');


  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState(
    data?.profile ? `${url.ImageURL}${data.profile}` : null,
  );
  const actions = useProfileActions(data2, dialNumber, navigation);

  const userData = useSelector((state: any) => state.user.userData);
  const [isEditButtonVisible, setEditButtonVisible] = useState(true);
  const [updatetext, setUpdatetext] = useState('');
  // const profileDetail = useSelector((state: any) => state.user.profileDetail);
  // const contactData = useSelector((state: any) => state.deviceData.contactData);
  const usernameRef: any = useRef(null);
  const tabsBusUser = ['Profile', 'Business Profile', 'Briefs'];
  const tabsUser = ['Profile', 'Briefs'];
  // --- HELPER: Resolve Name from any source (List, DB, Dylr) ---
  const resolveName = (obj: any) => {
    if (!obj) return '';
    // 1. Priority: Explicit Names passed from Call List
    if (obj.name && obj.name !== obj.phoneNumber && obj.name.trim().length > 0) return obj.name;
    if (obj.displayName && obj.displayName !== obj.phoneNumber && obj.displayName.trim().length > 0) return obj.displayName;
    // 2. Priority: DB Logic (FirstName + LastName)
    if (obj.firstName && obj.firstName.length > 0) {
      if (obj.lastName && obj.lastName.length > 0) {
        return (obj.firstName + ' ' + obj.lastName).trim();
      } else {
        return obj.firstName.trim();
      }
    }
    // 3. Fallbacks
    if (obj.givenName) return (obj.givenName + ' ' + (obj.familyName || '')).trim();
    return '';
  };

  const [username, setUsername] = useState(() => resolveName(data));

  // 2. Initialize Designation/Company from data OR profileDetail
  const [designation, setDesignation] = useState(data?.designation || profileDetail?.designation || '');
  const [company, setCompany] = useState(data?.company || profileDetail?.company || '');

  // --- 1. INITIAL MOUNT & DB CHECK ---
  useEffect(() => {
    if (!socket.connected) socket.connect();
    dispatch({ type: GET_USER_DETAIL_SUCCESS, data: data });

    // Determine Phone Number
    let currentNumber = data.phoneNumber || data.defaultNumber;
    if (data2?.defaultNumber) currentNumber = String(data2.defaultNumber);
    else if (data2?.phoneNumber) currentNumber = String(data2.phoneNumber);

    setDialNumber(currentNumber);

    // --- DB LOOKUP LOGIC ---
    let dbData = null;
    dbData = getContactInLocalDBWithNumber(currentNumber);

    if (!dbData) {
      const normalized = normalizePhoneNumber(currentNumber);
      dbData = getContactInLocalDBWithNumber(normalized);
      if (!dbData) dbData = getContactInLocalDBWithNumber(`+91${normalized}`);
      if (!dbData) dbData = getContactInLocalDBWithNumber(`0${normalized}`);
    }

    if (dbData) {
      // --- CASE 1: SAVED CONTACT ---
      setSaved(true);
      setEditable(false);
      setData2(dbData);

      // Update Name from DB
      const dbName = resolveName(dbData);
      if (dbName) setUsername(dbName);

      // Update Fields
      setDesignation(dbData.designation || '');
      setCompany(dbData.company || '');
      if (dbData.profile) setProfile(`${url.ImageURL}${dbData.profile}`);

      // Timeline Logic (Preserved from your code)
      if (GLOBAL_VARIABLE && comingFrom === 'savedContact' && dbData.userId) {
        dispatch(getProfileTimeline({ userId: dbData.userId }));
      }
    } else {
      // --- CASE 2: UNSAVED CONTACT ---
      setSaved(false);
      setEditable(true); // Default to edit mode so they can save

      // Try to set name from passed props (e.g. Truecaller name)
      const initName = resolveName(data);
      if (initName) setUsername(initName);

      // If Dylr User -> Auto-fill logic
      if (isDylrUser) {
        setDesignation(data.designation || '');
        setCompany(data.company || '');
      }
    }
  }, []);
  useEffect(() => {
    if (data2?.defaultNumber) {
      setDialNumber(String(data2.defaultNumber));
    } else if (data2?.phoneNumber) {
      setDialNumber(String(data2.phoneNumber));
    } else if (
      Array.isArray(data2?.alternateNumber) &&
      data2.alternateNumber.length > 0
    ) {
      setDialNumber(String(data2.alternateNumber[0]));
    }
  }, [data2]);
  useEffect(() => {
    if (profileDetail && Object.keys(profileDetail).length > 0) {
      // Update local data object
      setData2(prev => ({ ...prev, ...profileDetail }));

      // Update fields if they were empty
      if (!designation) setDesignation(profileDetail.designation || '');
      if (!company) setCompany(profileDetail.company || '');

      // Update Status if available
      if (profileDetail.userStatus) {
        setData2(prev => ({ ...prev, userStatus: profileDetail.userStatus }));
      }
    }
  }, [profileDetail]);

  const getNameforContact = (item: any) => {
    let numbr = checkAllNumbersInDB2(item.phoneNumber);
    let data = getContactInLocalDBWithNumber(numbr);

    if (data != undefined) {
      if (data.firstName) {
        if (data.firstName.length > 0) {
          if (data.lastName) {
            return data.firstName + ' ' + data.lastName;
          } else {
            return data.firstName;
          }
        } else {
          return data.phoneNumber;
        }
      } else {
        return data.phoneNumber;
      }
    } else {
      return item.firstName + ' ' + item.lastName;
    }
  };
  const onCall = () => {
    if (!dialNumber || String(dialNumber).trim().length === 0) {
      showMessage('Phone number not available');
      return;
    }

    if (Platform.OS === 'android') {
      DemoClass.MakeACall(String(dialNumber), callingSim ? '0' : '1');
    } else {
      Linking.openURL(`tel:${dialNumber}`);
    }
  };
  const onCallHistory = () => {
    const phone = dialNumber.includes('+91') ? dialNumber : `+91${dialNumber}`;
    navigation.navigate('CallHistory', {
      data: {
        limit: 100,
        type: 'history',
        filter: { phoneNumbers: phone },
      },
    });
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

  // const onRemindMe = () => {
  //   setShowReminder(true);
  // };
  const sendReminder = (note: any, time: any) => {
    console.log('deedeedeed');
    console.log('');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (data.userId) {
      const body = {
        type: 'reminder',
        recievers: [data.userId],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: data.phoneNumber,
          firstName: data.firstName,
          lastName: data.lastName,
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      // socket.emit('ShareContacts', body, confirmSharedR);
      socket.emit('ShareContacts', body, (response: any) => confirmSharedR(response, body));

    } else {
      const body = {
        type: 'reminder',
        recievers: [],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: data.phoneNumber,
          firstName: data.firstName,
          lastName: data.lastName,
        },
        token: userData.token,
      };
      console.log('body non app user', JSON.stringify(body));

      socket.emit('ShareContacts', body, (response: any) => confirmSharedR(response, body));
    }
  };
  const confirmSharedR = (response: any, eventData: any) => {
    console.log('res', JSON.stringify(response));
    console.log('eventData', JSON.stringify(eventData));

    if (response.status) {
      showMessage(response.message);
      setReminder(eventData);
      dispatch(getProfileTimeline({ userId: data.userId }));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };
  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const name = data?.firstName + ' ' + data?.lastName || '';
    const triggerAtMillis = convertToTimestamp(data.eventData.time);
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      dialNumber,
    );
    setRemindPop(false);
  };


  console.log('remindme pop==>', remindPop);

  const onShareLocation = async () => {
    const granted = await hasLocationPermission();
    if (!granted) return showMessage('Location permission denied');

    Geolocation.getCurrentPosition(
      position => {
        const url = `https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;
        Linking.openURL(`sms:${dialNumber}?body=${url}`);
      },
      error => showMessage(error.message),
      { enableHighAccuracy: true },
    );
  };
  const handleFavouritePress = (phone: PhoneItem) => {
    const selectedNumber = phone.number;

    const normalizedAlternateNumbers = normalizeAlternateNumbers(
      data2.alternateNumber,
    );

    const updatedData = {
      ...data2,
      defaultNumber: selectedNumber,
      alternateNumber: normalizedAlternateNumbers,
    };

    setData2(updatedData);
    setDialNumber(selectedNumber);

    updateContact(
      updatedData.recordID,
      updatedData.rawContactId,
      updatedData.firstName + ' ' + updatedData.lastName,
      normalizedAlternateNumbers, // ✅ ARRAY ONLY
      updatedData,
    ).then(() => {
      dispatch({ type: UPDATE_DEFAULT_NUMBER, data: updatedData });
      showMessage('Default number updated');
    });
  };

  const onSpam = () => {
    setSpamButtonType('spam');
    setShowSpam(true);
  };
  const onBlock = () => {
    setBlockButtonType('block');
    setShowBlock(true);
  };
  const onDelete = () => {
    setShowDelete(true);
  };
  const onBackPress = () => {
    if (timeline) {
      navigation.setParams({ timeline: false });
    } else {
      navigation.goBack();
    }
  };

  const updateContact = async (
    recordID: string,
    rawID: string,
    newDisplayName: string,
    phoneNumbers: any,
    myData: any,
  ) => {
    try {
      const response = await new Promise((resolve, reject) => {
        NativeModules.CallModule.updateContact(
          recordID,
          rawID,
          newDisplayName,
          phoneNumbers,
          myData,
          (successMessage: any) => resolve(successMessage),
          (errorMessage: any) => reject(errorMessage),
        );
      });
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  const checkAllNumbersInDB2 = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);

    if (checkContactInLocalDBNum(normalizedNumber)) {
      return normalizedNumber;
    }
    if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
      return `+91${normalizedNumber}`;
    }
    if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
      return `0${normalizedNumber}`;
    }

    return false;
  };

  const checkAllNumbersInDB = (data: any) => {
    let alternateNumberArray: string[];
    if (typeof data.alternateNumber === 'string') {
      try {
        const parsed = JSON.parse(data.alternateNumber);
        if (Array.isArray(parsed)) {
          alternateNumberArray = parsed;
        } else {
          alternateNumberArray = [data.alternateNumber];
        }
      } catch (error) {
        console.error(
          'Failed to parse alternateNumber, treating as single number:',
          error,
        );
        alternateNumberArray = [data.alternateNumber];
      }
    } else if (Array.isArray(data.alternateNumber)) {
      alternateNumberArray = data.alternateNumber;
    } else {
      alternateNumberArray = [];
    }

    for (const number of alternateNumberArray) {
      const normalizedNumber = normalizePhoneNumber(number);
      if (checkContactInLocalDBNum(normalizedNumber)) {
        return true;
      }
      if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
        return true;
      }
      if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
        return true;
      }
    }
    return false;
  };

  // useEffect(() => {
  //   if (isEditable) usernameRef.current.focus();
  // }, [isEditable]);

  const onClickEdit = () => {
    setEditable(prevState => !prevState);
  };

  const openGallery = () => {
    if (!isEditable) return;
    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
    }).then(image => {
      setProfile(image.path);
    });
  };

  const handleBackPress = () => {
    if (comingFrom === 'recentscreen') {
      if (props.route.params?.onGoBack) {
        props.route.params.onGoBack(updatetext);
      }
    }
    navigation.goBack();
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleBackPress();
        return true;
      },
    );

    return () => backHandler.remove();
  }, []);

  // --- UNIFIED SAVE LOGIC ---
  const onSaveOrUpdate = () => {
    dispatch(updateLoaderStatus(true));

    // 1. Handle "My Profile" Edit (Your existing functionality)
    if (comingFrom === 'myContact') {
      let formData = new FormData();
      const name = username.split(' ');
      formData.append('firstName', name[0]);
      formData.append('lastName', name.slice(1).join(' '));
      formData.append('designation', designation);
      formData.append('company', company);
      // ... (keep your existing formData appends here)
      if (profile !== url.ImageURL + profileDetail.profile) {
        let img: any = { name: 'profile.jpg', type: 'image/jpeg', uri: profile };
        formData.append('profile', img);
      }
      dispatch(editProfile(formData));
      setEditable(false);
      dispatch(updateLoaderStatus(false));
      return;
    }

    // 2. Handle "New/Existing Contact" Save
    if (username.length === 0) {
      showMessage('Please enter name');
      dispatch(updateLoaderStatus(false));
      return;
    }

    const nameParts = username.split(' ');
    const fName = nameParts[0];
    const lName = nameParts.slice(1).join(' ') || '';

    // Construct Object
    let updatedData = {
      ...data2,
      firstName: fName,
      lastName: lName,
      name: username,
      phoneNumber: dialNumber || data.phoneNumber,
      designation: designation,
      company: company,
      // Ensure numbers are arrays
      alternateNumber: normalizeAlternateNumbers(data2?.alternateNumber),
      recordID: data2.recordID || Date.now().toString(),
    };

    if (isSaved) {
      // UPDATE EXISTING
      NativeModules.CallModule.updateContact(
        updatedData.recordID, updatedData.rawContactId, username, updatedData.alternateNumber, updatedData,
        (success: any) => {
          setData2(updatedData);
          setEditable(false);
          dispatch({ type: UPDATE_PROFILE_NUMBER, data: updatedData });
          addContactToDB(updatedData);
          showMessage('Contact Updated');
          dispatch(updateLoaderStatus(false));
        },
        (err: any) => dispatch(updateLoaderStatus(false))
      );
    } else {
      // CREATE NEW
      NativeModules.CallModule.createContact(
        username, [dialNumber || data.phoneNumber], updatedData,
        (success: any) => {
          showMessage('Contact Saved.');
          setSaved(true);
          setEditable(false);
          addContactToDB(updatedData);

          const updatedContacts = [...contactData, updatedData].sort((a, b) => (a.firstName || '').localeCompare(b.firstName || ''));
          dispatch({ type: SET_CONTACTS, data: updatedContacts });
          dispatch(updateLoaderStatus(false));
          // Optional: navigation.goBack();
        },
        (err: any) => {
          console.error(err);
          showMessage('Failed to create contact.');
          dispatch(updateLoaderStatus(false));
        }
      );
    }
  };

  const addToFavourite = () => {
    dispatch(addFavourite(profileDetail));
  };

  const shareContact = () => {
    navigation.navigate('SelectContact', { data: data, comingFrom: 'profile' });
  };

  const handleTabChange = (index: any) => {
    setActiveIndex(index);

    if (index === 0) {
      setEditButtonVisible(true);
    } else {
      setEditButtonVisible(false);
    }

    if (data.profileType === 3) {
      if (index === 1) {
        if (isEditable) {
          setEditable(false);
        }
        setUsername(data.businessUser.buisnessname);
        setDesignation('');
        setCompany(data.businessUser.category);
        setProfile(url.ImageURL + data?.businessUser.profile);
      } else {
        setUsername(data?.firstName + ' ' + data?.lastName);
        setProfile(url.ImageURL + data?.profile);
        setDesignation(data?.designation);
        setCompany(data?.company);
      }
    }
  };

  const onSaveContact = () => {
    dispatch(updateLoaderStatus(true));
    if (username.length == 0) {
      showMessage('Please enter name');
      return;
    }
    const name = username.split(' ');

    let array2 = [];
    array2.push(profileDetail?.phoneNumber);

    const newContact = {
      firstName: name[0],
      lastName: name.slice(1).join(' ') || '',
      phoneNumber: profileDetail?.phoneNumber ?? '',
      alternateNumber: array2 ?? [],
      userId: profileDetail?._id ?? '',
      profile: profileDetail?.profile ?? '',
      userStatus: profileDetail?.userStatus ?? '',
      currentCity: profileDetail?.currentCity ?? '',
      isAlreadyRegistered: profileDetail?.isAlreadyRegistered ?? false,
      homeCity: profileDetail?.homeCity ?? '',
      designation: profileDetail?.designation ?? '',
      company: profileDetail?.company ?? '',
      emailId: profileDetail?.emailId ?? '',
      upiId: profileDetail?.upiId ?? '',
      bloodGroup: profileDetail?.bloodGroup ?? '',
      userQr: profileDetail?.userQr ?? '',
      isFavourite: profileDetail?.isFavourite ?? false,
      isBuniness: profileDetail?.isBuniness ?? false,
      businessUser: profileDetail?.businessUser ?? '',
      profileType: profileDetail?.profileType ?? 0,
      type: profileDetail?.type ?? '',
      defaultNumber: profileDetail?.phoneNumber ?? '',
      groups: '[{"id": 1, "name": "Public"}]',
    };

    setData2(newContact);

    createContact(username, array2, newContact)
      .then(response => {
        showMessage('Contact Saved.');
        setSaved(true);
        const updatedContacts = [...contactData, newContact].sort((a, b) =>
          (a.firstName || '').localeCompare(b.firstName || ''),
        );

        dispatch({ type: SET_CONTACTS, data: updatedContacts });

        dispatch(updateLoaderStatus(false));

        navigation.goBack();
        showMessage('Contact Created.');
      })
      .catch(error => {
        console.error('Error updating contact:', error);
        showMessage('Failed to create contact.');
      });
  };

  const createContact = async (
    newDisplayName: string,
    phoneNumbers: any,
    newContact: any,
  ) => {
    try {
      const response = await new Promise((resolve, reject) => {
        NativeModules.CallModule.createContact(
          newDisplayName,
          phoneNumbers,
          newContact,
          (successMessage: any) => resolve(successMessage),
          (errorMessage: any) => reject(errorMessage),
        );
      });
      console.log('new Contact added response' + response);
    } catch (error) {
      console.error(error);
    }
  };

  const AskToContact = () => {
    if (!socket.connected) {
      showMessage('Oops!, Socket not connected');
      return;
    }

    const body = {
      type: 'friendRequest',
      recievers: [data._id],
      eventData: {
        firstName: data.firstName,
        lastName: data.lastName,
        profile: data.profile,
        userId: data._id,
        phoneNumber: data.phoneNumber,
        alternateNumber: data.alternateNumber,
        status: 'pending',
      },
      token: userData.token,
    };
    setData2((prevData: any) => ({
      ...prevData,
      isFriendRequestSent: 'pending',
    }));
    socket.emit('ShareContacts', body, confirmSingleShared);
  };

  const confirmSingleShared = (response: any) => {
    showMessage('Connection Request send successfully');
  };

  const onExchangeContact = () => {
    if (!socket.connected) {
      socket.connect();
      showMessage('Oops, Socket not connected');
      return;
    }
    const body = {
      recievers: data.id,
      type: 'exchangeRequest',
      eventData: {
        firstName: userData?.firstName,
        lastName: userData?.lastName,
        phoneNumber: userData?.phoneNumber,
        alternateNumber: userData?.alternateNumber,
        userId: userData?._id,
        profile: userData?.profile,
        userStatus: '',
        currentCity: userData?.currentCity,
        isAlreadyRegistered: true,
        homeCity: userData?.homeCity,
        designation: userData?.designation,
        company: userData?.company,
        emailId: userData?.emailId,
        upiId: userData?.upiId,
        bloodGroup: userData?.bloodGroup,
        userQr: userData?.userQr,
        isFavourite: false,
        isBuniness: false,
      },
      token: userData.token,
    };

    onSaveContact();
    socket.emit('createExchangeContact', body, confirmShared);
  };

  const confirmShared = (response: any) => {
    console.log('response at: ', JSON.stringify(response));
  };

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  const getSafeImageSource = (img?: any) => {
    // Case 1: already a require() image
    if (typeof img === 'number') {
      return img;
    }

    // Case 2: valid remote image URL
    if (
      typeof img === 'string' &&
      img.length > 0 &&
      (img.startsWith('http://') || img.startsWith('https://'))
    ) {
      return { uri: img };
    }

    // Case 3: fallback image
    return require('../../Assets/Images/dummy1.png');
  };

  const userDetails: DetailItem[] = [
    {
      id: 'group',
      icon: <ContactGroupIcon width={18} height={18} />,
      label: 'Contact Group',
      value: 'Friends, Office',
    },
    {
      id: 'blood',
      icon: <BloodIcon width={18} height={18} />,
      label: 'Blood Group',
      value: data2?.bloodGroup || '-',
    },
    {
      id: 'live',
      icon: <LocationIcon width={18} height={18} />,
      label: 'Lives In',
      value: data2?.currentCity?.city
        ? `${data2.currentCity.city}, ${data2.currentCity.state}`
        : '-',
      isAddress: true,
    },
    {
      id: 'home',
      icon: <HomeIcon width={18} height={18} />,
      label: 'Home City',
      value: data2?.homeCity?.city
        ? `${data2.homeCity.city}, ${data2.homeCity.state}`
        : '-',
      isAddress: true,
    },
    {
      id: 'upi',
      icon: <UpiIcon width={18} height={18} />,
      label: 'UPI Id',
      value: data2?.upiId || '-',
      copyable: !!data2?.upiId,
    },
    {
      id: 'email',
      icon: <EmailIcon width={18} height={18} />,
      label: 'Email Id',
      value: data2?.emailId || '-',
      copyable: !!data2?.emailId,
    },
  ];
  //   const handleFavouritePress = (phone: PhoneNumber) => {
  //   setPhones(prev =>
  //     prev.map(p =>
  //       p.id === phone.id
  //         ? { ...p, isPrimary: !p.isPrimary }
  //         : p
  //     )
  //   );
  // };
  const getPhoneArray = (alternateNumber: any): string[] => {
    if (!alternateNumber) return [];

    // If already array
    if (Array.isArray(alternateNumber)) {
      return alternateNumber;
    }

    // If JSON string
    if (typeof alternateNumber === 'string') {
      try {
        const parsed = JSON.parse(alternateNumber);
        return Array.isArray(parsed) ? parsed : [alternateNumber];
      } catch {
        return [alternateNumber];
      }
    }

    return [];
  };

  // --- FIX: Include Primary Number in the Display List ---
  const allUniqueNumbers = new Set<string>();
  // 1. Add Primary Number (if exists)
  if (dialNumber) allUniqueNumbers.add(dialNumber);
  // 2. Add Alternate Numbers
  normalizeAlternateNumbers(data2?.alternateNumber).forEach(num => allUniqueNumbers.add(num));

  const phoneNumbers: PhoneItem[] = Array.from(allUniqueNumbers).map((num, index) => ({
    id: `${index}`,
    number: num,
  }));


  if (timeline) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
        <StatusBar
          backgroundColor={Colors.white}
          barStyle="dark-content"
          translucent={false}
        />
        {/* Render TimelineTab directly without ScrollView */}
        <TimelineTab localData={data2} comingFrom="CompleteProfile" />
      </SafeAreaView>
    );
  }

  // ---------------------------------------------------------
  // 7. RENDER - SCENARIO B: PROFILE MODE (DEFAULT)
  // ---------------------------------------------------------
  return (
    <SafeAreaView style={newStyles.container}>
      <StatusBar
        backgroundColor={Colors.f5}
        barStyle="dark-content"
        translucent={false}
      />
      <ScrollView style={newStyles.scrollView}>
        <View style={newStyles.headerWrapper}>

          {/* HEADER BACK */}
          <View style={{ flex: 1 }}>
            <HeaderBack
              title="User Profile"
              backgroundColor={Colors.f5}
              color={Colors.hex_292929}
              height={72}
              onBackPress={handleBackPress}
            />

            {/* PROFILE INFO & AVATAR */}
            <ProfileHeader
              avatarSource={getSafeImageSource(profile)}
              name={username}
              // Logic to show subtitle OR empty string (so inputs aren't hidden)
              subtitle={
                designation && company
                  ? `${designation} at ${company}`
                  : designation || company || ' '
              }
              isEditing={isEditable} // This ensures inputs show up when saving/editing
              onEditToggle={() => {
                // Allow toggling edit mode ONLY if contact is already saved.
                // If it's a new contact, they shouldn't be able to turn off edit mode until saved.
                if (isSaved) setEditable(!isEditable);
              }}
              onAvatarPress={openGallery}

              // --- ADD THESE NEW PROPS ---
              namePlaceholder="Enter Name Here"

              // Pass state directly so 1-character bug is fixed
              designationValue={designation}
              companyValue={company}

              // Pass change handlers
              onNameChange={(val) => setUsername(val)}
              onDesignationChange={(val) => setDesignation(val)}
              onCompanyChange={(val) => setCompany(val)}

              // Add specific placeholders for organization
              designationPlaceholder="Designation (e.g. CEO)"
              companyPlaceholder="Organization (e.g. Google)"

              icons={[
                {
                  key: 'like',
                  Icon: profileDetail?.isFavourite ? LikeIconFilled : LikeIcon,
                  onPress: addToFavourite,
                },
                {
                  key: 'share',
                  Icon: ShareIcon,
                  onPress: shareContact,
                },
                {
                  key: 'message',
                  Icon: MessageIcon,
                  onPress: () => {
                    navigation.setParams({ timeline: true });
                  },
                },
              ]}

            />

            {/* --- FIX: EDITABLE PHONE NUMBER INPUT --- */}
            {isEditable && (
              <View style={newStyles.editablePhoneContainer}>
                <Text style={newStyles.label}>Mobile Number</Text>
                <TextInput
                  style={newStyles.phoneInput}
                  value={dialNumber || ''}
                  onChangeText={setDialNumber}
                  keyboardType="phone-pad"
                  placeholder="Enter Phone Number"
                  placeholderTextColor={Colors.hex_999}
                />
              </View>
            )}

            {/* STATUS */}
            {/* Only show Status if we are NOT in edit mode */}
            {!isEditable && (
              <View style={newStyles.containerstatus}>
                <Text style={newStyles.label}>Status</Text>
                <Text style={newStyles.value}>
                  {/* Check Redux first, then Local Data, then Fallback */}
                  {profileDetail?.userStatus || data2?.userStatus || 'Not a Dyler User'}
                </Text>
              </View>
            )}

            {/* ACTION GRID (Call, History, etc) */}
            <View style={newStyles.containers}>
              <TouchableOpacity style={newStyles.card} onPress={onCall}>
                <CallerIcon width={20} height={20} />
                <Text style={newStyles.text}>Call</Text>
              </TouchableOpacity>

              <TouchableOpacity style={newStyles.card} onPress={onCallHistory}>
                <CallHistoryIcon width={20} height={20} />
                <Text style={newStyles.text}>Call History</Text>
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

            {/* PHONE NUMBERS LIST */}
            {phoneNumbers.length > 0 && (
              <PhoneList
                phones={phoneNumbers}
                defaultNumber={data2.defaultNumber}
                onCopy={item => {
                  Clipboard.setString(item.number);
                  showMessage('Number copied');
                }}
                onFavouritePress={handleFavouritePress}
              />
            )}

            {/* PERSONAL DETAILS */}
            <PersonalDetails
              title="User Details"
              details={userDetails}
              onCopy={item => {
                if (item.value) {
                  Clipboard.setString(item.value);
                  showMessage(`${item.label} copied`);
                }
              }}
              onActionPress={item => {
                if (item.actionType === 'visit') {
                  Linking.openURL(item.value);
                }
              }}
            />

            {/* BOTTOM BUTTONS (Spam, Block, Delete) */}
            {!isEditable && isSaved && (
              <View style={newStyles.containerbutton}>
                <TouchableOpacity style={newStyles.outlineButton} onPress={onSpam}>
                  <SpamIcon width={20} height={20} style={newStyles.iconOrange} />
                  <Text style={newStyles.outlineText}>Spam</Text>
                </TouchableOpacity>

                <TouchableOpacity style={newStyles.outlineButtonRed} onPress={onBlock}>
                  <BlockIcon width={20} height={20} style={newStyles.iconRed} />
                  <Text style={newStyles.outlineTextRed}>Block</Text>
                </TouchableOpacity>

                <TouchableOpacity style={newStyles.deleteButtonnew} onPress={onDelete}>
                  <DeleteIcon width={20} height={20} style={newStyles.iconWhite} />
                  <Text style={newStyles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}

          </View>
        </View>
      </ScrollView>
      {isEditable && (
        <View style={newStyles.bottomSaveWrapper}>
          <TouchableOpacity
            style={newStyles.bottomSaveBtn}
            onPress={onSaveOrUpdate} // Calls your existing save logic
          >
            <Text style={newStyles.bottomSaveText}>
              {isSaved ? "Update Contact" : "Save Contact"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* --- MODALS (Placed outside ScrollView but inside SafeAreaView) --- */}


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

const newStyles = {
  container: {
    flex: 1,
    backgroundColor: Colors.f5,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.f5,
  },
  headerWrapper: {
    flex: 1,
  },
  containers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  editablePhoneContainer: {
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 5,
  },
  phoneInput: {
    fontSize: fontSize.font16,
    color: Colors.hex_292929,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_e0e0e0,
    paddingVertical: 8,
    fontFamily: fontType.Manrope, // Assuming font family usage
  },
  card: {
    width: '48%',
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
  containerstatus: {
    paddingHorizontal: 16,
    marginTop: 0,
    marginBottom: 8,
  },
  label: {
    fontSize: fontSize.font14,
    color: Colors.hex_828282,
    marginBottom: 4,
  },
  value: {
    fontSize: fontSize.font16,
    color: Colors.hex_292929,
    fontWeight: '500',
  },
  containerbutton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 28,
    marginBottom: 24,
  },
  outlineButton: {
    width: '31%',
    height: 78,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.hex_FF8A3D,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  outlineButtonRed: {
    width: '31%',
    height: 78,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.hex_ff4d4d,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  deleteButtonnew: {
    width: '31%',
    height: 78,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.hex_ff4d4d,
  },
  iconOrange: {
    width: 22,
    height: 22,
    tintColor: Colors.hex_ff4d4d,
    marginBottom: 6,
  },
  iconRed: {
    width: 22,
    height: 22,
    tintColor: Colors.hex_ff4d4d,
    marginBottom: 6,
  },
  iconWhite: {
    width: 22,
    height: 22,
    tintColor: Colors.white,
    marginBottom: 6,
  },
  outlineText: {
    fontSize: fontSize.font14,
    fontWeight: '500',
    color: Colors.hex_ff4d4d,
    fontFamily: fontType.Manrope,
  },
  outlineTextRed: {
    fontSize: fontSize.font14,
    fontWeight: '500',
    color: Colors.hex_ff4d4d,
    fontFamily: fontType.Manrope,
  },
  deleteText: {
    fontSize: fontSize.font14,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: fontType.Manrope,
  },
  bottomSaveWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.hex_fff,
    padding: 16,
    borderTopWidth: 1,
    borderColor: Colors.hex_E6E6E6,
    elevation: 10, // Shadow for Android
    shadowColor: Colors.hex_000, // Shadow for iOS
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bottomSaveBtn: {
    backgroundColor: Colors.hex_111, // Black button
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSaveText: {
    color: Colors.hex_fff as const,
    fontSize: fontSize.font16,
    fontWeight: '600' as const,
    fontFamily: fontType.Manrope,
  },

};

export default SavedContactProfile;

