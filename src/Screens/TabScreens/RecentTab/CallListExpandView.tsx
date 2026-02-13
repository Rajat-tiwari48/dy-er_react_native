// import {
//   Alert,
//   Linking,
//   NativeModules,
//   Platform,
//   Pressable,
//   Share,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import React, {useEffect, useState} from 'react';
// import CustomImage from '../../../Component/CustomImage';
// import {Icons, colors, fontSize, fontType, matrics} from '../../../Theme';
// import {useDispatch, useSelector} from 'react-redux';

// import {useNavigation} from '@react-navigation/native';
// import {updateLoaderStatus} from '../../../Redux/Actions/UserAction';
// import {
//   convertToTimestamp,
//   getSIMInfo,
//   isEmpty,
//   normalizePhoneNumber,
//   showMessage,
// } from '../../../Utils';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDB,
//   getContactInLocalDBWithNumber,
// } from '../../../LocalDB/ContactDB';
// import CallNote from '../../../Component/CallNote';
// import socket from '../../../Utils/socket';
// import ReminderModal from '../../../Component/ReminderModal';
// import moment from 'moment';
// import CallButtonSmall from '../../Profile/UserProfileTabs/CallButtonSmall';

// interface CallListExpandViewProps {
//   item: {
//     phoneNumber: string;
//     name: string;
//   };
// }

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// const CallListExpandView: React.FC<CallListExpandViewProps> = ({item}) => {
//   const statusResponse = useSelector(
//     (state: any) => state.deviceData.statusResponse,
//   );
//   console.log('item', item);
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);

//   const [callNotePop, setCallnotePop] = useState(false);
//   const userData = useSelector((state: any) => state.user.userData);
//   const [remindPop, setRemindPop] = useState(false);
//   const {AlarmModule} = NativeModules;
//   const [callingSim, setCallingSim] = useState(true);

//   console.log('status ', statusResponse);
//   const dispatch = useDispatch();
//   const navigation: any = useNavigation();

//   useEffect(() => {
//     // requestPermissions();
//     // setSaved(checkContactInLocalDB(data));
//     fetchSIMInfo();
//   }, []);

//   const fetchSIMInfo = async () => {
//     try {
//       const result: any = await getSIMInfo();
//       // console.log("result",JSON.stringify(result));

//       setSimInfoList(result); // Save in state
//     } catch (error) {
//       console.error('Failed to fetch SIM Info:', error);
//     }
//   };

//   const checkAllNumbersInDB = (data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);
//     // console.log('nor num', normalizedNumber);

//     if (getContactInLocalDBWithNumber(normalizedNumber)) {
//       return normalizedNumber;
//     }
//     if (getContactInLocalDBWithNumber(`+91${normalizedNumber}`)) {
//       return `+91${normalizedNumber}`;
//     }
//     if (getContactInLocalDBWithNumber(`0${normalizedNumber}`)) {
//       return `0${normalizedNumber}`;
//     }

//     return false;
//   };

//   const getNameforContactLength = (item: any) => {
//     let numbr = checkAllNumbersInDB(item.phoneNumber);
//     console.log('numb', numbr);
//     // if (!numbr) {
//     let data = getContactInLocalDBWithNumber(numbr);

//     console.log('data', JSON.stringify(data));
//     if (data != undefined) {
//       if (data.firstName) {
//         if (data.firstName.length > 0) {
//           if (data.lastName) {
//             return data.firstName + ' ' + data.lastName;
//           } else {
//             return data.firstName;
//           }
//         } else {
//           return '';
//         }
//       } else {
//         return '';
//       }
//     } else {
//       return '';
//     }
//   };

//   const onPressCall = () => {
//     if (Platform.OS === 'android') {
//       console.log('num', item.phoneNumber);

//       NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//     }
//   };

