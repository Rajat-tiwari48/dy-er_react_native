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
//     <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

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
//                 color={profileDetail?.isFavourite ? '#FF4D4F' : '#000'}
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
//               color={i === 0 ? '#000' : '#CCC'}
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
//       color={danger ? '#fff' : '#FF4D4F'}
//     />
//     <Text style={[styles.bottomText, danger && { color: '#fff' }]}>
//       {label}
//     </Text>
//   </View>
// );

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#FAFAFA' },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 16,
//   },

//   headerTitle: { fontSize: 16, fontWeight: '600' },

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
//   name: { fontSize: 22, fontWeight: '700' },
//   subText: { fontSize: 14, color: '#666' },

//   card: {
//     backgroundColor: '#fff',
//     marginTop: 10,
//     padding: 16,
//   },

//   label: { fontSize: 13, color: '#999', marginBottom: 8 },
//   value: { fontSize: 14, color: '#333' },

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
//     backgroundColor: '#fff',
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
//   rowText: { fontSize: 15 },

//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 10,
//   },

//   detailLabel: { color: '#666' },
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
//     borderColor: '#FF4D4F',
//   },

//   bottomText: { marginTop: 4, color: '#FF4D4F' },

//   danger: {
//     backgroundColor: '#FF4D4F',
//     borderColor: '#FF4D4F',
//   },
// });

// export default SavedContactProfile;

import React, {useEffect, useRef, useState} from 'react';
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
} from 'react-native';
import {
  Button,
  CustomButton,
  CustomImage,
  ProfileImage,
  TabView,
} from '../../Component';
import {Icons, Images, colors, matrics, url} from '../../Theme';
import styles from './Styles';
import {useDispatch, useSelector} from 'react-redux';
import {
  addFavourite,
  editProfile,
  getProfileTimeline,
  updateLoaderStatus,
  updateSwitchProfile,
} from '../../Redux/Actions/UserAction';
import Contacts, {PhoneNumber} from 'react-native-contacts';
import {getDisplayName, normalizePhoneNumber, showMessage} from '../../Utils';
import {SafeAreaView} from 'react-native-safe-area-context';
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
import {GLOBAL_VARIABLE} from '../../Navigation/StackNavigator';
import HeaderBack from './NewProfile/components/HeaderBack';
import ProfileHeader from './NewProfile/profileComponents/ProfileHeader';
import PersonalDetails, {
  DetailItem,
} from '../Profile/NewProfile/profileComponents/PersonalDetails';
import PhoneList, {
  PhoneItem,
} from '../../Screens/Profile/NewProfile/profileComponents/PhoneList';
import Clipboard from '@react-native-clipboard/clipboard';
import {Linking, Alert} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {hasLocationPermission, convertToTimestamp} from '../../Utils';
import ReminderModal from '../../Component/ReminderModal';
import SpamAlert from '../../Component/PopUp/SpamAlert';
import BlockAlert from '../../Component/PopUp/BlockAlert';
import DeleteAlert from '../../Component/PopUp/DeleteAlert';
import {useProfileActions} from './useProfileActions';

