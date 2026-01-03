// import React, {useCallback, useEffect, useState} from 'react';
// import {
//   View,
//   ScrollView,
//   Alert,
//   Platform,
//   NativeModules,
//   NativeEventEmitter,
//   DeviceEventEmitter,
//   Linking,
// } from 'react-native';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import {useDispatch, useSelector} from 'react-redux';
// import {Icons, colors, matrics} from '../../../Theme';
// import mainStyle from '../../../Theme/Styles';
// import CustomImage from '../../../Component/CustomImage';
// import Clipboard from '@react-native-clipboard/clipboard';
// import GooglePlaces from '../../../Component/GooglePlaces';
// import BottomSheet from '../../../Component/BottomSheet';
// import NumberView from './NumberView';
// import CallNoteView from './CallNoteView';
// import GroupsView from './GroupsView';
// import ProfileActionsView from './ProfileActionsView';
// import IdsView from './IdsViews';
// import BioDetailsView from './BioDetailsView';
// import CallNote from '../../../Component/CallNote';
// import ReminderModal from '../../../Component/ReminderModal';
// import Geolocation from 'react-native-geolocation-service';
// import StatusView from './StatusView';
// import MyContactNumberView from './MyContactNumberView';
// import SavedContactNumberView from './SavedContactNumberView';
// import {
//   SET_CONTACTS,
//   UPDATE_BLOCK_STATUS,
//   UPDATE_DEFAULT_NUMBER,
//   UPDATE_SPAM_STATUS,
// } from '../../../Redux/Constants';
// import {
//   getProfileTimeline,
//   updateLoaderStatus,
// } from '../../../Redux/Actions/UserAction';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDB,
//   getContactInLocalDBWithNumber,
//   removeContactFromDB,
// } from '../../../LocalDB/ContactDB';
// import Contacts from 'react-native-contacts';
// import {updateGroupByContact} from '../../../Redux/Actions/DeviceDataAction';
// import {
//   _createLinks,
//   bloodGroups,
//   checkEmail,
//   convertToTimestamp,
//   getSIMInfo,
//   hasLocationPermission,
//   normalizePhoneNumber,
//   showMessage,
// } from '../../../Utils';
// import socket from '../../../Utils/socket';
// import SpamAlert from '../../../Component/PopUp/SpamAlert';
// import BlockAlert from '../../../Component/PopUp/BlockAlert';
// import DeleteAlert from '../../../Component/PopUp/DeleteAlert';
// import LocationAlert from '../../../Component/PopUp/LocationAlert';
// import NoUserLocationAlert from '../../../Component/PopUp/NoUserLocationAlert';
// import NoUserCallNote from '../../../Component/PopUp/NoUserCallNote';

// interface city {
//   cityName: string;
//   longitude: string | number;
//   latitude: string | number;
// }

// const {DemoPackage} = NativeModules;
// const {AlarmModule} = NativeModules;
// const {CallModule} = NativeModules;

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }
// const UserProfileTab = (props: any) => {
//   const {localData, editable, onSave, isSaved, comingFrom} = props;
//   const navigation: any = useNavigation();
//   const dispatch = useDispatch();
//   const contactData = useSelector((state: any) => state.deviceData.contactData);
//   const profileDetail = useSelector((state: any) => state.user.profileDetail);
//   const isProfileDetailLoading = useSelector(
//     (state: any) => state.user.isProfileDetailLoading,
//   );
//   const userData = useSelector((state: any) => state.user.userData);
//   const isConnected = useSelector((state:any) => state.NetworkReducer.isConnected);

//   const [profileData, setProfileData] = useState(localData);
//   const [currentCallNote, setCurrentCallNote] = useState('');
//   const [homeCity, setHomeCity] = useState<city>(localData.homeCity);
//   const [email, setEmail] = useState(localData?.emailId);
//   const [upi, setUpi] = useState(localData?.upiId);
//   const [phoneNumber, setPhoneNumber] = useState(localData?.phoneNumber);
//   const [cityType, setCityType] = useState('current');
//   const [showCityModal, setCityModal] = useState(false);
//   const [bloodGroup, setBloodGroup] = useState(localData?.bloodGroup);
//   const [showBloodModal, setBloodModal] = useState(false);
//   const [callNotePop, setCallnotePop] = useState(false);
//   const [remindPop, setRemindPop] = useState(false);
//   const [itemData, setItemData] = useState(localData);
//   const [phoneNumber2, setPhoneNumber2] = useState('');
//   const [phoneNumber3, setPhoneNumber3] = useState('');
//   const [phoneNumber4, setPhoneNumber4] = useState('');
//   const [verifyNumber, setVerifyNum] = useState('');
//   const [GroupPayload, setGroupPayload] = useState({});
//   const [defaultNumber, setdefaultNumber] = useState(itemData?.defaultNumber);
//   const [dialNumber, setdialNumber] = useState(itemData?.defaultNumber);
//   const [callingSim, setCallingSim] = useState(true);
//   const [count, setCount] = useState(0);
//   const [isSpam, setSpam] = useState(false);
//   const [isblock, setBlock] = useState(false);
//   const [isdelete, setDelete] = useState(false);
//   const [islocation, setLocation] = useState(false);
//   const [isnouserlocation, setNoUserLocation] = useState(false);
//   const [isnouserCallNote, setNoUserCallNote] = useState(false);
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const [loading, setLoading] = useState(false);

//   const [buttonType, setButtonType] = useState('');

//   // console.log('localData', JSON.stringify(localData));
//   useFocusEffect(
//     useCallback(() => {
//       // setdefaultNumber(updateDefaultNumber(itemData));
//     }, [defaultNumber]),
//   );

//   useEffect(() => {
//     const eventEmitter = new NativeEventEmitter(DemoPackage);
//     const subscription = eventEmitter.addListener(
//       'LocationEvent',
//       onShareLocation,
//     );
//     return () => subscription.remove();
//   }, []);

//   useEffect(() => {
//     const fetchSIMInfo = async () => {
//       try {
//         const result: any = await getSIMInfo();
//         // console.log("result",JSON.stringify(result));

//         setSimInfoList(result); // Save in state
//       } catch (error) {
//         console.error('Failed to fetch SIM Info:', error);
//       }
//     };
//     fetchSIMInfo();
//   }, []);

//   useEffect(() => {
//     setProfileData(localData);
//   }, [localData, itemData]);

//   useEffect(() => {
//     // Parse and process alternateNumber
//     let arr = parsePhoneNumbers(itemData.alternateNumber);
//     console.log('arr', arr);

//     // Remove duplicate numbers
//     arr = arr.filter(
//       (number: any, index: any) => arr.indexOf(number) === index,
//     );

//     // Check if alternateNumber has actually changed
//     const isEqual =
//       JSON.stringify(arr) === JSON.stringify(itemData.alternateNumber);
//     console.log('isEqual', isEqual);

//     if (!isEqual) {
//       // Only update state if alternateNumber is different
//       const updatedItemData = {
//         ...itemData,
//         alternateNumber: arr,
//       };
//       setItemData(updatedItemData);
//       setCount(arr.length);

//       console.log('count', count);