//   const onSaveContact = () => {
//     if (statusResponse && statusResponse !== 'fail') {
//       if (statusResponse.profileType == 2) {
//         navigation.navigate('BusinessProfile', {
//           data: statusResponse,
//           comingFrom: 'CallHistory',
//           keyboard: '',
//           timeline: false,
//         });
//       } else {
//         navigation.navigate('CompleteProfile', {
//           data: statusResponse,
//           comingFrom: 'CallHistory',
//           timeline: false,
//         });
//       }
//     } else {
//       let array = [item.phoneNumber];
//       let ob = {
//         alternateNumber: array,
//         availabilityStatus: '',
//         bloodGroup: '',
//         businessUser: {},
//         company: '',
//         currentCity: '',
//         defaultNumber: item.phoneNumber,
//         designation: '',
//         emailId: '',
//         firstName: item.name,
//         groups: '[{"id":1,"name":"Public"}]',
//         homeCity: '',
//         id: '',
//         isAlreadyRegistered: false,
//         isBlock: false,
//         isBusinessUser: false,
//         isFavourite: false,
//         isSpam: false,
//         lastName: '',
//         phoneNumber: item.phoneNumber,
//         profile: '',
//         recordID: '',
//         upiId: '',
//         userId: '',
//         userQr: '',
//         userStatus: '',
//         profileType: '1',
//       };
//       navigation.navigate('CompleteProfile', {
//         data: ob,
//         comingFrom: 'recentscreen',
//         timeline: false,
//       });
//       console.log('obj', ob);
//     }

//     // dispatch(updateLoaderStatus(true));
//     // var newPerson = {
//     //   phoneNumbers: [
//     //     {
//     //       label: 'mobile',
//     //       number: statusResponse?.phoneNumber,
//     //     },
//     //   ],
//     //   familyName: statusResponse?.lastName,
//     //   givenName: statusResponse?.firstName,
//     // };

//     // Contacts.addContact(newPerson).then(contact => {
//     //   //
//     //   showMessage('Contact Saved.');
//     //   setSaved(true);

//     //   // deleteAllRecords()

//     //   let array = [
//     //     {
//     //       firstName: statusResponse?.firstName,
//     //       lastName: statusResponse?.lastName,
//     //       phoneNumber: statusResponse?.phoneNumber,
//     //       alternateNumber: statusResponse?.alternateNumber,
//     //       userId: statusResponse?._id,
//     //       profile: statusResponse?.profile,
//     //       userStatus: '',
//     //       currentCity: statusResponse?.currentCity,
//     //       isAlreadyRegistered: true,
//     //       homeCity: statusResponse?.homeCity,
//     //       designation: statusResponse?.designation,
//     //       company: statusResponse?.company,
//     //       emailId: statusResponse?.emailId,
//     //       upiId: statusResponse?.upiId,
//     //       bloodGroup: statusResponse?.bloodGroup,
//     //       userQr: statusResponse?.userQr,
//     //       recordID: contact.recordID,
//     //       isFavourite: false,
//     //       isBuniness: false,
//     //     },
//     //   ];

//     //   const obj = addContactToDB(array);
//     //   const sortedArray = [...contactData, obj].sort((a, b) =>
//     //     (a.firstName || '').localeCompare(b.firstName || ''),
//     //   );
//     //   dispatch({type: SET_CONTACTS, data: sortedArray});

//     //   dispatch(updateLoaderStatus(false));
//     // });
//   };

//   const openContactForm = () => {
//     let ob = {
//       alternateNumber: item.phoneNumber,
//       availabilityStatus: '',
//       bloodGroup: '',
//       businessUser: {},
//       company: '',
//       currentCity: '',
//       defaultNumber: item.phoneNumber,
//       designation: '',
//       emailId: '',
//       firstName: item.name,
//       groups: '[{"id":1,"name":"Public"}]',
//       homeCity: '',
//       id: '',
//       isAlreadyRegistered: false,
//       isBlock: false,
//       isBusinessUser: false,
//       isFavourite: false,
//       isSpam: false,
//       lastName: '',
//       phoneNumber: item.phoneNumber,
//       profile: '',
//       recordID: '13757',
//       upiId: '',
//       userId: '',
//       userQr: '',
//       userStatus: '',
//     };
//     navigation.navigate('CompleteProfile', {
//       data: ob,
//       comingFrom: 'recentscreen',
//       timeline: false,
//     });
//   };

//   const confirmShared = (response: any) => {
//     console.log('response at: ', JSON.stringify(response));
//     // dispatch(updateLoaderStatus(false))

//     if (response.status) {
//       showMessage(response.message);
//       //setReminder(response.data)
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }
//     setCallnotePop(false);
//     dispatch(updateLoaderStatus(false));
//   };

//   const openProfileTimeline = () => {
//     // console.log("itemmm",item);

//     let data = getContactInLocalDB(item.phoneNumber);
//     console.log('data', JSON.stringify(data));