const {DemoClass, AlarmModule} = NativeModules;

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

  const {navigation} = props;
  const {data, timeline = false, comingFrom} = props.route.params;
  const dispatch = useDispatch();
  const [data2, setData2] = useState(data);
  const [activeIndex, setActiveIndex] = useState(timeline ? 1 : 0);
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(true);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState(
    data?.firstName + ' ' + data?.lastName,
  );
  const [comingFromState, setComingFromState] = useState(comingFrom);

  const [designation, setDesignation] = useState(data?.designation);
  const [company, setCompany] = useState(data?.company);
  const [defaultNumber, setdefaultNumber] = useState(data2?.defaultNumber);

  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState(
    data?.profile ? `${url.ImageURL}${data.profile}` : null,
  );
  const actions = useProfileActions(data2, dialNumber, navigation);

  const userData = useSelector((state: any) => state.user.userData);
  const [isEditButtonVisible, setEditButtonVisible] = useState(true);
  const [updatetext, setUpdatetext] = useState('');
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const usernameRef: any = useRef(null);
  const tabsBusUser = ['Profile', 'Business Profile', 'Briefs'];
  const tabsUser = ['Profile', 'Briefs'];

  useEffect(() => {
    if (comingFrom == 'scanner') {
      setUsername(getNameforContact(data));
    } else {
      setUsername(getDisplayName(data2));
    }

    if (!socket.connected) socket.connect();
    dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});

    if (GLOBAL_VARIABLE) {
      setSaved(true);
      if (comingFrom === 'savedContact' && data.userId) {
        dispatch(getProfileTimeline({userId: data.userId}));
      }
    } else {
      if (checkAllNumbersInDB(data)) {
        setSaved(true);
        if (comingFrom === 'oldfriend') {
          setComingFromState('savedContact');
        }
      } else {
        setSaved(false);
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
        filter: {phoneNumbers: phone},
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

  const onRemindMe = () => {
    setShowReminder(true);
  };

  <ReminderModal
    isOpen={showReminder}
    onClosed={() => setShowReminder(false)}
    onPress={(note, time) => {
      const triggerAt = convertToTimestamp(time);
      AlarmModule.setReminder(username, note, triggerAt, dialNumber);
      setShowReminder(false);
    }}
  />;

  const onShareLocation = async () => {
    const granted = await hasLocationPermission();
    if (!granted) return showMessage('Location permission denied');

    Geolocation.getCurrentPosition(
      position => {
        const url = `https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;
        Linking.openURL(`sms:${dialNumber}?body=${url}`);
      },
      error => showMessage(error.message),
      {enableHighAccuracy: true},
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
      dispatch({type: UPDATE_DEFAULT_NUMBER, data: updatedData});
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
      navigation.setParams({timeline: false});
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

  useEffect(() => {
    if (isEditable) usernameRef.current.focus();
  }, [isEditable]);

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

  const onSaveChanges = (data: any) => {
    if (comingFrom !== 'myContact') {
      setLoading(true);
      const name = username.split(' ');

      let myData = {...data2};
      myData.firstName = username;
      myData.lastName = '';
      myData.alternateNumber = JSON.stringify(data?.alternateNumber);

      updateContact(
        data2.recordID,
        data2.rawContactId,
        username,
        data?.alternateNumber,
        myData,
      ).then(response => {
        setUpdatetext('update text');

        setData2(myData);
        setEditable(false);
        dispatch({type: UPDATE_PROFILE_NUMBER, data: myData});

        showMessage('Contact Updated');
        setLoading(false);
      });
    } else {
      let formData = new FormData();
      const name = username.split(' ');
      formData.append('firstName', name[0]);
      formData.append('lastName', name[1] ? name[1] : '');
      formData.append('designation', designation);
      formData.append('company', company);
      formData.append('currentCity', JSON.stringify(data.currentCity));
      formData.append('homeCity', JSON.stringify(data.homeCity));
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('alternateNumber', JSON.stringify(data?.alternateNumber));
      formData.append('emailId', data.emailId);
      formData.append('upiId', data.upiId);
      formData.append('bloodGroup', data.bloodGroup);
      if (profile !== url.ImageURL + profileDetail.profile) {
        let img: any = {
          name: 'checkkkkk.jpg',
          type: 'image/jpeg',
          uri: profile,
        };
        formData.append('profile', img);
      }
      dispatch(editProfile(formData));
      setEditable(false);
    }
  };

  const addToFavourite = () => {
    dispatch(addFavourite(profileDetail));
  };

  const shareContact = () => {
    navigation.navigate('SelectContact', {data: data, comingFrom: 'profile'});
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

        dispatch({type: SET_CONTACTS, data: updatedContacts});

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
      return {uri: img};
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

  const phoneNumbers: PhoneItem[] = normalizeAlternateNumbers(
    data2?.alternateNumber,
  ).map((num, index) => ({
    id: `${index}`,
    number: num,
  }));
  // console.log('data2', data2);

  // return (
  //   <SafeAreaView style={newStyles.container}>
  //     <ScrollView style={newStyles.scrollView}>
  //       {/* Header with dark background */}
  //       <View style={newStyles.headerWrapper}>
          

  //         {/* Profile card overlapping header */}
         

  //         {timeline ? (
  //           <View style={{flex: 1, backgroundColor: '#F5F5F5'}}>
  //             <TimelineTab localData={data2} comingFrom="CompleteProfile" />
  //           </View>
  //         ) : (
  //           <View style={{flex: 1}}>
  //             <HeaderBack
  //           title="User Profile"
  //           backgroundColor="#F5F5F5"
  //           color="#292929"
  //           height={72}
  //           onBackPress={() => {
  //             if (timeline) {
  //               navigation.setParams({timeline: false});
  //             } else {
  //               handleBackPress();
  //             }
  //           }}
  //         />
  //              <ProfileHeader
  //           avatarSource={getSafeImageSource(profile)}
  //           name={username}
  //           subtitle={
  //             designation && company
  //               ? `${designation} at ${company}`
  //               : designation || company || ' '
  //           }
  //           /* ---------- NAME ---------- */
  //           onNameChange={name => setUsername(name)}
  //           onEdit={name => setUsername(name)}
  //           /* ---------- AVATAR CLICK (SAME AS CustomButton LOGIC) ---------- */
  //           onAvatarPress={() => {
  //             if (!isEditable) {
  //               navigation.navigate('ImageViewer', {data: profile});
  //             } else {
  //               openGallery();
  //             }
  //           }}
  //           /* ---------- HEADER ICONS ---------- */
  //           icons={[
  //             {
  //               key: 'like',
  //               Icon: profileDetail?.isFavourite ? LikeIconFilled : LikeIcon,
  //               onPress: addToFavourite,
  //             },
  //             {
  //               key: 'share',
  //               Icon: ShareIcon,
  //               onPress: () => {
  //                 shareContact();
  //               },
  //             },
  //             {
  //               key: 'message',
  //               Icon: MessageIcon,
  //               onPress: () => {
  //                 // SAME message handling pattern
  //                 navigation.setParams({timeline: true});
  //               },
  //             },
  //           ]}
  //         />
  //             <View style={newStyles.containerstatus}>
  //               <Text style={newStyles.label}>Status</Text>
  //               <Text style={newStyles.value}>
  //                 {data2?.userStatus || 'Not a Dyler User'}
  //               </Text>
  //             </View>

  //             {/* Action Buttons Section */}
  //             <View style={newStyles.containers}>
  //               <TouchableOpacity style={newStyles.card} onPress={onCall}>
  //                 <CallerIcon width={20} height={20} />
  //                 <Text style={newStyles.text}>Call</Text>
  //               </TouchableOpacity>

  //               <TouchableOpacity
  //                 style={newStyles.card}
  //                 onPress={onCallHistory}>
  //                 <CallHistoryIcon width={20} height={20} />
  //                 <Text style={newStyles.text}>Call History</Text>
  //               </TouchableOpacity>

  //               <TouchableOpacity style={newStyles.card} onPress={onRemindMe}>
  //                 <ReminderIcon width={20} height={20} />
  //                 <Text style={newStyles.text}>Remind me</Text>
  //               </TouchableOpacity>

  //               <TouchableOpacity
  //                 style={newStyles.card}
  //                 onPress={onShareLocation}>
  //                 <LocationIcon width={20} height={20} />
  //                 <Text style={newStyles.text}>Location</Text>
  //               </TouchableOpacity>
  //             </View>

  //             {/* Phone Section */}
  //             {phoneNumbers.length > 0 && (
  //               <PhoneList
  //                 phones={phoneNumbers}
  //                 defaultNumber={data2.defaultNumber}
  //                 onCopy={item => {
  //                   Clipboard.setString(item.number);
  //                   showMessage('Number copied');
  //                 }}
  //                 onFavouritePress={handleFavouritePress}
  //               />
  //             )}

  //             {/* User Details Section */}
  //             <PersonalDetails
  //               title="User Details"
  //               details={userDetails}
  //               onCopy={item => {
  //                 if (item.value) {
  //                   Clipboard.setString(item.value);
  //                   showMessage(`${item.label} copied`);
  //                 }
  //               }}
  //               onActionPress={item => {
  //                 if (item.actionType === 'visit') {
  //                   Linking.openURL(item.value);
  //                 }
  //               }}
  //             />
  //             {/* Bottom Action Buttons */}
  //             <View style={newStyles.containerbutton}>
  //               {/* Spam */}
  //               <TouchableOpacity
  //                 style={newStyles.outlineButton}
  //                 onPress={onSpam}>
  //                 <SpamIcon
  //                   width={20}
  //                   height={20}
  //                   style={newStyles.iconOrange}
  //                 />
  //                 <Text style={newStyles.outlineText}>Spam</Text>
  //               </TouchableOpacity>

  //               {/* Block */}
  //               <TouchableOpacity
  //                 style={newStyles.outlineButtonRed}
  //                 onPress={onBlock}>
  //                 <BlockIcon width={20} height={20} style={newStyles.iconRed} />
  //                 <Text style={newStyles.outlineTextRed}>Block</Text>
  //               </TouchableOpacity>

  //               {/* Delete */}
  //               <TouchableOpacity
  //                 style={newStyles.deleteButtonnew}
  //                 onPress={onDelete}>
  //                 <DeleteIcon
  //                   width={20}
  //                   height={20}
  //                   style={newStyles.iconWhite}
  //                 />
  //                 <Text style={newStyles.deleteText}>Delete</Text>
  //               </TouchableOpacity>
  //             </View>
  //             {/* 🔔 REMINDER MODAL */}
  //             <ReminderModal
  //               isOpen={showReminder}
  //               onClosed={() => setShowReminder(false)}
  //               onPress={(note, time) => {
  //                 if (!dialNumber) {
  //                   showMessage('Phone number not available');
  //                   return;
  //                 }
  //                 const triggerAt = convertToTimestamp(time);
  //                 AlarmModule.setReminder(
  //                   username,
  //                   note,
  //                   triggerAt,
  //                   dialNumber,
  //                 );
  //                 setShowReminder(false);
  //                 showMessage('Reminder set');
  //               }}
  //             />

  //             {/* 🚫 SPAM ALERT */}
  //             <SpamAlert
  //               visible={showSpam}
  //               buttonType={spamButtonType}
  //               onClosed={() => setShowSpam(false)}
  //               onPress={() => {
  //                 actions.spamUser(spamButtonType);
  //                 setShowSpam(false);
  //               }}
  //             />

  //             {/* ⛔ BLOCK ALERT */}
  //             <BlockAlert
  //               visible={showBlock}
  //               buttonType={blockButtonType}
  //               onClosed={() => setShowBlock(false)}
  //               onPress={() => {
  //                 setShowBlock(false);
  //                 actions.blockUser(blockButtonType);
  //               }}
  //             />

  //             {/* 🗑️ DELETE ALERT */}
  //             <DeleteAlert
  //               visible={showDelete}
  //               onClosed={() => setShowDelete(false)}
  //               onPress={() => actions.deleteContact()}
  //             />
  //           </View>
  //         )}
  //       </View>
  //     </ScrollView>
  //   </SafeAreaView>
  // );
  if (timeline) {
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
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
      <ScrollView style={newStyles.scrollView}>
        <View style={newStyles.headerWrapper}>
          
          {/* HEADER BACK */}
          <View style={{flex: 1}}>
            <HeaderBack
              title="User Profile"
              backgroundColor="#F5F5F5"
              color="#292929"
              height={72}
              onBackPress={handleBackPress}
            />

            {/* PROFILE INFO & AVATAR */}
            <ProfileHeader
              avatarSource={getSafeImageSource(profile)}
              name={username}
              subtitle={
                designation && company
                  ? `${designation} at ${company}`
                  : designation || company || ' '
              }
              onNameChange={name => setUsername(name)}
              onEdit={name => setUsername(name)}
              onAvatarPress={() => {
                if (!isEditable) {
                  navigation.navigate('ImageViewer', {data: profile});
                } else {
                  openGallery();
                }
              }}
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
                    // Triggers the Early Return (Timeline Mode)
                    navigation.setParams({timeline: true});
                  },
                },
              ]}
            />

            {/* STATUS */}
            <View style={newStyles.containerstatus}>
              <Text style={newStyles.label}>Status</Text>
              <Text style={newStyles.value}>
                {data2?.userStatus || 'Not a Dyler User'}
              </Text>
            </View>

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

              <TouchableOpacity style={newStyles.card} onPress={onRemindMe}>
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

          </View>
        </View>
      </ScrollView>

      {/* --- MODALS (Placed outside ScrollView but inside SafeAreaView) --- */}
      
      <ReminderModal
        isOpen={showReminder}
        onClosed={() => setShowReminder(false)}
        onPress={(note, time) => {
          if (!dialNumber) return showMessage('Phone number not available');
          const triggerAt = convertToTimestamp(time);
          AlarmModule.setReminder(username, note, triggerAt, dialNumber);
          setShowReminder(false);
          showMessage('Reminder set');
        }}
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
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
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
  card: {
    width: '48%',
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: '#2E2E2E',
    marginRight: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2E2E2E',
    fontFamily: 'Manrope',
    marginLeft: 15,
  },
  containerstatus: {
    paddingHorizontal: 16,
    marginTop: 0,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#828282',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#292929',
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
    borderColor: '#FF8A3D',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  outlineButtonRed: {
    width: '31%',
    height: 78,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#FF4D4D',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  deleteButtonnew: {
    width: '31%',
    height: 78,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF4D4D',
  },
  iconOrange: {
    width: 22,
    height: 22,
    tintColor: '#FF4D4D',
    marginBottom: 6,
  },
  iconRed: {
    width: 22,
    height: 22,
    tintColor: '#FF4D4D',
    marginBottom: 6,
  },
  iconWhite: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
    marginBottom: 6,
  },
  outlineText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF4D4D',
    fontFamily: 'Manrope',
  },
  outlineTextRed: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF4D4D',
    fontFamily: 'Manrope',
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: 'Manrope',
  },
  
};

export default SavedContactProfile;