//       // Update additional phone numbers
//       if (arr[1]) setPhoneNumber2(arr[1]);
//       if (arr[2]) setPhoneNumber3(arr[2]);
//       if (arr[3]) setPhoneNumber4(arr[3]);
//     }
//   }, [itemData.alternateNumber]); // Depend only on alternateNumber

//   useEffect(() => {
//     // Parse and process alternateNumber
//     let arr = parsePhoneNumbers(itemData.alternateNumber);
//     console.log('arr', arr);

//     // Remove duplicate numbers
//     arr = arr.filter(
//       (number: any, index: any) => arr.indexOf(number) === index,
//     );

//     // Only update state if alternateNumber is different
//     const updatedItemData = {
//       ...itemData,
//       alternateNumber: arr,
//     };
//     setItemData(updatedItemData);
//     setCount(arr.length);

//     console.log('count', count);

//     // Update additional phone numbers
//     if (arr[1]) setPhoneNumber2(arr[1]);
//     if (arr[2]) setPhoneNumber3(arr[2]);
//     if (arr[3]) setPhoneNumber4(arr[3]);
//   }, []);

//   useEffect(() => {
//     DeviceEventEmitter.addListener('CustomEvent', onSessionConnect);
//     return () => DeviceEventEmitter.removeAllListeners('CustomEvent');
//   }, []);

//   const onCopyText = (text: string) => {
//     Clipboard.setString(text);
//     // showMessage('Text Copied to Clipboard');
//   };

//   const onSelectCity = (details: any) => {
//     setCityModal(false);
//     if (cityType === 'current') {
//       let obj = {
//         cityName: details.formatted_address,
//         longitude: details.geometry.location.lng,
//         latitude: details.geometry.location.lat,
//       };
//       changeProfileData('currentCity', obj);
//     } else {
//       let obj = {
//         cityName: details.formatted_address,
//         longitude: details.geometry.location.lng,
//         latitude: details.geometry.location.lat,
//       };
//       changeProfileData('homeCity', obj);
//     }
//   };

//   const onSelectBlood = (item: any) => {
//     setBloodModal(false);
//     changeProfileData('bloodGroup', item.name);
//   };

//   const onSendCallNote = (callnote: string, type: string) => {
//     console.log('send save ');

//     if (!socket.connected) {
//       showMessage('Oops, Socket not connected');
//       socket.connect();
//       return;
//     }

//     if (localData.userId) {
//       const body = {
//         type: 'callnote',
//         recievers: [localData.userId],
//         eventData: {
//           callnote: callnote,
//           type: type,
//           phoneNumber: localData.phoneNumber,
//           firstName: localData.firstName,
//           lastName: localData.lastName,
//         },
//         token: userData.token,
//       };

//       socket.emit('ShareContacts', body, confirmShared);
//     } else {
//       // setNoUserCallNote(true);
//       // setCurrentCallNote(callnote);

//       const body = {
//         type: 'callnote',
//         recievers: [localData.userId],
//         eventData: {
//           callnote: callnote,
//           type: type,
//           phoneNumber: localData.phoneNumber,
//           firstName: localData.firstName,
//           lastName: localData.lastName,
//         },
//         token: userData.token,
//       };

//       socket.emit('ShareContacts', body, confirmShared);
//     }
//   };
//   const confirmShared = (response: any) => {
//     console.log('setCallnotePop(false)', JSON.stringify(response));

//     setCallnotePop(false);
//     setLoading(false);
//     if (response.status) {
//       showMessage(response.message);
//       setLocation(false);
//       dispatch(getProfileTimeline({userId: localData.userId}));
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }

//     dispatch(updateLoaderStatus(false));
//   };
  
//   const setReminder = (data: any) => {
//     console.log('timee==>', data);

//     const name = localData?.firstName + ' ' + localData?.lastName || '';
//     const triggerAtMillis = convertToTimestamp(data.eventData.time);
//     AlarmModule.setReminder(
//       name,
//       JSON.stringify(data),
//       triggerAtMillis,
//       dialNumber,
//     );
//     setRemindPop(false);
//   };

//   const sendReminder = (note: any, time: any) => {
//     console.log('deedeedeed');
//     console.log('');

//     if (!socket.connected) {
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//     if (localData.userId) {
//       const body = {
//         type: 'reminder',
//         recievers: [localData.userId],
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: localData.phoneNumber,
//           firstName: localData.firstName,
//           lastName: localData.lastName,
//         },
//         token: userData.token,
//       };
//       console.log('body', JSON.stringify(body));

//       // socket.emit('ShareContacts', body, confirmSharedR);
//       socket.emit('ShareContacts', body, (response:any) => confirmSharedR(response, body));

//     } else {
//       const body = {
//         type: 'reminder',
//         recievers: [],
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: localData.phoneNumber,
//           firstName: localData.firstName,
//           lastName: localData.lastName,
//         },
//         token: userData.token,
//       };
//       console.log('body non app user', JSON.stringify(body));

//       socket.emit('ShareContacts', body, (response:any) => confirmSharedR(response, body));
//     }
//   };
//   const confirmSharedR = (response: any,eventData:any) => {
//     console.log('res', JSON.stringify(response));
//     console.log('eventData', JSON.stringify(eventData));

//     if (response.status) {
//       showMessage(response.message);
//       setReminder(eventData);
//       dispatch(getProfileTimeline({userId: localData.userId}));
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }
//     setRemindPop(false);
//     dispatch(updateLoaderStatus(false));
//   };
//   const confirmDeleteContact = () => {
//     setDelete(true);
//     // Alert.alert('Hold on!', 'Are you sure to delete contact ?', [
//     //   {text: 'Cancel', style: 'cancel'},
//     //   {text: 'Delete', onPress: onDeleteContact},
//     // ]);
//   };

//   const checkAllNumbersInDB2 = (data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);
//     // console.log('nor num', normalizedNumber);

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

//   const onDeleteContact = () => {
//     dispatch(updateLoaderStatus(true));
//     console.log('loccal data', localData);

//     // let data = getContactInLocalDB(localData.phoneNumber);

//     let numbr = checkAllNumbersInDB2(localData.phoneNumber);
//     // console.log('numb', numbr);
//     // if (!numbr) {
//     let data = getContactInLocalDBWithNumber(numbr);

//     CallModule.deleteContact(
//       String(data?.recordID),
//       String(numbr),
//       (successMessage: any) => {
//         console.log('Success:', successMessage);
//         // alert(successMessage);
//         const index = contactData.findIndex(
//           (v: any) => v.phoneNumber === numbr,
//         );
//         if (index !== -1) {
//           let array = [...contactData];
//           array.splice(index, 1);
//           dispatch({type: SET_CONTACTS, data: array});
//           setDelete(false);
//           showMessage('Contact Deleted!');
//           navigation.goBack();
//         } else {
//           showMessage('Something Went Wrong!');
//         }
//         dispatch(updateLoaderStatus(false));
//       },
//       (errorMessage: any) => {
//         console.error('Error:', errorMessage);
//         // alert('Failed to delete contact: ' + errorMessage);
//       },
//     );