//     if (data != undefined) {
//       if (data.profileType == 2) {
//         navigation.navigate('BusinessProfile', {
//           data: data,
//           comingFrom: 'savedContact',
//           keyboard: '',
//           timeline: false,
//         });
//       } else {
//         navigation.navigate('CompleteProfile', {
//           data: data,
//           comingFrom: 'savedContact',
//           timeline: false,
//         });
//       }
//     } else {
//       let array = [item.phoneNumber];
//       let ob = {
//         alternateNumber: array,
//         availabilityStatus: '',
//         bloodGroup: '',
//         businessUser: {},
//         company: '',
//         currentCity: '',
//         defaultNumber: item.phoneNumber,
//         designation: '',
//         emailId: '',
//         firstName: item.name,
//         groups: '[{"id":1,"name":"Public"}]',
//         homeCity: '',
//         id: '',
//         isAlreadyRegistered: false,
//         isBlock: false,
//         isBusinessUser: false,
//         isFavourite: false,
//         isSpam: false,
//         lastName: '',
//         phoneNumber: item.phoneNumber,
//         profile: '',
//         recordID: '',
//         upiId: '',
//         userId: '',
//         userQr: '',
//         userStatus: '',
//       };
//       navigation.navigate('CompleteProfile', {
//         data: ob,
//         comingFrom: 'recentscreen',
//         timeline: false,
//       });
//       console.log('obj', ob);
//     }
//   };

//   const onSendCallNote = (callnote: string, type: string) => {
//     if (!socket.connected) {
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//       const nameParts = item.name ? item.name.split(' ') : []; // Split the name into parts based on space
//       const firstName = nameParts[0] || ''; // First part is the first name
//       const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

//     if (statusResponse._id) {
//       const body = {
//         type: 'callnote',
//         recievers: [statusResponse._id],
//         eventData: {
//           callnote: callnote,
//           type: type,
//           phoneNumber: item.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };

//       socket.emit('ShareContacts', body, confirmShared);
//     } else {
//           const body = {
//         type: 'callnote',
//         recievers: [],
//         eventData: {
//           callnote: callnote,
//           type: type,
//           phoneNumber: item.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };
//       console.log('ytpe', JSON.stringify(body));
//       socket.emit('ShareContacts', body, confirmShared);
//     }
//   };
//   const sendAsSms = (callnote: string) => {
//     const text = callnote;
//     const url =
//       Platform.OS === 'android'
//         ? `sms:${statusResponse.phoneNumber}?body=${text}`
//         : `sms:/open?addresses=${statusResponse.phoneNumber}&body=${text}`;

//     Linking.openURL(url);
//     setCallnotePop(false);
//   };

//   const sendReminder = (note: any, time: any) => {
//     if (!socket.connected) {
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//     // Convert selected time & current time to timestamps for comparison
//     const selectedTime = new Date(time).getTime(); // Convert to milliseconds
//     const currentTime = new Date().getTime(); // Get current timestamp

//     // Prevent past time from being sent
//     if (selectedTime <= currentTime) {
//       showMessage('Invalid time! Please select a valid time.');
//       return;
//     }

//     const nameParts = item.name ? item.name.split(' ') : []; // Split the name into parts based on space
//     const firstName = nameParts[0] || ''; // First part is the first name
//     const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

//     if (statusResponse._id) {
//       const body = {
//         type: 'reminder',
//         recievers: [statusResponse._id],
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: item.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };
//       console.log('body', JSON.stringify(body));

//       socket.emit('ShareContacts', body, confirmSharedR);
//     } else {
//       const body = {
//         type: 'reminder',
//         recievers: [statusResponse._id],
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: item.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };
//       console.log('body', JSON.stringify(body));

//       socket.emit('ShareContacts', body, confirmSharedR);
//     }
//   };

//   const setReminder = (data: any) => {
//     console.log('timee==>', data);

//     const triggerAtMillis = convertToTimestamp(data.eventData.time); // 1 minute from now
//     AlarmModule.setReminder(
//       item.name,
//       JSON.stringify(data),
//       triggerAtMillis,
//       item.phoneNumber,
//     );
//     setRemindPop(false);
//   };
//   const confirmSharedR = (response: any) => {
//     console.log('res', JSON.stringify(response));

