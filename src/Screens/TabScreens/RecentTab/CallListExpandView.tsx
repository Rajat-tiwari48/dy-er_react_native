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


import React, {useMemo, useState, useCallback} from 'react';
import {
  View,
  Text,
  Pressable,
  Share,
  StyleSheet,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';

import {
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
} from '../../../LocalDB/ContactDB';
import {
  normalizePhoneNumber,
  isEmpty,
  showMessage,
} from '../../../Utils';

import CallNote from '../../../Component/CallNote';
import ReminderModal from '../../../Component/ReminderModal';

import CommentIcon from '../../../Assets/icn/comment.svg';
import ClockIcon from '../../../Assets/icn/history.svg';
import GalleryIcon from '../../../Assets/icn/contact_recent.svg';
import AddUserIcon from '../../../Assets/icn/addContact.svg';

import {colors, fontSize, fontType} from '../../../Theme';

/* =========================================================
   COMPONENT
========================================================= */

const CallListExpandView = React.memo(({item}: any) => {
  const navigation: any = useNavigation();

  const statusResponse = useSelector(
    (state: any) => state.deviceData.statusResponse,
  );

  const [callNotePop, setCallnotePop] = useState(false);
  const [remindPop, setRemindPop] = useState(false);

  const phoneNumber = item?.phoneNumber || '';
  const isDylrUser = statusResponse && statusResponse !== 'fail';

  /* =========================================================
     PRE-COMPUTED DATA (NO DB IN RENDER)
  ========================================================= */

  const savedContact = useMemo(() => {
    if (!phoneNumber) return null;
    const normalized = normalizePhoneNumber(phoneNumber);
    return getContactInLocalDBWithNumber(normalized);
  }, [phoneNumber]);

  const isContactSaved = !!savedContact?.firstName;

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

  /* =========================================================
     HANDLERS (MEMOIZED)
  ========================================================= */

  const openProfileTimeline = useCallback(() => {
    const data = getContactInLocalDB(phoneNumber);
    navigation.navigate('CompleteProfile', {
      data: data || {
        phoneNumber,
        firstName: item?.name || '',
      },
      comingFrom: data ? 'savedContact' : 'recentscreen',
      timeline: false,
    });
  }, [navigation, phoneNumber, item?.name]);

  const openContactForm = useCallback(() => {
    navigation.navigate('CompleteProfile', {
      data: {
        phoneNumber,
        firstName: item?.name || '',
      },
      comingFrom: 'recentscreen',
      timeline: false,
    });
  }, [navigation, phoneNumber, item?.name]);

  const onSaveContact = useCallback(() => {
    if (isDylrUser) {
      navigation.navigate('CompleteProfile', {
        data: statusResponse,
        comingFrom: 'CallHistory',
        timeline: false,
      });
    }
  }, [navigation, isDylrUser, statusResponse]);

  const openShare = useCallback(async () => {
    try {
      await Share.share({
        message: `Here is the shared contact number: ${phoneNumber}`,
      });
    } catch {
      showMessage('Unable to share contact');
    }
  }, [phoneNumber]);

  /* =========================================================
     UI
  ========================================================= */

  return (
    <View style={styles.container}>
      {/* Phone Number */}
      <Text style={styles.userPhone}>{phoneNumber}</Text>

      {/* Status / Invite */}
      <View style={styles.statusSection}>
{isDylrUser ? (
  <Text style={styles.dylrStatusText}>
    {statusText || 'Hey there!, I am using Dylr App'}
  </Text>
) : (
  <View style={styles.invitePill}>
    <Text style={styles.notUsingText}>Not using Dylr App</Text>

    <Pressable onPress={openShare}>
      <Text style={styles.inviteBtnText}>Invite</Text>
    </Pressable>
  </View>
)}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <Pressable
          style={styles.actionBtnGrey}
          onPress={() => setCallnotePop(true)}>
          <CommentIcon width={24} height={24} />
        </Pressable>

        <Pressable
          style={styles.actionBtnGrey}
          onPress={() => setRemindPop(true)}>
          <ClockIcon width={24} height={24} />
        </Pressable>

        <Pressable
          style={styles.actionBtnGrey}
          onPress={openProfileTimeline}>
          <GalleryIcon width={24} height={24} />
        </Pressable>

        <Pressable
          style={isDylrUser ? styles.actionBtnGreen : styles.actionBtnGrey}
          onPress={!isContactSaved ? openContactForm : onSaveContact}>
          <AddUserIcon width={24} height={24} />
        </Pressable>
      </View>

      {/* Modals */}
      <CallNote
        isOpen={callNotePop}
        onClosed={() => setCallnotePop(false)}
        onPress={() => {}}
      />

      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={() => {}}
      />
    </View>
  );
});

export default CallListExpandView;

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
  },

  userPhone: {
    fontSize: 16,
    fontFamily: fontType.NunitoBold,
    color: '#292929',
    marginBottom: 4,
  },

  statusSection: {
    marginBottom: 10,
  },

  dylrStatusText: {
    fontSize: 14,
    fontFamily: fontType.NunitoRegular,
    color: '#606060',
  },

  invitePill: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  notUsingText: {
    fontSize: fontSize.font14,
    color: colors.gray,
  },

  inviteBtnText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.pureBlack,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  actionBtnGrey: {
    width: 77.5,
    height: 44,
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionBtnGreen: {
    width: 77.5,
    height: 44,
    backgroundColor: '#D4F63D',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