//     // console.log('data data', data);
//     // Contacts.deleteContact(data)
//     //   .then(res => {
//     //     // removeContactFromDB(localData);
//     //     const index = contactData.findIndex((v: any) => v.id === localData.id);
//     //     if (index !== -1) {
//     //       let array = [...contactData];
//     //       array.splice(index, 1);
//     //       dispatch({type: SET_CONTACTS, data: array});
//     //       setDelete(false);
//     //       showMessage('Contact Deleted!');
//     //       navigation.goBack();
//     //     } else {
//     //       showMessage('Something Went Wrong!');
//     //     }
//     //     dispatch(updateLoaderStatus(false));
//     //   })
//     //   .catch(error => dispatch(updateLoaderStatus(false)));
//   };

//   const changeProfileData = (field: string, value: any) => {
//     let obj = {...profileData, [field]: value};
//     setProfileData(obj);
//   };

//   const changeCity = (type: string) => {
//     console.log('type', type);
//     if (comingFrom === 'myContact') {
//       if (editable) {
//         setCityType(type);
//         setCityModal(true);
//       }
//     }
//   };

//   const onpress = (type: any) => {
//     if (type === 'callnote') setCallnotePop(true);
//     else if (type === 'remindme') setRemindPop(true);
//     else if (type === 'location') onShareLocation();
//   };

//   const onShareLocation = async () => {
//     const result = await hasLocationPermission();
//     if (result) {
//       setLocation(true);
//       // Alert.alert(
//       //   'Confirmation message',
//       //   'Do you want to share your current location?',
//       //   [
//       //     {text: 'Cancel'},
//       //     {text: 'Yes', onPress: () => shareLocationNow()},
//       //   ],
//       // );
//     } else showMessage('Oops!, Location Permission Denied.');
//   };

//   const shareLocationNowUser = () => {
//     Geolocation.getCurrentPosition(
//       position => {
//         sendAsSms(position.coords.latitude + ',' + position.coords.longitude);
//       },
//       error => showMessage('Oops!, ' + error),
//       {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
//     );
//   };

//   const shareLocationNow = () => {
//     console.log('setLocation', JSON.stringify(localData));
//     setLocation(false)
//     if(!isConnected)
//       return showMessage('Oops, Internet not connected')

  
//     if (!socket.connected) return showMessage('Oops, Socket not connected');
//     if (localData.userId) {
//       dispatch(updateLoaderStatus(true));
//       setLoading(true);
//       Geolocation.getCurrentPosition(
//         position => {
//           const body = {
//             type: 'location',
//             recievers: [localData.userId],
//             eventData: {
//               latitude: position.coords.latitude,
//               longitude: position.coords.longitude,
//             },
//             token: userData.token,
//           };
//           socket.emit('ShareContacts', body, confirmShared);
//         },
//         error => showMessage('Oops!, ' + error),
//         {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
//       );
//     } else {
//       setNoUserLocation(true);
//     }
//   };

//   const sendAsSms = (callnote: string) => {
//     const text = callnote;
//     const url =
//       Platform.OS === 'android'
//         ? `sms:${localData.phoneNumber}?body=${text}`
//         : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;
//     Linking.openURL(url);
//     setCallnotePop(false);
//     setNoUserLocation(false);
//   };

//   const updateDefaultNumber = (data: any) => {
//     const {alternateNumber, defaultNumber} = data;
//     const normalizePhoneNumber = (phoneNumber: any) =>
//       phoneNumber ? phoneNumber.replace(/[-\s]/g, '').slice(-10) : '';
//     const normalizedDefaultNumber = normalizePhoneNumber(defaultNumber);
//     let foundMatch = false;
//     for (let number of alternateNumber) {
//       if (normalizePhoneNumber(number) === normalizedDefaultNumber) {
//         foundMatch = true;
//         break;
//       }
//     }
//     if (!foundMatch && alternateNumber.length > 0) {
//       data.defaultNumber = alternateNumber[0];
//     }
//     return data.defaultNumber;
//   };

//   const isPhoneNumber = (str: any) => /^[+\d\s\-\(\)]+$/.test(str);

//   const onSaveChanges = () => {
//     console.log('phoneNumber2 verify', verifyNumber);
//     console.log('phonenumber2', phoneNumber2);

//     if (verifyNumber.length > 0) {
//       if (verifyNumber === phoneNumber2) {
//         if (!editable) {
//           const phone_number = profileData.phoneNumber.includes('+91')
//             ? profileData.phoneNumber
//             : '+91' + profileData.phoneNumber;
//           const payload = {
//             limit: 100,
//             type: 'history',
//             filter: {phoneNumbers: phone_number},
//           };
//           navigation.navigate('CallHistory', {data: payload});
//         } else {
//           let altrnateNumArray = [];
//           if (phoneNumber.length > 0 && isPhoneNumber(phoneNumber))
//             altrnateNumArray.push(phoneNumber);
//           if (phoneNumber2.length > 0 && isPhoneNumber(phoneNumber2))
//             altrnateNumArray.push(phoneNumber2);

//           setCount(altrnateNumArray.length);
//           let data = {
//             emailId: profileData.emailId,
//             upiId: profileData.upiId,
//             phoneNumber: profileData.phoneNumber,
//             alternateNumber: altrnateNumArray,
//             currentCity: profileData.currentCity,
//             homeCity: profileData.homeCity,
//             bloodGroup: profileData.bloodGroup,
//           };
//           if (localData.userId) {
//             if (localData.emailId.length > 0) {
//               if (!checkEmail(profileData.emailId))
//                 showMessage('Please enter valid Email');
//               else onSave(data);
//             } else onSave(data);
//           } else onSave(data);
//         }
//       } else {
//         showMessage('Please Verify the number first');
//       }
//     } else {
//       if (!editable) {
//         const phone_number = profileData.phoneNumber.includes('+91')
//           ? profileData.phoneNumber
//           : '+91' + profileData.phoneNumber;
//         const payload = {
//           limit: 100,
//           type: 'history',
//           filter: {phoneNumbers: phone_number},
//         };
//         navigation.navigate('CallHistory', {data: payload});
//       } else {
//         let altrnateNumArray = [];
//         if (phoneNumber.length > 0 && isPhoneNumber(phoneNumber))
//           altrnateNumArray.push(phoneNumber);
//         if (phoneNumber2.length > 0 && isPhoneNumber(phoneNumber2))
//           altrnateNumArray.push(phoneNumber2);
//         if (phoneNumber3.length > 0 && isPhoneNumber(phoneNumber3))
//           altrnateNumArray.push(phoneNumber3);
//         if (phoneNumber4.length > 0 && isPhoneNumber(phoneNumber4))
//           altrnateNumArray.push(phoneNumber4);
//         setCount(altrnateNumArray.length);
//         let data = {
//           emailId: profileData.emailId,
//           upiId: profileData.upiId,
//           phoneNumber: profileData.phoneNumber,
//           alternateNumber: altrnateNumArray,
//           currentCity: profileData.currentCity,
//           homeCity: profileData.homeCity,
//           bloodGroup: profileData.bloodGroup,
//         };
//         if (localData.userId) {
//           if (localData.emailId.length > 0) {
//             if (!checkEmail(profileData.emailId))
//               showMessage('Please enter valid Email');
//             else onSave(data);
//           } else onSave(data);
//         } else onSave(data);
//       }
//     }
//   };

//   const CallDialNumber = (text: string) => setdialNumber(text);
//   const onChangeSim = () => setCallingSim(prevState => !prevState);