//     if (response.status) {
//       showMessage(response.message);
//       setReminder(response.data);
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }
//     setRemindPop(false);
//     dispatch(updateLoaderStatus(false));
//   };

//   const getStatus = (item: any) => {
//     // console.log("<<<<<<item>>>",JSON.stringify(item));
//     if (!isEmpty(item.availabilityStatus)) {
//       let date = item.availabilityStatus.time;
//       const currentDateTime = moment.tz('Asia/Kolkata');
//       const inputDateTime = moment.tz(
//         date,
//         'YYYY-MM-DD HH:mm:ss',
//         'Asia/Kolkata',
//       );

//       // console.log("current time ",currentDateTime);
//       // console.log("coming tiome",inputDateTime);
//       const localTime = moment.utc(date).format('hh:mm A');
//       const daysDiff = inputDateTime.diff(currentDateTime, 'days');

//       let dayIndicator = '';
//       if (daysDiff === 0) {
//         dayIndicator = 'today';
//       } else if (daysDiff === 1) {
//         dayIndicator = 'tomorrow';
//       }

//       if (inputDateTime.isAfter(currentDateTime)) {
//         return (
//           item.availabilityStatus.reason + 'till ' + dayIndicator + localTime
//         );
//       } else {
//         return item.userStatus;
//       }
//     } else {
//       return item.userStatus;
//     }
//   };
//   const onCall = () => {
//     console.log('callingSim', callingSim);

//     if (Platform.OS === 'android') {
//       NativeModules.DemoClass.MakeACall(
//         item.phoneNumber,
//         callingSim ? '0' : '1',
//       );
//     }
//     showMessage('Calling ' + item.phoneNumber);
//   };
//   const onChangeSim = () => setCallingSim(prevState => !prevState);

//   const openShare = async (phoneNumber:any) => {
//     try {
//       const shareMessage = `Here is the shared contact number: ${phoneNumber}`;

//       await Share.share({
//         message: shareMessage,
//         title: 'Share Contact',
//       });
//     } catch (error) {
//       console.error('Error sharing number:', error);
//     }
//   };

//   return (
//     <View style={myStyles.mainView}>
//       <Text style={myStyles.phone_text}>{item.phoneNumber}</Text>

//       {statusResponse && statusResponse !== 'fail' ? (
//         <Text style={[myStyles.meetingText, {color: colors.green}]}>
//           {"'"} {getStatus(statusResponse)} {"'"}
//         </Text>
//       ) : (
//         <Text style={myStyles.meetingText}>
//           {'Not using Dialer App '}
//           <Text
//             style={[
//               myStyles.meetingText,
//               {color: colors.green, fontWeight: '800'},
//             ]}
//             onPress={() => openShare(item.phoneNumber)}>
//             {'      '}
//             {'+ Invite'}
//           </Text>
//         </Text>
//       )}

//       <View style={[myStyles.mainView1, {flex: 1}]}>
//         {/* <CallButtonSmall
//           onCall={onCall}
//           simInfo={simInfoList}
//           callingSim={callingSim}
//           onChangeSim={onChangeSim}
//         /> */}
//         <Pressable
//           style={myStyles.callTabView}
//           onPress={() => setCallnotePop(true)}>
//           <CustomImage
//             source={Icons.resend}
//             style={myStyles.tabIcon}
//             tintColor={colors.white}
//           />
//         </Pressable>
//         <Pressable
//           style={myStyles.callTabView}
//           onPress={() => setRemindPop(true)}>
//           <CustomImage
//             source={Icons.clock}
//             style={myStyles.tabIcon}
//             tintColor={colors.white}
//           />
//         </Pressable>

//         <Pressable
//           style={myStyles.callTabView}
//           // onPress={onPressAdd}
//           onPress={() => openProfileTimeline()}>
//           <CustomImage
//             source={Icons.avatar}
//             style={myStyles.tabIcon}
//             tintColor={colors.white}
//           />
//         </Pressable>
//       </View>
//       {/* <Button
//                 title={'+ Easy Save'}
//                 buttonExtStyle={myStyles.saveButton}
//                 titleExtStyle={myStyles.saveTitle}
//                 onPress={onSaveContact}
//         /> */}
//       {/* <Text style={[myStyles.saveTitle,{color:'red'}]}>{getNameforContact(item)}</Text> */}
//       {getNameforContactLength(item).length == 0 && (
//         <>
//           {statusResponse && statusResponse !== 'fail' ? (
//             <Pressable
//               style={[
//                 myStyles.saveButton,
//                 {backgroundColor: colors.lightSeaGreen},
//               ]}
//               onPress={onSaveContact}>
//               <CustomImage
//                 source={Icons.add_dialer}
//                 style={myStyles.saveImage}
//                 tintColor={colors.white}
//               />
//               <Text style={myStyles.saveTitle}>{'Easy save'}</Text>
//             </Pressable>
//           ) : (
//             <Pressable
//               style={[myStyles.saveButton, {backgroundColor: colors.pureBlack}]}
//               onPress={() => openContactForm()}>
//               <CustomImage
//                 source={Icons.add_dialer}
//                 style={myStyles.saveImage}
//                 tintColor={colors.white}
//               />
//               <Text style={myStyles.saveTitle}>{' Save'}</Text>
//             </Pressable>
//           )}
//         </>
//       )}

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
//     </View>
//   );
// };

// export default CallListExpandView;

// const myStyles = StyleSheet.create({
//   container: {
//     marginHorizontal: (matrics.screenWidth * 4) / 100,
//     paddingBottom: (matrics.screenAverage * 5) / 100,
//   },
//   saveButton: {
//     width: (matrics.screenAverage * 18) / 100,
//     minHeight: (matrics.screenAverage * 7) / 100,
//     backgroundColor: colors.baseBlack,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: (matrics.screenWidth * 10) / 100,
//     marginVertical: (matrics.screenWidth * 5) / 100,
//     flexDirection: 'row',
//   },
//   saveTitle: {
//     fontSize: fontSize.font16,
//     color: colors.white,
//     fontFamily: fontType.NunitoRegular,
//   },
//   saveImage: {
//     width: (matrics.screenAverage * 3) / 100,
//     height: (matrics.screenAverage * 3) / 100,
//     marginTop: '3%',
//     marginRight: '4%',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   mainView: {
//     marginHorizontal: (matrics.screenWidth * 4) / 100,
//     paddingVertical: (matrics.screenAverage * 2) / 100,
//     flex: 1,
//     alignItems: 'center',
//     backgroundColor: 'white',
//     borderBottomWidth: 0,
//     borderColor: 'gray',
//     marginTop: -20,
//     paddingTop: 20,
//   },

//   mainView1: {
//     justifyContent: 'space-around',
//     width: '100%',
//     marginHorizontal: (matrics.screenWidth * 4) / 100,
//     paddingVertical: (matrics.screenAverage * 2) / 100,
//     flexDirection: 'row',
//     marginBottom: '2%',
//   },

//   callTabView: {
//     backgroundColor: colors.baseBlack,
//     borderRadius: (matrics.screenWidth * 10) / 100 / 2,
//     width: (matrics.screenWidth * 12) / 100,
//     height: (matrics.screenWidth * 12) / 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabIcon: {
//     width: (matrics.screenAverage * 3) / 100,
//     height: (matrics.screenAverage * 3) / 100,
//     marginBottom: (matrics.screenAverage * 0.5) / 100,
//   },

//   tabIcon2: {
//     width: (matrics.screenAverage * 5) / 100,
//     height: (matrics.screenAverage * 5) / 100,
//     marginBottom: (matrics.screenAverage * 0.5) / 100,
//   },

//   addContact: {
//     width: (matrics.screenAverage * 7) / 100,
//     height: (matrics.screenAverage * 7) / 100,
//     alignSelf: 'center',
//     marginTop: (matrics.screenAverage * 5) / 100,
//   },

//   addContact1: {
//     width: (matrics.screenAverage * 7) / 100,
//     height: (matrics.screenAverage * 7) / 100,
//   },

//   locationIcon: {
//     width: (matrics.screenAverage * 4) / 100,
//     height: (matrics.screenAverage * 4) / 100,
//   },

//   mainText: {
//     alignSelf: 'center',
//     textAlign: 'center',
//     marginVertical: (matrics.screenAverage * 5) / 100,
//   },

//   grayText: {
//     color: colors.dimBlack,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoExtraBold,
//   },

//   inviteText: {
//     color: colors.gray,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoExtraBold,
//   },

//   meetingText: {
//     color: colors.pureBlack,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'center',
//     marginBottom: '5%',
//     marginTop: '5%',
//   },