//   const onCall = () => {
//     console.log('callingSim', callingSim);

//     if (Platform.OS === 'android')
//       NativeModules.DemoClass.MakeACall(dialNumber, callingSim ? '0' : '1');
//   };

//   const onSessionConnect = (event: any) => console.log(event);

//   const SetPhoneView = () => {
//     if (count < 4) setCount(count + 1);
//   };

//   const CheckGroupChange = (payload: any) => setGroupPayload(payload);

//   const parsePhoneNumbers = (input: any) => {
//     if (typeof input === 'string') {
//       if (input.startsWith('[') && input.endsWith(']')) {
//         try {
//           return JSON.parse(input);
//         } catch (e) {
//           console.error('Failed to parse JSON:', e);
//           return [];
//         }
//       } else if (input.includes(',')) {
//         return input.split(',').map(item => item.trim());
//       } else return [input];
//     } else if (Array.isArray(input)) return input;
//     else return [];
//   };

//   const setdefault = (text: string) => {
//     let tempData = {...itemData, defaultNumber: text};
//     console.log('itemData', JSON.stringify(tempData));

//     updateContact(
//       tempData.recordID,
//       tempData.rawContactId,
//       tempData.firstName + ' ' + tempData.lastName,
//       tempData?.alternateNumber,
//       tempData,
//     ).then(response => {
//       console.log('response' + response);
//       setdefaultNumber(text);
//       setdialNumber(text);
//       setItemData(tempData);
//       dispatch({type: UPDATE_DEFAULT_NUMBER, data: tempData});

//       showMessage('Contact Updated');
//     });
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
//       console.log(response); // Contact updated successfully
//     } catch (error) {
//       console.error(error); // Handle the error
//     }
//   };

//   const onPressSpam = (type: any) => {
//     setButtonType(type);
//     setSpam(true);
//   };

//   const handleSpamResponse = (type: any) => {
//     let isSpam = type === 'spam' ? true : false;
//     let local_data = {...itemData, isSpam};
//     if (socket.connected) {
//       let payload = {
//         token: userData.token,
//         spamNumber: localData.phoneNumber,
//         data: local_data,
//         type,
//       };
//       socket.emit('createSpamNumber', payload, SpamUser);
//     } else SpamUser(local_data);
//   };

//   const SpamUser = (data: any) => {
//     let tempData = {...itemData, isSpam: data.status === 1};
//     updateContact(
//       tempData.recordID,
//       tempData.rawContactId,
//       tempData.firstName + ' ' + tempData.lastName,
//       tempData?.alternateNumber,
//       tempData,
//     ).then(response => {
//       console.log('response' + response);
//       setItemData(tempData);
//       dispatch({type: UPDATE_SPAM_STATUS, data: tempData});
//       setSpam(false);
//       showMessage(
//         data.status === 1 ? 'User Mark as Spamed' : 'User Mark as Unspamed',
//       );
//     });
//   };

//   const onPressBlock = (type: string) => {
//     setBlock(true);
//     setButtonType(type);
//     // Alert.alert(
//     //   type === 'block' ? 'Block' : 'Unblock' + ' Contact',
//     //   'Are you sure you want to ' + type + ' this contact?',
//     //   [
//     //     {text: 'Cancel', style: 'cancel'},
//     //     {
//     //       text: type === 'block' ? 'Block' : 'Unblock',
//     //       onPress: () => BlockUser(type),
//     //     },
//     //   ],
//     //   {cancelable: false},
//     // );
//   };

//   const BlockUser = (type: string) => {
//     let tempData = {...itemData, isBlock: type === 'block'};

//     updateContact(
//       tempData.recordID,
//       tempData.rawContactId,
//       tempData.firstName + ' ' + tempData.lastName,
//       tempData?.alternateNumber,
//       tempData,
//     ).then(response => {
//       console.log('response' + response);
//       setItemData(tempData);
//       dispatch({type: UPDATE_BLOCK_STATUS, data: tempData});
//       setBlock(false);
//       showMessage('User ' + type + 'ed');
//     });
//   };

//   return (
//     <>
//       <ScrollView
//         keyboardShouldPersistTaps="always"
//         style={mainStyle.screenContainer}
//         showsVerticalScrollIndicator={false}>
//         {comingFrom !== 'oldfriend' && comingFrom !== 'myContact' && (
//           <StatusView localData={localData} profileData={profileData} />
//         )}
//         <View>
//           {comingFrom !== 'oldfriend' && comingFrom === 'myContact' && (
//             <MyContactNumberView
//               phoneNumber={phoneNumber}
//               phoneNumber2={phoneNumber2}
//               dialNumber={dialNumber}
//               setVerifyNum={setVerifyNum}
//               count={count}
//               SetPhoneView={SetPhoneView}
//               setdialNumber={CallDialNumber}
//               changeProfileData={changeProfileData}
//               setPhoneNumber={setPhoneNumber}
//               setPhoneNumber2={setPhoneNumber2}
//               editable={editable}
//             />
//           )}
//           {comingFrom !== 'oldfriend' && comingFrom !== 'myContact' && (
//             <SavedContactNumberView
//               phoneNumber={phoneNumber}
//               phoneNumber2={phoneNumber2}
//               phoneNumber3={phoneNumber3}
//               phoneNumber4={phoneNumber4}
//               defaultNumber={defaultNumber}
//               dialNumber={dialNumber}
//               count={count}
//               SetPhoneView={SetPhoneView}
//               setdialNumber={CallDialNumber}
//               setdefaultNumber={setdefault}
//               alternateNumber={itemData.alternateNumber}
//               changeProfileData={changeProfileData}
//               setPhoneNumber={setPhoneNumber}
//               setPhoneNumber2={setPhoneNumber2}
//               setPhoneNumber3={setPhoneNumber3}
//               setPhoneNumber4={setPhoneNumber4}
//               editable={editable}
//             />
//           )}
//         </View>
//         {comingFrom !== 'oldfriend' && (
//           <CallNoteView
//             comingFrom={comingFrom}
//             onPress={onpress}
//             simInfo={simInfoList}
//             onChangeSim={onChangeSim}
//             callingSim={callingSim}
//             onCall={onCall}
//           />
//         )}
//         {comingFrom != 'oldfriend' && (
//           <GroupsView
//             comingFrom={comingFrom}
//             editable={editable}
//             onSaveGroup={(payload: any) => CheckGroupChange(payload)}
//             localData={localData}
//           />
//         )}
//         <BioDetailsView
//           localData={localData}
//           profileData={profileData}
//           comingFrom={comingFrom}
//           editable={comingFrom === 'myContact' ? editable : false}
//           changeCity={(data: any) => changeCity(data)}
//           setBloodModal={(data: any) => setBloodModal(data)}
//         />
//         {comingFrom != 'oldfriend' && (
//           <IdsView
//             editable={comingFrom === 'myContact' ? editable : false}
//             localData={localData}
//             profileData={profileData}
//             changeProfileData={(type: string, text: string) =>
//               changeProfileData(type, text)
//             }
//             onCopyText={(data: any) => onCopyText(data)}
//           />
//         )}
//         {comingFrom != 'oldfriend' && (
//           <ProfileActionsView
//             data={itemData}
//             comingFrom={comingFrom}
//             editable={editable}
//             isSaved={isSaved}
//             confirmDeleteContact={confirmDeleteContact}
//             onSaveChanges={onSaveChanges}
//             onPressBlock={onPressBlock}
//             onPressSpam={onPressSpam}
//           />
//         )}
//         <BottomSheet
//           isOpen={showBloodModal}
//           data={bloodGroups}
//           onSelect={onSelectBlood}
//           onClosed={() => setBloodModal(false)}
//           showSearchBar={false}
//         />
//       </ScrollView>
//       <GooglePlaces
//         isOpen={showCityModal}
//         onClosed={() => setCityModal(false)}
//         onPress={onSelectCity}
//       />
//       <CallNote
//         isOpen={callNotePop}
//         onClosed={() => setCallnotePop(false)}
//         onPress={(note: any, type: any) => onSendCallNote(note, type)}
//       />
//       <ReminderModal
//         isOpen={remindPop}
//         onClosed={() => setRemindPop(false)}
//         onPress={(note: any, time: any) => sendReminder(note, time)}
//       />
//       <SpamAlert
//         visible={isSpam}
//         buttonType={buttonType}
//         onClosed={() => setSpam(false)}
//         onPress={() => handleSpamResponse(buttonType)}
//       />

//       <BlockAlert
//         visible={isblock}
//         buttonType={buttonType}
//         onClosed={() => setBlock(false)}
//         onPress={() => BlockUser(buttonType)}
//       />
//       <DeleteAlert
//         visible={isdelete}
//         onClosed={() => setDelete(false)}
//         onPress={() => onDeleteContact()}
//       />
//       <LocationAlert
//         visible={islocation}
//         loading={loading}
//         onClosed={() => setLocation(false)}
//         onPress={() => shareLocationNow()}
//       />
//       <NoUserLocationAlert
//         visible={isnouserlocation}
//         message={
//           localData.firstName +
//           ' ' +
//           localData.lastName +
//           " doesn't use this app,Are you sure  you want to share location as Text Message?"
//         }
//         onClosed={() => setNoUserLocation(false)}
//         onPress={() => shareLocationNowUser()}
//       />

//       <NoUserCallNote
//         visible={isnouserCallNote}
//         message={
//           localData.firstName +
//           ' ' +
//           localData.lastName +
//           " doesn't use this app, Are you sure you want to share call note as Text Message?"
//         }
//         onClosed={() => setNoUserCallNote(false)}
//         onPress={() => sendAsSms(currentCallNote)}
//       />
//     </>
//   );
// };

// export default UserProfileTab;





import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Alert,
  Platform,
  NativeModules,
  NativeEventEmitter,
  DeviceEventEmitter,
  Linking,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {Icons, colors, matrics} from '../../../Theme';
import mainStyle from '../../../Theme/Styles';
import CustomImage from '../../../Component/CustomImage';
import Clipboard from '@react-native-clipboard/clipboard';
import GooglePlaces from '../../../Component/GooglePlaces';
import BottomSheet from '../../../Component/BottomSheet';
import NumberView from './NumberView';
import CallNoteView from './CallNoteView';
import GroupsView from './GroupsView';
import ProfileActionsView from './ProfileActionsView';
import IdsView from './IdsViews';
import BioDetailsView from './BioDetailsView';
import CallNote from '../../../Component/CallNote';
import ReminderModal from '../../../Component/ReminderModal';
import Geolocation from 'react-native-geolocation-service';
import StatusView from './StatusView';
import MyContactNumberView from './MyContactNumberView';
import SavedContactNumberView from './SavedContactNumberView';
import {
  SET_CONTACTS,
  UPDATE_BLOCK_STATUS,
  UPDATE_DEFAULT_NUMBER,
  UPDATE_SPAM_STATUS,
} from '../../../Redux/Constants';
import {
  getProfileTimeline,
  updateLoaderStatus,
} from '../../../Redux/Actions/UserAction';
import {
  checkContactInLocalDBNum,
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
  removeContactFromDB,
} from '../../../LocalDB/ContactDB';
import Contacts from 'react-native-contacts';
import {updateGroupByContact} from '../../../Redux/Actions/DeviceDataAction';
import {
  _createLinks,
  bloodGroups,
  checkEmail,
  convertToTimestamp,
  getSIMInfo,
  hasLocationPermission,
  normalizePhoneNumber,
  showMessage,
} from '../../../Utils';
import socket from '../../../Utils/socket';
import SpamAlert from '../../../Component/PopUp/SpamAlert';
import BlockAlert from '../../../Component/PopUp/BlockAlert';
import DeleteAlert from '../../../Component/PopUp/DeleteAlert';
import LocationAlert from '../../../Component/PopUp/LocationAlert';
import NoUserLocationAlert from '../../../Component/PopUp/NoUserLocationAlert';
import NoUserCallNote from '../../../Component/PopUp/NoUserCallNote';

interface city {
  cityName: string;
  longitude: string | number;
  latitude: string | number;
}