//   phone_text: {
//     color: colors.pureBlack,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'left',
//     // marginBottom: '5%',
//     // marginTop: '5%',
//   },
//   titleText: {
//     color: colors.grayDark,
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoExtraBold,
//   },

//   titleText1: {
//     color: colors.grayDark,
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoExtraBold,
//   },
// });

import React, {useMemo, useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  Pressable,
  Share,
  StyleSheet,
  NativeModules,
  Linking,
  Platform,
  InteractionManager,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';

import {getContactInLocalDBWithNumber} from '../../../LocalDB/ContactDB';
import {
  normalizePhoneNumber,
  isEmpty,
  showMessage,
  convertToTimestamp,
  hasLocationPermission,
} from '../../../Utils';

import CallNote from '../../../Component/CallNote';
import ReminderModal from '../../../Component/ReminderModal';
import Geolocation from 'react-native-geolocation-service';

import CommentIcon from '../../../Assets/icn/comment.svg';
import ContactRecent from '../../../Assets/icn/contact_recent.svg';
import ClockIcon from '../../../Assets/icn/history.svg';
import LocationIcon from '../../../Assets/icn/LocationIcon.svg';
import AddUserIcon from '../../../Assets/icn/addContact.svg'; // Ensure this path is correct

import {colors, fontSize, fontType} from '../../../Theme';
import socket from '../../../Utils/socket';
import {updateLoaderStatus} from '../../../Redux/Actions/UserAction';
import LocationAlert from '../../../Component/PopUp/LocationAlert';
import Colors from '../../../Theme/Colors';

const CallListExpandView = React.memo(({item}: any) => {
  const navigation: any = useNavigation();
  const statusResponse = useSelector(
    (state: any) => state.deviceData.statusResponse,
  );
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const [callNotePop, setCallnotePop] = useState(false);
  const [remindPop, setRemindPop] = useState(false);
  const [locationPop, setLocationPop] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const {AlarmModule} = NativeModules;

  const phoneNumber = item?.phoneNumber || '';
  // Check if Dylr User (Must have a valid status response and NOT be 'fail')
  // 1. Normalize numbers to avoid mismatch due to spaces or dashes
  const currentPhone = item?.phoneNumber
    ? normalizePhoneNumber(item.phoneNumber)
    : '';
  const responsePhone = statusResponse?.phoneNumber
    ? normalizePhoneNumber(statusResponse.phoneNumber)
    : '';

  // 2. The Identity Check: Valid status AND matching phone number
  const isDylrUser =
    statusResponse &&
    statusResponse.status !== 'fail' &&
    statusResponse._id &&
    currentPhone === responsePhone; // <--- Prevents Ghost Data

  // --- CHECK IF SAVED IN DB ---
  const [savedContact, setSavedContact] = useState<any>(null);

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      if (!phoneNumber) return;

      const normalized = normalizePhoneNumber(phoneNumber);
      let contact = null;

      // 1. Try Raw Number
      contact = getContactInLocalDBWithNumber(phoneNumber);

      // 2. Try Normalized (e.g. 9999999999)
      if (!contact) contact = getContactInLocalDBWithNumber(normalized);

      // 3. Try with Country Code (e.g. +919999999999)
      if (!contact) contact = getContactInLocalDBWithNumber(`+91${normalized}`);

      // 4. Try with 0 Prefix (e.g. 09999999999)
      if (!contact) contact = getContactInLocalDBWithNumber(`0${normalized}`);

      setSavedContact(contact);
    });

    return () => task.cancel();
  }, [phoneNumber, item]);

  const isContactSaved = !!(
    savedContact &&
    (savedContact.recordID || savedContact.firstName)
  );

  // --- 4TH BUTTON ACTION ---
  const handleFourthButtonPress = useCallback(() => {
    if (isContactSaved) {
      // FLOW: If saved, open Profile (Timeline view)
      const targetScreen =
        savedContact.profileType == 2 ? 'BusinessProfile' : 'CompleteProfile';
      const finalData = {
        ...savedContact,
        displayName:
          savedContact.displayName || item.name || savedContact.firstName,
        name: savedContact.name || item.name,
      };

      navigation.navigate(targetScreen, {
        data: finalData,
        comingFrom: 'savedContact',
        timeline: true,
      });
    } else {
      // FLOW: Not Saved -> Go to Save Screen
      // We pass 'isDylrUser' and the 'statusResponse' data to autofill if applicable
      const rawName = item.name && item.name !== phoneNumber ? item.name : '';

      let initialData = {
        phoneNumber: phoneNumber,
        defaultNumber: phoneNumber,
        firstName: rawName,
        name: rawName,
        // If Dylr user, merge that data in
        ...(isDylrUser ? statusResponse : {}),
        isDylrUser: !!isDylrUser, // Explicit flag for next screen
      };

      navigation.navigate('CompleteProfile', {
        data: initialData,
        comingFrom: 'recentscreen',
        timeline: false,
      });
    }
  }, [
    isContactSaved,
    savedContact,
    isDylrUser,
    statusResponse,
    phoneNumber,
    item,
    navigation,
  ]);

  // --- HELPERS (Keep your existing helpers for Note, Reminder, Location) ---
  const confirmShared = (response: any) => {
    console.log('response at: ', JSON.stringify(response));
    if (response.status) showMessage(response.message);
    else showMessage('Oops!, ' + response.message);
    setLoadingLocation(false);
    setLocationPop(false);
    setCallnotePop(false);
    dispatch(updateLoaderStatus(false));
  };
  const onSendCallNote = (callnote: string, type: string) => {
    if (!callnote.trim()) return showMessage('Please enter a note');

    if (isDylrUser) {
      if (!socket.connected) return showMessage('Oops, Socket not connected');
      const nameParts = item.name ? item.name.split(' ') : [];
      const firstName = nameParts[0] || '';
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

      const body = {
        type: 'callnote',
        recievers: [statusResponse._id],
        eventData: {
          callnote,
          type,
          phoneNumber: item.phoneNumber,
          firstName,
          lastName,
        },
        token: userData.token,
      };
      socket.emit('ShareContacts', body, confirmShared);
    } else {
      Alert.alert(
        'Send Call Note',
        'This user is not on Dylr. Do you want to send this note via SMS?',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Send SMS', onPress: () => sendAsSms(callnote)},
        ],
      );
    }
  };
  const sendAsSms = (text: string) => {
    setCallnotePop(false);
    const url =
      Platform.OS === 'android'
        ? `sms:${phoneNumber}?body=${encodeURIComponent(text)}`
        : `sms:/open?addresses=${phoneNumber}&body=${encodeURIComponent(text)}`;
    Linking.openURL(url).catch(err => showMessage('Could not open SMS app'));
  };
  const sendReminder = (note: any, time: any) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    // Convert selected time & current time to timestamps for comparison
    const selectedTime = new Date(time).getTime(); // Convert to milliseconds
    const currentTime = new Date().getTime(); // Get current timestamp

    // Prevent past time from being sent
    if (selectedTime <= currentTime) {
      showMessage('Invalid time! Please select a valid time.');
      return;
    }

    const nameParts = item.name ? item.name.split(' ') : []; // Split the name into parts based on space
    const firstName = nameParts[0] || ''; // First part is the first name
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

    if (statusResponse._id) {
      const body = {
        type: 'reminder',
        recievers: [statusResponse._id],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      socket.emit('ShareContacts', body, confirmSharedR);
    } else {
      const body = {
        type: 'reminder',
        recievers: [statusResponse._id],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      socket.emit('ShareContacts', body, confirmSharedR);
    }
  };

  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const triggerAtMillis = convertToTimestamp(data.eventData.time); // 1 minute from now
    AlarmModule.setReminder(
      item.name,
      JSON.stringify(data),
      triggerAtMillis,
      item.phoneNumber,
    );
    setRemindPop(false);
  };
  const confirmSharedR = (response: any) => {
    console.log('res', JSON.stringify(response));

    if (response.status) {
      showMessage(response.message);
      setReminder(response.data);
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };
  const onLocationPress = async () => {
    if (!isConnected) return showMessage('Oops, Internet not connected');
    const hasPermission = await hasLocationPermission();
    if (!hasPermission) return showMessage('Location permission denied');

    if (isDylrUser) setLocationPop(true);
    else
      Alert.alert(
        'Share Location',
        'This user is not on Dylr. Do you want to share your location via SMS?',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Send SMS', onPress: shareLocationViaSMS},
        ],
      );
  };
  const shareLocationViaSocket = () => {
    if (!socket.connected) return showMessage('Oops, Socket not connected');
    setLoadingLocation(true);
    Geolocation.getCurrentPosition(
      position => {
        const nameParts = item.name ? item.name.split(' ') : [];
        const firstName = nameParts[0] || '';
        const lastName =
          nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
        const body = {
          type: 'location',
          recievers: [statusResponse._id],
          eventData: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            phoneNumber: item.phoneNumber,
            firstName,
            lastName,
          },
          token: userData.token,
        };
        socket.emit('ShareContacts', body, confirmShared);
      },
      error => {
        setLoadingLocation(false);
        showMessage('Oops!, ' + error.message);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };
  const shareLocationViaSMS = () => {
    dispatch(updateLoaderStatus(true));
    Geolocation.getCurrentPosition(
      position => {
        dispatch(updateLoaderStatus(false));
        const {latitude, longitude} = position.coords;
        const mapUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
        const message = `Here is my current location: ${mapUrl}`;
        sendAsSms(message);
      },
      error => {
        dispatch(updateLoaderStatus(false));
        showMessage('Unable to fetch location: ' + error.message);
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const statusText = useMemo(() => {
    if (!statusResponse) return '';
    if (!isEmpty(statusResponse.availabilityStatus)) {
      const date = statusResponse.availabilityStatus.time;
      return `${statusResponse.availabilityStatus.reason} till ${moment
        .utc(date)
        .format('hh:mm A')}`;
    }
    return statusResponse.userStatus || '';
  }, [statusResponse]);

  return (
    <View style={styles.container}>
      <Text style={styles.userPhone}>{phoneNumber}</Text>

      <View style={styles.statusSection}>
        {isDylrUser ? (
          <Text style={styles.dylrStatusText}>
            {statusText || 'Hey there!, I am using Dylr App'}
          </Text>
        ) : (
          <View style={styles.invitePill}>
            <Text style={styles.notUsingText}>Not using Dylr App</Text>
            <Pressable
              onPress={() => {
                /* Share Logic */
              }}>
              <Text style={styles.inviteBtnText}>Invite</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={styles.actionRow}>
        {/* 1. Note */}
        <Pressable
          style={styles.actionBtnGrey}
          onPress={() => setCallnotePop(true)}>
          <CommentIcon width={24} height={24} />
        </Pressable>

        {/* 2. Reminder */}
        <Pressable
          style={styles.actionBtnGrey}
          onPress={() => setRemindPop(true)}>
          <ClockIcon width={24} height={24} />
        </Pressable>

        {/* 3. Location */}
        <Pressable style={styles.actionBtnGrey} onPress={onLocationPress}>
          <LocationIcon width={24} height={24} />
        </Pressable>

        {/* 4. DYNAMIC BUTTON (The requested Logic) */}
        <Pressable
          style={[
            // If NOT saved AND is Dylr User -> Green
            // Otherwise -> Grey
            !isContactSaved && isDylrUser
              ? styles.actionBtnGreen
              : styles.actionBtnGrey,
          ]}
          onPress={handleFourthButtonPress}>
          {isContactSaved ? (
            // SAVED: Show Profile/Chat Icon
            <ContactRecent width={24} height={24} />
          ) : (
            // NOT SAVED: Show Add User Icon
            <AddUserIcon width={24} height={24} />
          )}
        </Pressable>
      </View>

      {/* Modals */}
      <CallNote
        isOpen={callNotePop}
        onClosed={() => setCallnotePop(false)}
        onPress={onSendCallNote}
      />
      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <LocationAlert
        visible={locationPop}
        loading={loadingLocation}
        onClosed={() => setLocationPop(false)}
        onPress={shareLocationViaSocket}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  userPhone: {
    fontSize: fontSize.font16,
    fontFamily: fontType.manrope_bold,
    color: Colors.hex_292929,
    marginBottom: 4,
  },
  statusSection: {marginBottom: 10},
  dylrStatusText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope,
    color: Colors.hex_606060,
  },
  invitePill: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_eee,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  notUsingText: {fontSize: fontSize.font14, color: colors.gray},
  inviteBtnText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_bold,
    color: colors.pureBlack,
  },
  actionRow: {flexDirection: 'row', justifyContent: 'space-between'},
  actionBtnGrey: {
    width: 77.5,
    height: 44,
    backgroundColor: Colors.hex_F3F4F6,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnGreen: {
    width: 77.5,
    height: 44,
    backgroundColor: Colors.hex_D4F63D,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CallListExpandView;