const {DemoPackage} = NativeModules;
const {AlarmModule} = NativeModules;
const {CallModule} = NativeModules;

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}
const UserProfileTab = (props: any) => {
  const {localData, editable, onSave, isSaved, comingFrom} = props;
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const isProfileDetailLoading = useSelector(
    (state: any) => state.user.isProfileDetailLoading,
  );
  const userData = useSelector((state: any) => state.user.userData);
  const isConnected = useSelector((state:any) => state.NetworkReducer.isConnected);

  const [profileData, setProfileData] = useState(localData);
  const [currentCallNote, setCurrentCallNote] = useState('');
  const [homeCity, setHomeCity] = useState<city>(localData.homeCity);
  const [email, setEmail] = useState(localData?.emailId);
  const [upi, setUpi] = useState(localData?.upiId);
  const [phoneNumber, setPhoneNumber] = useState(localData?.phoneNumber);
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [bloodGroup, setBloodGroup] = useState(localData?.bloodGroup);
  const [showBloodModal, setBloodModal] = useState(false);
  const [callNotePop, setCallnotePop] = useState(false);
  const [remindPop, setRemindPop] = useState(false);
  const [itemData, setItemData] = useState(localData);
  const [phoneNumber2, setPhoneNumber2] = useState('');
  const [phoneNumber3, setPhoneNumber3] = useState('');
  const [phoneNumber4, setPhoneNumber4] = useState('');
  const [verifyNumber, setVerifyNum] = useState('');
  const [GroupPayload, setGroupPayload] = useState({});
  const [defaultNumber, setdefaultNumber] = useState(itemData?.defaultNumber);
  const [dialNumber, setdialNumber] = useState(itemData?.defaultNumber);
  const [callingSim, setCallingSim] = useState(true);
  const [count, setCount] = useState(0);
  const [isSpam, setSpam] = useState(false);
  const [isblock, setBlock] = useState(false);
  const [isdelete, setDelete] = useState(false);
  const [islocation, setLocation] = useState(false);
  const [isnouserlocation, setNoUserLocation] = useState(false);
  const [isnouserCallNote, setNoUserCallNote] = useState(false);
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const [loading, setLoading] = useState(false);

  const [buttonType, setButtonType] = useState('');

  // console.log('localData', JSON.stringify(localData));
  useFocusEffect(
    useCallback(() => {
      // setdefaultNumber(updateDefaultNumber(itemData));
    }, [defaultNumber]),
  );

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(DemoPackage);
    const subscription = eventEmitter.addListener(
      'LocationEvent',
      onShareLocation,
    );
    return () => subscription.remove();
  }, []);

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
    setProfileData(localData);
  }, [localData, itemData]);

  useEffect(() => {
    // Parse and process alternateNumber
    let arr = parsePhoneNumbers(itemData.alternateNumber);
    console.log('arr', arr);

    // Remove duplicate numbers
    arr = arr.filter(
      (number: any, index: any) => arr.indexOf(number) === index,
    );

    // Check if alternateNumber has actually changed
    const isEqual =
      JSON.stringify(arr) === JSON.stringify(itemData.alternateNumber);
    console.log('isEqual', isEqual);

    if (!isEqual) {
      // Only update state if alternateNumber is different
      const updatedItemData = {
        ...itemData,
        alternateNumber: arr,
      };
      setItemData(updatedItemData);
      setCount(arr.length);

      console.log('count', count);

      // Update additional phone numbers
      if (arr[1]) setPhoneNumber2(arr[1]);
      if (arr[2]) setPhoneNumber3(arr[2]);
      if (arr[3]) setPhoneNumber4(arr[3]);
    }
  }, [itemData.alternateNumber]); // Depend only on alternateNumber

  useEffect(() => {
    // Parse and process alternateNumber
    let arr = parsePhoneNumbers(itemData.alternateNumber);
    console.log('arr', arr);

    // Remove duplicate numbers
    arr = arr.filter(
      (number: any, index: any) => arr.indexOf(number) === index,
    );

    // Only update state if alternateNumber is different
    const updatedItemData = {
      ...itemData,
      alternateNumber: arr,
    };
    setItemData(updatedItemData);
    setCount(arr.length);

    console.log('count', count);

    // Update additional phone numbers
    if (arr[1]) setPhoneNumber2(arr[1]);
    if (arr[2]) setPhoneNumber3(arr[2]);
    if (arr[3]) setPhoneNumber4(arr[3]);
  }, []);

  useEffect(() => {
    DeviceEventEmitter.addListener('CustomEvent', onSessionConnect);
    return () => DeviceEventEmitter.removeAllListeners('CustomEvent');
  }, []);

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    // showMessage('Text Copied to Clipboard');
  };

  const onSelectCity = (details: any) => {
    setCityModal(false);
    if (cityType === 'current') {
      let obj = {
        cityName: details.formatted_address,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('currentCity', obj);
    } else {
      let obj = {
        cityName: details.formatted_address,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('homeCity', obj);
    }
  };

  const onSelectBlood = (item: any) => {
    setBloodModal(false);
    changeProfileData('bloodGroup', item.name);
  };

  const onSendCallNote = (callnote: string, type: string) => {
    console.log('send save ');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      socket.connect();
      return;
    }

    if (localData.userId) {
      const body = {
        type: 'callnote',
        recievers: [localData.userId],
        eventData: {
          callnote: callnote,
          type: type,
          phoneNumber: localData.phoneNumber,
          firstName: localData.firstName,
          lastName: localData.lastName,
        },
        token: userData.token,
      };

      socket.emit('ShareContacts', body, confirmShared);
    } else {
      // setNoUserCallNote(true);
      // setCurrentCallNote(callnote);

      const body = {
        type: 'callnote',
        recievers: [localData.userId],
        eventData: {
          callnote: callnote,
          type: type,
          phoneNumber: localData.phoneNumber,
          firstName: localData.firstName,
          lastName: localData.lastName,
        },
        token: userData.token,
      };

      socket.emit('ShareContacts', body, confirmShared);
    }
  };
  const confirmShared = (response: any) => {
    console.log('setCallnotePop(false)', JSON.stringify(response));

    setCallnotePop(false);
    setLoading(false);
    if (response.status) {
      showMessage(response.message);
      setLocation(false);
      dispatch(getProfileTimeline({userId: localData.userId}));
    } else {
      showMessage('Oops!, ' + response.message);
    }

    dispatch(updateLoaderStatus(false));
  };
  
  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const name = localData?.firstName + ' ' + localData?.lastName || '';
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
    console.log('deedeedeed');
    console.log('');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.userId) {
      const body = {
        type: 'reminder',
        recievers: [localData.userId],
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
      dispatch(getProfileTimeline({userId: localData.userId}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };
  const confirmDeleteContact = () => {
    setDelete(true);
    // Alert.alert('Hold on!', 'Are you sure to delete contact ?', [
    //   {text: 'Cancel', style: 'cancel'},
    //   {text: 'Delete', onPress: onDeleteContact},
    // ]);
  };

  const checkAllNumbersInDB2 = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    // console.log('nor num', normalizedNumber);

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

  const onDeleteContact = () => {
    dispatch(updateLoaderStatus(true));
    console.log('loccal data', localData);

    // let data = getContactInLocalDB(localData.phoneNumber);

    let numbr = checkAllNumbersInDB2(localData.phoneNumber);
    // console.log('numb', numbr);
    // if (!numbr) {
    let data = getContactInLocalDBWithNumber(numbr);

    CallModule.deleteContact(
      String(data?.recordID),
      String(numbr),
      (successMessage: any) => {
        console.log('Success:', successMessage);
        // alert(successMessage);
        const index = contactData.findIndex(
          (v: any) => v.phoneNumber === numbr,
        );
        if (index !== -1) {
          let array = [...contactData];
          array.splice(index, 1);
          dispatch({type: SET_CONTACTS, data: array});
          setDelete(false);
          showMessage('Contact Deleted!');
          navigation.goBack();
        } else {
          showMessage('Something Went Wrong!');
        }
        dispatch(updateLoaderStatus(false));
      },
      (errorMessage: any) => {
        console.error('Error:', errorMessage);
        // alert('Failed to delete contact: ' + errorMessage);
      },
    );

    // console.log('data data', data);
    // Contacts.deleteContact(data)
    //   .then(res => {
    //     // removeContactFromDB(localData);
    //     const index = contactData.findIndex((v: any) => v.id === localData.id);
    //     if (index !== -1) {
    //       let array = [...contactData];
    //       array.splice(index, 1);
    //       dispatch({type: SET_CONTACTS, data: array});
    //       setDelete(false);
    //       showMessage('Contact Deleted!');
    //       navigation.goBack();
    //     } else {
    //       showMessage('Something Went Wrong!');
    //     }
    //     dispatch(updateLoaderStatus(false));
    //   })
    //   .catch(error => dispatch(updateLoaderStatus(false)));
  };

  const changeProfileData = (field: string, value: any) => {
    let obj = {...profileData, [field]: value};
    setProfileData(obj);
  };

  const changeCity = (type: string) => {
    console.log('type', type);
    if (comingFrom === 'myContact') {
      if (editable) {
        setCityType(type);
        setCityModal(true);
      }
    }
  };

  const onpress = (type: any) => {
    if (type === 'callnote') setCallnotePop(true);
    else if (type === 'remindme') setRemindPop(true);
    else if (type === 'location') onShareLocation();
  };

  const onShareLocation = async () => {
    const result = await hasLocationPermission();
    if (result) {
      setLocation(true);
      // Alert.alert(
      //   'Confirmation message',
      //   'Do you want to share your current location?',
      //   [
      //     {text: 'Cancel'},
      //     {text: 'Yes', onPress: () => shareLocationNow()},
      //   ],
      // );
    } else showMessage('Oops!, Location Permission Denied.');
  };

  const shareLocationNowUser = () => {
    Geolocation.getCurrentPosition(
      position => {
        sendAsSms(position.coords.latitude + ',' + position.coords.longitude);
      },
      error => showMessage('Oops!, ' + error),
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const shareLocationNow = () => {
    console.log('setLocation', JSON.stringify(localData));
    setLocation(false)
    if(!isConnected)
      return showMessage('Oops, Internet not connected')

  
    if (!socket.connected) return showMessage('Oops, Socket not connected');
    if (localData.userId) {
      dispatch(updateLoaderStatus(true));
      setLoading(true);
      Geolocation.getCurrentPosition(
        position => {
          const body = {
            type: 'location',
            recievers: [localData.userId],
            eventData: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            token: userData.token,
          };
          socket.emit('ShareContacts', body, confirmShared);
        },
        error => showMessage('Oops!, ' + error),
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    } else {
      setNoUserLocation(true);
    }
  };

  const sendAsSms = (callnote: string) => {
    const text = callnote;
    const url =
      Platform.OS === 'android'
        ? `sms:${localData.phoneNumber}?body=${text}`
        : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;
    Linking.openURL(url);
    setCallnotePop(false);
    setNoUserLocation(false);
  };

  const updateDefaultNumber = (data: any) => {
    const {alternateNumber, defaultNumber} = data;
    const normalizePhoneNumber = (phoneNumber: any) =>
      phoneNumber ? phoneNumber.replace(/[-\s]/g, '').slice(-10) : '';
    const normalizedDefaultNumber = normalizePhoneNumber(defaultNumber);
    let foundMatch = false;
    for (let number of alternateNumber) {
      if (normalizePhoneNumber(number) === normalizedDefaultNumber) {
        foundMatch = true;
        break;
      }
    }
    if (!foundMatch && alternateNumber.length > 0) {
      data.defaultNumber = alternateNumber[0];
    }
    return data.defaultNumber;
  };

  const isPhoneNumber = (str: any) => /^[+\d\s\-\(\)]+$/.test(str);

  const onSaveChanges = () => {
    console.log('phoneNumber2 verify', verifyNumber);
    console.log('phonenumber2', phoneNumber2);

    if (verifyNumber.length > 0) {
      if (verifyNumber === phoneNumber2) {
        if (!editable) {
          const phone_number = profileData.phoneNumber.includes('+91')
            ? profileData.phoneNumber
            : '+91' + profileData.phoneNumber;
          const payload = {
            limit: 100,
            type: 'history',
            filter: {phoneNumbers: phone_number},
          };
          navigation.navigate('CallHistory', {data: payload});
        } else {
          let altrnateNumArray = [];
          if (phoneNumber.length > 0 && isPhoneNumber(phoneNumber))
            altrnateNumArray.push(phoneNumber);
          if (phoneNumber2.length > 0 && isPhoneNumber(phoneNumber2))
            altrnateNumArray.push(phoneNumber2);

          setCount(altrnateNumArray.length);
          let data = {
            emailId: profileData.emailId,
            upiId: profileData.upiId,
            phoneNumber: profileData.phoneNumber,
            alternateNumber: altrnateNumArray,
            currentCity: profileData.currentCity,
            homeCity: profileData.homeCity,
            bloodGroup: profileData.bloodGroup,
          };
          if (localData.userId) {
            if (localData.emailId.length > 0) {
              if (!checkEmail(profileData.emailId))
                showMessage('Please enter valid Email');
              else onSave(data);
            } else onSave(data);
          } else onSave(data);
        }
      } else {
        showMessage('Please Verify the number first');
      }
    } else {
      if (!editable) {
        const phone_number = profileData.phoneNumber.includes('+91')
          ? profileData.phoneNumber
          : '+91' + profileData.phoneNumber;
        const payload = {
          limit: 100,
          type: 'history',
          filter: {phoneNumbers: phone_number},
        };
        navigation.navigate('CallHistory', {data: payload});
      } else {
        let altrnateNumArray = [];
        if (phoneNumber.length > 0 && isPhoneNumber(phoneNumber))
          altrnateNumArray.push(phoneNumber);
        if (phoneNumber2.length > 0 && isPhoneNumber(phoneNumber2))
          altrnateNumArray.push(phoneNumber2);
        if (phoneNumber3.length > 0 && isPhoneNumber(phoneNumber3))
          altrnateNumArray.push(phoneNumber3);
        if (phoneNumber4.length > 0 && isPhoneNumber(phoneNumber4))
          altrnateNumArray.push(phoneNumber4);
        setCount(altrnateNumArray.length);
        let data = {
          emailId: profileData.emailId,
          upiId: profileData.upiId,
          phoneNumber: profileData.phoneNumber,
          alternateNumber: altrnateNumArray,
          currentCity: profileData.currentCity,
          homeCity: profileData.homeCity,
          bloodGroup: profileData.bloodGroup,
        };
        if (localData.userId) {
          if (localData.emailId.length > 0) {
            if (!checkEmail(profileData.emailId))
              showMessage('Please enter valid Email');
            else onSave(data);
          } else onSave(data);
        } else onSave(data);
      }
    }
  };

  const CallDialNumber = (text: string) => setdialNumber(text);
  const onChangeSim = () => setCallingSim(prevState => !prevState);

  const onCall = () => {
    console.log('callingSim', callingSim);

    if (Platform.OS === 'android')
      NativeModules.DemoClass.MakeACall(dialNumber, callingSim ? '0' : '1');
  };

  const onSessionConnect = (event: any) => console.log(event);

  const SetPhoneView = () => {
    if (count < 4) setCount(count + 1);
  };

  const CheckGroupChange = (payload: any) => setGroupPayload(payload);

  const parsePhoneNumbers = (input: any) => {
    if (typeof input === 'string') {
      if (input.startsWith('[') && input.endsWith(']')) {
        try {
          return JSON.parse(input);
        } catch (e) {
          console.error('Failed to parse JSON:', e);
          return [];
        }
      } else if (input.includes(',')) {
        return input.split(',').map(item => item.trim());
      } else return [input];
    } else if (Array.isArray(input)) return input;
    else return [];
  };

  const setdefault = (text: string) => {
    let tempData = {...itemData, defaultNumber: text};
    console.log('itemData', JSON.stringify(tempData));

    updateContact(
      tempData.recordID,
      tempData.rawContactId,
      tempData.firstName + ' ' + tempData.lastName,
      tempData?.alternateNumber,
      tempData,
    ).then(response => {
      console.log('response' + response);
      setdefaultNumber(text);
      setdialNumber(text);
      setItemData(tempData);
      dispatch({type: UPDATE_DEFAULT_NUMBER, data: tempData});

      showMessage('Contact Updated');
    });
  };

  const updateContact = async (
    recordID: string,
    rawID: string,
    newDisplayName: string,
    phoneNumbers: any,
    myData: any,
  ) => {
    console.log('newDisplayName', myData);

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
      console.log(response); // Contact updated successfully
    } catch (error) {
      console.error(error); // Handle the error
    }
  };

  const onPressSpam = (type: any) => {
    setButtonType(type);
    setSpam(true);
  };

  const handleSpamResponse = (type: any) => {
    let isSpam = type === 'spam' ? true : false;
    let local_data = {...itemData, isSpam};
    if (socket.connected) {
      let payload = {
        token: userData.token,
        spamNumber: localData.phoneNumber,
        data: local_data,
        type,
      };
      socket.emit('createSpamNumber', payload, SpamUser);
    } else SpamUser(local_data);
  };

  const SpamUser = (data: any) => {
    let tempData = {...itemData, isSpam: data.status === 1};
    updateContact(
      tempData.recordID,
      tempData.rawContactId,
      tempData.firstName + ' ' + tempData.lastName,
      tempData?.alternateNumber,
      tempData,
    ).then(response => {
      console.log('response' + response);
      setItemData(tempData);
      dispatch({type: UPDATE_SPAM_STATUS, data: tempData});
      setSpam(false);
      showMessage(
        data.status === 1 ? 'User Mark as Spamed' : 'User Mark as Unspamed',
      );
    });
  };

  const onPressBlock = (type: string) => {
    setBlock(true);
    setButtonType(type);
    // Alert.alert(
    //   type === 'block' ? 'Block' : 'Unblock' + ' Contact',
    //   'Are you sure you want to ' + type + ' this contact?',
    //   [
    //     {text: 'Cancel', style: 'cancel'},
    //     {
    //       text: type === 'block' ? 'Block' : 'Unblock',
    //       onPress: () => BlockUser(type),
    //     },
    //   ],
    //   {cancelable: false},
    // );
  };

  const BlockUser = (type: string) => {
    let tempData = {...itemData, isBlock: type === 'block'};

    updateContact(
      tempData.recordID,
      tempData.rawContactId,
      tempData.firstName + ' ' + tempData.lastName,
      tempData?.alternateNumber,
      tempData,
    ).then(response => {
      console.log('response' + response);
      setItemData(tempData);
      dispatch({type: UPDATE_BLOCK_STATUS, data: tempData});
      setBlock(false);
      showMessage('User ' + type + 'ed');
    });
  };

  return (
    <>
      <ScrollView
        keyboardShouldPersistTaps="always"
        style={mainStyle.screenContainer}
        showsVerticalScrollIndicator={false}>
        {comingFrom !== 'oldfriend' && comingFrom !== 'myContact' && (
          <StatusView localData={localData} profileData={profileData} />
        )}
        <View>
          {comingFrom !== 'oldfriend' && comingFrom === 'myContact' && (
            <MyContactNumberView
              phoneNumber={phoneNumber}
              phoneNumber2={phoneNumber2}
              dialNumber={dialNumber}
              setVerifyNum={setVerifyNum}
              count={count}
              SetPhoneView={SetPhoneView}
              setdialNumber={CallDialNumber}
              changeProfileData={changeProfileData}
              setPhoneNumber={setPhoneNumber}
              setPhoneNumber2={setPhoneNumber2}
              editable={editable}
            />
          )}
          {comingFrom !== 'oldfriend' && comingFrom !== 'myContact' && (
            <SavedContactNumberView
              phoneNumber={phoneNumber}
              phoneNumber2={phoneNumber2}
              phoneNumber3={phoneNumber3}
              phoneNumber4={phoneNumber4}
              defaultNumber={defaultNumber}
              dialNumber={dialNumber}
              count={count}
              SetPhoneView={SetPhoneView}
              setdialNumber={CallDialNumber}
              setdefaultNumber={setdefault}
              alternateNumber={itemData.alternateNumber}
              changeProfileData={changeProfileData}
              setPhoneNumber={setPhoneNumber}
              setPhoneNumber2={setPhoneNumber2}
              setPhoneNumber3={setPhoneNumber3}
              setPhoneNumber4={setPhoneNumber4}
              editable={editable}
            />
          )}
        </View>
        {comingFrom !== 'oldfriend' && (
          <CallNoteView
            comingFrom={comingFrom}
            onPress={onpress}
            simInfo={simInfoList}
            onChangeSim={onChangeSim}
            callingSim={callingSim}
            onCall={onCall}
          />
        )}
        {comingFrom != 'oldfriend' && (
          <GroupsView
            comingFrom={comingFrom}
            editable={editable}
            onSaveGroup={(payload: any) => CheckGroupChange(payload)}
            localData={localData}
          />
        )}
        <BioDetailsView
          localData={localData}
          profileData={profileData}
          comingFrom={comingFrom}
          editable={comingFrom === 'myContact' ? editable : false}
          changeCity={(data: any) => changeCity(data)}
          setBloodModal={(data: any) => setBloodModal(data)}
        />
        {comingFrom != 'oldfriend' && (
          <IdsView
            editable={comingFrom === 'myContact' ? editable : false}
            localData={localData}
            profileData={profileData}
            changeProfileData={(type: string, text: string) =>
              changeProfileData(type, text)
            }
            onCopyText={(data: any) => onCopyText(data)}
          />
        )}
        {comingFrom != 'oldfriend' && (
          <ProfileActionsView
            data={itemData}
            comingFrom={comingFrom}
            editable={editable}
            isSaved={isSaved}
            confirmDeleteContact={confirmDeleteContact}
            onSaveChanges={onSaveChanges}
            onPressBlock={onPressBlock}
            onPressSpam={onPressSpam}
          />
        )}
        <BottomSheet
          isOpen={showBloodModal}
          data={bloodGroups}
          onSelect={onSelectBlood}
          onClosed={() => setBloodModal(false)}
          showSearchBar={false}
        />
      </ScrollView>
      <GooglePlaces
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
      <CallNote
        isOpen={callNotePop}
        onClosed={() => setCallnotePop(false)}
        onPress={(note: any, type: any) => onSendCallNote(note, type)}
      />
      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <SpamAlert
        visible={isSpam}
        buttonType={buttonType}
        onClosed={() => setSpam(false)}
        onPress={() => handleSpamResponse(buttonType)}
      />

      <BlockAlert
        visible={isblock}
        buttonType={buttonType}
        onClosed={() => setBlock(false)}
        onPress={() => BlockUser(buttonType)}
      />
      <DeleteAlert
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => onDeleteContact()}
      />
      <LocationAlert
        visible={islocation}
        loading={loading}
        onClosed={() => setLocation(false)}
        onPress={() => shareLocationNow()}
      />
      <NoUserLocationAlert
        visible={isnouserlocation}
        message={
          localData.firstName +
          ' ' +
          localData.lastName +
          " doesn't use this app,Are you sure  you want to share location as Text Message?"
        }
        onClosed={() => setNoUserLocation(false)}
        onPress={() => shareLocationNowUser()}
      />

      <NoUserCallNote
        visible={isnouserCallNote}
        message={
          localData.firstName +
          ' ' +
          localData.lastName +
          " doesn't use this app, Are you sure you want to share call note as Text Message?"
        }
        onClosed={() => setNoUserCallNote(false)}
        onPress={() => sendAsSms(currentCallNote)}
      />
    </>
  );
};

export default UserProfileTab;

