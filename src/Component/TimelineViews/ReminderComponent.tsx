// // ReminderComponent.js
// import React, {useCallback, useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   StyleSheet,
//   Image,
//   Alert,
//   Platform,
//   NativeModules,
//   RefreshControl,
// } from 'react-native';
// import {
//   colors,
//   fontSize,
//   fontType,
//   Icons,
//   Images,
//   matrics,
//   url,
// } from '../../Theme';
// import {useDispatch, useSelector} from 'react-redux';
// import ReminderView from './ReminderView';
// import {
//   Menu,
//   MenuOptions,
//   MenuOption,
//   MenuTrigger,
//   MenuProvider,
// } from 'react-native-popup-menu';
// import {
//   convertToTimestamp,
//   formatTimestamp,
//   getSIMInfo,
//   normalizePhoneNumber,
//   showMessage,
// } from '../../Utils';
// import {TouchableOpacity} from 'react-native-gesture-handler';
// import CustomImage from '../CustomImage';
// import moment from 'moment';
// import CustomButton from '../CustomButton';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import socket from '../../Utils/socket';
// import {
//   getGlobalTimeline,
//   getGlobalTimelineReminder,
//   getProfileTimeline,
// } from '../../Redux/Actions/UserAction';
// import {callApi} from '../../Utils/ApiConfig';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDB,
//   getContactInLocalDBWithNumber,
// } from '../../LocalDB/ContactDB';
// import DeleteAlert from '../PopUp/DeleteAlert';
// import DeleteReminder from '../PopUp/DeleteReminder';
// import ReminderEditModal from '../ReminderEditModal';
// import SimPopUp from '../PopUp/SimPopUp';
// import CallButton from '../../Screens/Profile/UserProfileTabs/CallButton';

// import NoteIcon from '../../Assets/icn/noteIcon.svg';
// import CallIcon from '../../Assets/icn/caller.svg';
// import MessageIcon from '../../Assets/icn/messageIcon3.svg';

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// const ReminderComponent = ({searchText}: any) => {
//   const [reminders, setReminders] = useState([]);

//   const reminderTimeline = useSelector(
//     (state: any) => state.user.reminderTimeline,
//   );
//   const dispatch = useDispatch();
//   const {AlarmModule} = NativeModules;
//   const [remindPop, setRemindPop] = useState(false);
//   const userData = useSelector((state: any) => state.user.userData);
//   const [isdelete, setDelete] = useState(false);
//   const [iitem, setItem] = useState({});
//   // console.log("reminder view= >",JSON.stringify(reminderTimeline));
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const [callingSim, setCallingSim] = useState(true);
//   const navigation: any = useNavigation();
//   const [filteredData, setFilteredData] = useState([]);
//   const [error, setError] = React.useState<Error | null>(null);

//   // useEffect(() => {

//   //   setReminders(reminderTimeline);
//   // }, [reminderTimeline]);

//   useEffect(() => {
//     // Initialize an array to hold the updated data
//     let updatedData = reminderTimeline.map((item: any, index: number) => {
//       // Replace the user_name with the full name from the local DB
//       item.currentIndex = index;
//       item.user_name = getNameforContact(item); // Replace user_name with full name
//       return item;
//     });

//     console.log('updatedData', JSON.stringify(updatedData));

//     // Update the filtered data state with the modified globalTimelineData
//     setFilteredData(updatedData);
//   }, [reminderTimeline]);

//   useEffect(() => {
//     if (searchText) {
//       console.log('searchtextttttt===== > ', searchText);

//       const searchTextLower = searchText.toLowerCase();
//       const filtered = reminderTimeline.filter((item: any) => {
//         const firstName = item.firstName ? item.firstName.toLowerCase() : '';
//         const lastName = item.lastName ? item.lastName.toLowerCase() : '';
//         const userName = item.user_name ? item.user_name.toLowerCase() : ''; // Check for user_name
//         const phoneNumber = item.phoneNumber
//           ? item.phoneNumber.toLowerCase()
//           : '';

//         // Check if the searchText matches any of the fields (firstName, lastName, userName, or phoneNumber)
//         return (
//           firstName.includes(searchTextLower) ||
//           lastName.includes(searchTextLower) ||
//           userName.includes(searchTextLower) ||
//           phoneNumber.includes(searchTextLower)
//         );
//       });

//       setFilteredData(filtered);
//     } else {
//       setFilteredData(reminderTimeline); // Reset if searchText is empty
//     }
//   }, [searchText, reminderTimeline]); // Run when searchText or globalTimelineData changes

//   useFocusEffect(
//     useCallback(() => {
//       console.log('usecall back ');
//       dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
//     }, []),
//   );

//   const getNameforContact = (item: any) => {
//     const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

//     console.log('phoennumber', phoneNumber);

//     let numbr = checkAllNumbersInDB(phoneNumber);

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
//       //  return item.name === '' || !item.name ? phoneNumber : item.name;
//       return phoneNumber;
//     }
//   };

//   const checkAllNumbersInDB = (data: any) => {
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

//   const viewDetails = async (item: any) => {
//     console.log('itemmm', JSON.stringify(item));
//     const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

//     // let data = getContactInLocalDB(phoneNumber);
//     console.log('phoneNumber', phoneNumber);

//     let numb = checkAllNumbersInDB(phoneNumber);

//     let data = getContactInLocalDBWithNumber(numb);

//     if (data != undefined) {
//       console.log('data from db', JSON.stringify(data));
//       // navigation.navigate('CompleteProfile', {
//       //   data: data,
//       //   comingFrom: 'savedContact',
//       //   timeline: false,
//       // });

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
//       let ob = {
//         alternateNumber: phoneNumber || '', // Set empty string if value doesn't exist
//         availabilityStatus: item.availabilityStatus || '', // Check availabilityStatus
//         bloodGroup: item.bloodGroup || '', // Check bloodGroup
//         businessUser: item.businessUser || {}, // Default to empty object if businessUser doesn't exist
//         company: item.company || '', // Check company
//         currentCity: item.currentCity || '', // Default to empty string if currentCity doesn't exist
//         defaultNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
//         designation: item.designation || '', // Check designation
//         emailId: item.emailId || '', // Check emailId
//         firstName: item.name?.trim() ? item.name : item.phoneNumber || '', // Check name, otherwise phoneNumber
//         groups:
//           item.groups?.length > 0 ? item.groups : '[{"id":1,"name":"Public"}]', // Set default groups if empty
//         homeCity: item.homeCity || '', // Default to empty string if homeCity doesn't exist
//         id: item.id || '', // Check id
//         isAlreadyRegistered: item.isAlreadyRegistered || false, // Set false if not available
//         isBlock: item.isBlock || false, // Set false if not available
//         isBusinessUser: item.isBusinessUser || false, // Default to false if isBusinessUser doesn't exist
//         isFavourite: item.isFavourite || false, // Default to false if isFavourite doesn't exist
//         isSpam: item.isSpam || false, // Default to false if isSpam doesn't exist
//         lastName: item.lastName || '', // Default to empty string if lastName doesn't exist
//         phoneNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
//         profile: item.profile || '', // Default to empty string if profile doesn't exist
//         recordID: item.recordID || '', // Check recordID
//         upiId: item.upiId || '', // Check upiId
//         userId: item.userId || '', // Check userId
//         userQr: item.userQr || '', // Check userQr
//         userStatus: item.userStatus || '', // Check userStatus
//       };
//       navigation.navigate('CompleteProfile', {
//         data: ob,
//         comingFrom: 'recentscreen',
//         timeline: false,
//       });
//     }
//     // console.log('data', data);
//   };

//     const viewDetailsMessage = async (item: any) => {
//     console.log('itemmm', JSON.stringify(item));
//     const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

//     // let data = getContactInLocalDB(phoneNumber);
//     console.log('phoneNumber', phoneNumber);

//     let numb = checkAllNumbersInDB(phoneNumber);

//     let data = getContactInLocalDBWithNumber(numb);

//     if (data != undefined) {
//       console.log('data from db', JSON.stringify(data));
//       // navigation.navigate('CompleteProfile', {
//       //   data: data,
//       //   comingFrom: 'savedContact',
//       //   timeline: false,
//       // });

//       if (data.profileType == 2) {
//         navigation.navigate('BusinessProfile', {
//           data: data,
//           comingFrom: 'savedContact',
//           keyboard: '',
//           timeline: true,
//         });
//       } else {
//         navigation.navigate('CompleteProfile', {
//           data: data,
//           comingFrom: 'savedContact',
//           timeline: true,
//         });
//       }
//     } else {
//       let ob = {
//         alternateNumber: phoneNumber || '', // Set empty string if value doesn't exist
//         availabilityStatus: item.availabilityStatus || '', // Check availabilityStatus
//         bloodGroup: item.bloodGroup || '', // Check bloodGroup
//         businessUser: item.businessUser || {}, // Default to empty object if businessUser doesn't exist
//         company: item.company || '', // Check company
//         currentCity: item.currentCity || '', // Default to empty string if currentCity doesn't exist
//         defaultNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
//         designation: item.designation || '', // Check designation
//         emailId: item.emailId || '', // Check emailId
//         firstName: item.name?.trim() ? item.name : item.phoneNumber || '', // Check name, otherwise phoneNumber
//         groups:
//           item.groups?.length > 0 ? item.groups : '[{"id":1,"name":"Public"}]', // Set default groups if empty
//         homeCity: item.homeCity || '', // Default to empty string if homeCity doesn't exist
//         id: item.id || '', // Check id
//         isAlreadyRegistered: item.isAlreadyRegistered || false, // Set false if not available
//         isBlock: item.isBlock || false, // Set false if not available
//         isBusinessUser: item.isBusinessUser || false, // Default to false if isBusinessUser doesn't exist
//         isFavourite: item.isFavourite || false, // Default to false if isFavourite doesn't exist
//         isSpam: item.isSpam || false, // Default to false if isSpam doesn't exist
//         lastName: item.lastName || '', // Default to empty string if lastName doesn't exist
//         phoneNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
//         profile: item.profile || '', // Default to empty string if profile doesn't exist
//         recordID: item.recordID || '', // Check recordID
//         upiId: item.upiId || '', // Check upiId
//         userId: item.userId || '', // Check userId
//         userQr: item.userQr || '', // Check userQr
//         userStatus: item.userStatus || '', // Check userStatus
//       };
//       navigation.navigate('CompleteProfile', {
//         data: ob,
//         comingFrom: 'recentscreen',
//         timeline: false,
//       });
//     }
//     // console.log('data', data);
//   };

//   const hasEventTimePassed = (item: any) => {
//     // Check if the event is already canceled
//     if (item.eventData.status === 'canceled') {
//       return true;
//     }

//     // Get the current time and event time
//     const currentDateTime = moment();
//     const eventDateTime = moment(item.eventData.time);

//     // Check if the event time has passed
//     const eventPassed = eventDateTime.isBefore(currentDateTime);

//     // Return true if the event has passed, otherwise false
//     return eventPassed;
//   };

//   const calculateCardOpacity = (item: any) => {
//     // Get the current time and event time
//     const currentDateTime = moment();
//     const eventDateTime = moment(item.eventData.time);

//     // Check if the event time has passed
//     const eventPassed = eventDateTime.isBefore(currentDateTime);

//     // console.log("timepassed", eventPassed, "Event Date Time:", eventDateTime.format());

//     // Return the opacity based on whether the event has passed
//     return eventPassed ? 0.4 : 1;
//   };

//   const CaneclReminder = (item: any) => {
//     const name = item?.firstName + ' ' + item?.lastName;
//     const triggerAtMillis = convertToTimestamp(item.eventData.time); // 1 minute from now
//     AlarmModule.cancelReminder(
//       name,
//       JSON.stringify(item),
//       triggerAtMillis,
//       item.phoneNumber,
//     );

//     const body = {
//       timelineId: item._id,
//       token: userData.token,
//     };

//     console.log('body', JSON.stringify(body));

//     socket.emit('cancelReminder', body, confirmCanceledReminder);
//   };

//   const confirmCanceledReminder = (response: any) => {
//     console.log('res', JSON.stringify(response));

//     if (response.status) {
//       showMessage(response.message);
//       dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }
//   };

//   const setReminder = (data: any, item: any) => {
//     console.log('timee==>', data);

//     const name = item?.firstName + ' ' + item?.lastName;
//     console.log('name=====>>>>> ', name);

//     const triggerAtMillis = convertToTimestamp(data.eventData.time);
//     AlarmModule.setReminder(
//       name,
//       JSON.stringify(data),
//       triggerAtMillis,
//       item.phoneNumber,
//     );
//     setRemindPop(false);
//   };

//   const sendReminder = (note: any, time: any, item: any) => {
//     console.log('deedeedeed', JSON.stringify(item));

//     if (!socket.connected) {
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//     const nameParts = item.user_name ? item.user_name.split(' ') : []; // Split the name into parts based on space
//     const firstName = nameParts[0] || ''; // First part is the first name
//     const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

//     item.eventData.callnote = note; // Set the latest note

//     if (item.reciever) {
//       const body = {
//         type: 'reminder',
//         recievers: [item.reciever],
//         timelineId: item._id,
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: item.eventData.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };

//       console.log('body editReminder', JSON.stringify(body));
//       // socket.emit('ShareContacts', body, confirmSharedR);
//       socket.emit('editReminder', body, (response: any) =>
//         confirmSharedR(response, item, body, time),
//       );
//     } else {
//       const body = {
//         type: 'reminder',
//         recievers: [],
//         timelineId: item._id,
//         eventData: {
//           callnote: note,
//           time: time,
//           phoneNumber: item.eventData.phoneNumber,
//           firstName: firstName, // Check if name[0] exists
//           lastName: lastName, // Check if name[1] exists
//         },
//         token: userData.token,
//       };
//       console.log('body', JSON.stringify(body));

//       socket.emit('editReminder', body, (response: any) =>
//         confirmSharedR(response, item, body, time),
//       );
//     }
//   };
//   const confirmSharedR = (
//     response: any,
//     item: any,
//     body: any,
//     newTime: any,
//   ) => {
//     console.log('res', JSON.stringify(response));
//     console.log('itemmmm', JSON.stringify(item));
//     console.log('body', JSON.stringify(body));
//     setRemindPop(false);

//     const name = item?.user_name || item?.eventData?.firstName + ' ' + item?.eventData?.lastName || '';
//     const oldTriggerAtMillis = convertToTimestamp(item.eventData.time);
//     const newTriggerAtMillis = convertToTimestamp(newTime);

//     console.log('old time', item.eventData.time);
//     console.log('new time', newTime);
//     console.log('name', name);

//     if (response.status) {
//       showMessage(response.message);

//       // Update the alarm with new time
//       AlarmModule.updateReminder(
//         name,
//         JSON.stringify(item),
//         oldTriggerAtMillis,
//         newTriggerAtMillis,
//         item.eventData.phoneNumber,
//       );

//       // Refresh the timeline
//       dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
//     } else {
//       showMessage('Oops!, ' + response.message);
//     }
//   };

//   const handleLongPress = (item: any) => {
//     setDelete(true);
//     setItem(item);
//     // Alert.alert(
//     //   'Confirmation', // Title
//     //   'Are you sure you want to delete this?', // Message
//     //   [
//     //     {
//     //       text: 'OK',
//     //       onPress: () => DeleteItem(item),
//     //     },
//     //     {
//     //       text: 'Cancel',
//     //       onPress: () => console.log('Cancel Pressed'),
//     //       style: 'cancel',
//     //     },
//     //   ],
//     //   {cancelable: true}, // This allows for the dialog to be dismissed by clicking outside
//     // );
//   };

//   const getEventStatus = (item: any) => {
//     if (item.eventData.status === 'canceled') {
//       return {
//         displayStatus: 'Canceled',
//         opacity: 0.4,
//       };
//     }

//     if (hasEventTimePassed(item)) {
//       return {
//         displayStatus: 'Passed',
//         opacity: calculateCardOpacity(item),
//       };
//     }

//     return {
//       displayStatus: 'Active',
//       opacity: 1,
//     };
//   };

//   const DeleteItem = (item: any) => {
//     setItem('');
//     setDelete(false);
//     const body = {
//       timelineId: item._id,
//       token: userData.token,
//     };

//     console.log('body', JSON.stringify(body));

//     // Cancel the alarm before deleting from server
//     const name = item?.user_name || '';
//     const triggerAtMillis = convertToTimestamp(item.eventData.time);
//     AlarmModule.cancelReminder(
//       name,
//       JSON.stringify(item),
//       triggerAtMillis,
//       item.eventData.phoneNumber,
//     );

//     socket.emit('cancelReminder', body, confirmCanceledReminder);
//   };

//   const getContactNameFromLocalDB = (item: any) => {
//     // Step 1: Normalize the phone number
//     const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
//     // console.log("phoneNumber",phoneNumber);

//     // if(phoneNumber === undefined){
//     //   console.log("itemm undefied",JSON.stringify(item));

//     // }

//     // console.log("phonenumeber",phoneNumber);

//     let numbr = checkAllNumbersInDB(phoneNumber);

//     let data = getContactInLocalDBWithNumber(numbr);
//     //  if(phoneNumber === "+919416083919"){
//     //  console.log('data', JSON.stringify(data));

//     //  }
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
//       //  return item.name === '' || !item.name ? phoneNumber : item.name;
//       return phoneNumber;
//     }
//   };

//   const onCall = (item: any) => {
//     try {
//     console.log('callingSim', callingSim);
//     console.log('callingSim', JSON.stringify(item));
//     const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

//     if (Platform.OS === 'android') {
//       NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
//     }
//   }catch(err:any){
//     // throw new Error('Phone number is required');
//     setError(err instanceof Error ? err : new Error('Unknown error'));

//   }
//   };
//   const onChangeSim = () => setCallingSim(prevState => !prevState);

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

// const renderReminderItem = ({item}: any) => {
//     const status = getEventStatus(item);
//     const isPassed = status.displayStatus === 'Passed';

//     // Date formatting for the main Event
//     const eventMoment = moment(item.eventData.time);
//     const dateStr = eventMoment.format('DD-MM-YYYY');
//     const timeStr = eventMoment.format('hh:mm a');

//     // Date formatting for "Set on"
//     const setOnDateStr = moment(item.createdAt).format('DD-MM-YYYY');
//     const setOnTimeStr = moment(item.createdAt).format('hh:mm a');

//     return (
//       <MenuProvider>
//         <View style={styles.cardContainer}>
//           {/* --- TOP SECTION: Header Label & Status Badge --- */}
//           <View style={styles.headerRow}>
//             <Text style={styles.labelTitle}>Follow-up For:</Text>

//             {/* Status Badge */}
//             <View
//               style={[
//                 styles.statusBadge,
//                 {backgroundColor: isPassed ? Colors.hex_5ED958 : Colors.hex_e0e0e0},
//               ]}>
//               <Text
//                 style={[
//                   styles.statusText,
//                   {color: Colors.hex_000},
//                 ]}>
//                 {status.displayStatus}
//               </Text>
//             </View>
//           </View>

//           {/* --- USER PILL (Navigates to Profile) --- */}
//           <TouchableOpacity
//             style={styles.userPill}
//             onPress={() => viewDetails(item)}>
//             <Image
//               source={
//                 item.profile
//                   ? {uri: `${url.ImageURL}${item.profile}`}
//                   : Images.dummy1
//               }
//               style={styles.pillImage}
//             />
//             <Text style={styles.pillNameText} numberOfLines={1}>
//               {item.user_name}
//             </Text>
//           </TouchableOpacity>

//           {/* --- MAIN DATE TIME --- */}
//           <View style={styles.mainDateContainer}>
//             <Text style={styles.dateTextBase}>
//               on <Text style={styles.dateTextBold}>{dateStr}</Text> at{' '}
//               <Text style={styles.dateTextBold}>{timeStr}</Text>
//             </Text>
//           </View>

//           {/* --- MESSAGE / NOTE SECTION --- */}
//           <View style={styles.messageRow}>
//             {/* SVG Icon */}
//             <View style={styles.iconWrapper}>
//                <NoteIcon width={24} height={24} color={Colors.hex_666666} />
//             </View>
//             <Text style={styles.messageText} numberOfLines={2}>
//               {item.eventData.callnote || 'Follow up message for the user'}
//             </Text>
//           </View>

//           {/* --- SET ON DATE (Highlighted) --- */}
//           <View style={styles.setOntainer}>
//             <Text style={styles.setOnText}>
//               Follow-up set on <Text style={styles.setOnTextBold}>{setOnDateStr}</Text> at <Text style={styles.setOnTextBold}>{setOnTimeStr}</Text>
//             </Text>
//           </View>

//           {/* --- ACTION BUTTONS (Footer) --- */}
//           <View style={styles.actionFooter}>
//             {/* Call Button */}
//            <TouchableOpacity
//     style={styles.actionButton}
//     onPress={() => onCall(item)}>
//     <CallIcon width={20} height={20} color={colors.pureBlack} />
//     <Text style={styles.btnText}>Call</Text>
//   </TouchableOpacity>

//             {/* Message Button */}
//            <TouchableOpacity
//     style={styles.actionButton}
//     onPress={() => viewDetailsMessage(item)}>
//     <MessageIcon width={20} height={20} />
//     <Text style={styles.btnText}>Message</Text>
//   </TouchableOpacity>

//             {/* Menu Button */}
//             <Menu>
//              <MenuTrigger
//       customStyles={{ triggerWrapper: styles.menuTriggerCircle }}>
//       <CustomImage
//         source={Icons.menuVertical}
//         style={styles.menuIconDots}
//         tintColor={colors.pureBlack}
//       />
//               </MenuTrigger>
//               <MenuOptions customStyles={optionsStyles}>
//                 <MenuOption
//                   disabled={hasEventTimePassed(item)}
//                   onSelect={() => {
//                     setRemindPop(true), setItem(item);
//                   }}>
//                   <Text style={[styles.menu_text, {color: hasEventTimePassed(item) ? 'lightgray' : 'black'}]}>
//                     Edit
//                   </Text>
//                 </MenuOption>
//                 <MenuOption onSelect={() => handleLongPress(item)}>
//                   <Text style={styles.menu_text}>Delete</Text>
//                 </MenuOption>
//                 <MenuOption
//                   disabled={hasEventTimePassed(item)}
//                   onSelect={() => CaneclReminder(item)}>
//                   <Text style={[styles.menu_text, {color: hasEventTimePassed(item) ? 'lightgray' : 'black'}]}>
//                     Cancel
//                   </Text>
//                 </MenuOption>
//               </MenuOptions>
//             </Menu>
//           </View>
//         </View>
//       </MenuProvider>
//     );
//   };

//   const emptyList = () => {
//     return (
//       <View
//         style={{
//           height: (matrics.screenAverage * 50) / 100,
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}>
//         <Text style={styles.reminderText2}>No Follow ups found</Text>
//       </View>
//     );
//   };

//   const [isPopupVisible, setIsPopupVisible] = useState(false);

//   const handleSim1Press = () => {
//     console.log('Sim 1 Selected');
//     setIsPopupVisible(false); // Close popup
//   };

//   const handleSim2Press = () => {
//     console.log('Sim 2 Selected');
//     setIsPopupVisible(false); // Close popup
//   };

//   const openPopup = () => {
//     setIsPopupVisible(true);
//   };

//   const closePopup = () => {
//     setIsPopupVisible(false);
//   };
//   const [refreshing, setRefreshing] = useState(false); // State to track refresh status

//   const onRefresh = () => {
//     setRefreshing(true);

//     // Simulate an API call or data update
//     setTimeout(() => {
//       // Refresh data here (e.g., fetch new data from API)
//       dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
//       setRefreshing(false); // End the refreshing animation
//     }); // Simulated delay
//   };

//   if (error) {
//     // Throw to be caught by ErrorBoundary
//     throw error;
//   }

//   return (

//     <>
//       <FlatList
//         data={filteredData}
//         style={{marginBottom: '10%'}}
//         keyExtractor={(item: any) => item._id.toString()}
//         renderItem={renderReminderItem}
//         showsHorizontalScrollIndicator={false}
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }
//         contentContainerStyle={{paddingBottom: 40}}
//         ListEmptyComponent={emptyList}
//       />

//       <DeleteReminder
//         visible={isdelete}
//         onClosed={() => setDelete(false)}
//         onPress={() => DeleteItem(iitem)}
//       />
//       {remindPop && (
//         <ReminderEditModal
//           isOpen={remindPop}
//           data={iitem}
//           onClosed={() => setRemindPop(false)}
//           onPress={(note: any, time: any) => sendReminder(note, time, iitem)}
//         />
//       )}

//       <SimPopUp
//         visible={isPopupVisible}
//         onClosed={closePopup}
//         onSim1Press={handleSim1Press}
//         onSim2Press={handleSim2Press}
//       />
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   // --- CARD STYLES ---
//   cardContainer: {
//     backgroundColor: Colors.hex_fafafa,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: Colors.hex_f0f0f0,
//     marginHorizontal: 16,
//     marginTop: 16,
//     padding: 16,
//     shadowColor: Colors.hex_000,
//     shadowOffset: {width: 0, height: 2},
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   labelTitle: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_8C8C8C,
//     fontFamily: fontType.manrope_regular, // Font Family Updated
//   },
//   statusBadge: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   statusText: {
//     fontSize: fontSize.font12,
//     fontFamily: fontType.manrope_bold, // Font Family Updated
//     fontWeight: '600',
//   },
//   userPill: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.f5,
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     borderRadius: 24,
//     alignSelf: 'flex-start',
//     marginBottom: 16,
//   },
//   pillImage: {
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     marginRight: 8,
//   },
//   actionFooter: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 16,
//     gap: 8, // Exact gap from specs
//   },
//   actionButton: {
//     width: 135, // Exact width from specs
//     height: 40, // Exact height
//     flexDirection: 'row',
//     justifyContent: 'center', // Centers content (Icon + Text)
//     alignItems: 'center',
//     backgroundColor: Colors.white,
//     borderRadius: 16, // Exact radius
//     borderWidth: 1,
//     borderColor: Colors.hex_3D3D3D,
//     gap: 12, // Exact gap between Icon and Text
//   },
//   btnText: {
//     fontSize: fontSize.font14,
//     color: colors.pureBlack,
//     fontFamily: fontType.manrope_medium, // Looks slightly lighter than Bold in screenshot, adjust if needed
//     fontWeight: '500', 
//     lineHeight: 20, 
//   },
//   menuTriggerCircle: {
//     width: 40,  // Exact width
//     height: 40, // Exact height
//     borderRadius: 16, // Exact radius
//     borderWidth: 1,
//     borderColor: Colors.hex_3D3D3D,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: Colors.white,
//   },
//   menuIconDots: {
//     width: 20,
//     height: 20,
//     resizeMode: 'contain',
//   },
//   pillNameText: {
//     fontSize: fontSize.font14,
//     color: colors.pureBlack,
//     fontFamily: fontType.manrope_bold, // Font Family Updated
//     textDecorationLine: 'underline',
//   },
//   mainDateContainer: {
//     marginBottom: 8,
//   },
//   dateTextBase: {
//     fontSize: fontSize.font16,
//     color: Colors.hex_8C8C8C,
//     fontFamily: fontType.manrope_regular, // Font Family Updated
//   },
//   dateTextBold: {
//     fontSize: fontSize.font18,
//     color: Colors.hex_3D3D3D,
//     fontFamily: fontType.manrope_bold, // Font Family Updated
//     fontWeight: '700',
//   },
//   messageRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//     marginTop: 8,
//   },
//   iconWrapper: {
//     marginRight: 8,
//   },
//   messageText: {
//     fontSize: fontSize.font15,
//     color: Colors.hex_666666,
//     fontFamily: fontType.manrope_regular, // Font Family Updated
//     fontWeight: '400',
//     flex: 1,
//   },
//   // --- UPDATED FOLLOW-UP SET ON STYLES ---
//   setOntainer: {
//     alignItems: 'flex-end', // Align right
//     marginBottom: 16,
//   },
//   setOnText: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_666666, // Light Grey Base
//     fontFamily: fontType.manrope_regular,
//   },
//   setOnTextBold: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_3D3D3D, // Dark/Black Highlight
//     fontFamily: fontType.manrope_bold,
//     fontWeight: '700',
//   },
//   // --- FOOTER STYLES ---

//   btnIcon: {
//     width: 20,
//     height: 20,
//     resizeMode: 'contain',
//   },

//   menu_text: {
//     padding: 10,
//     color: Colors.hex_3D3D3D,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.manrope_regular,
//     fontWeight: '500',

//   },
//   reminderText2: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_a0a0a0,
//     fontFamily: fontType.manrope_regular,
//   },
// });

// const optionsStyles = {
//   optionsContainer: {
//     borderRadius: 10,
//     padding: 3,
//   },
//   menu_text: {
//     padding: 5,
//     color: colors.pureBlack,
//     fontFamily: fontType.manrope_regular,
//   },
// };

// export default ReminderComponent;

// ReminderComponent.js
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Alert,
  Platform,
  NativeModules,
  RefreshControl,
  Animated,
} from 'react-native';
import {
  colors,
  fontSize,
  fontType,
  Icons,
  Images,
  matrics,
  url,
} from '../../Theme';
import {useDispatch, useSelector} from 'react-redux';
import ReminderView from './ReminderView';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';
import {
  convertToTimestamp,
  formatTimestamp,
  getSIMInfo,
  normalizePhoneNumber,
  showMessage,
} from '../../Utils';
import {TouchableOpacity} from 'react-native-gesture-handler';
import CustomImage from '../CustomImage';
import moment from 'moment';
import CustomButton from '../CustomButton';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import socket from '../../Utils/socket';
import {
  getGlobalTimeline,
  getGlobalTimelineReminder,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import {callApi} from '../../Utils/ApiConfig';
import {
  checkContactInLocalDBNum,
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
} from '../../LocalDB/ContactDB';
import DeleteAlert from '../PopUp/DeleteAlert';
import DeleteReminder from '../PopUp/DeleteReminder';
import ReminderEditModal from '../ReminderEditModal';
import SimPopUp from '../PopUp/SimPopUp';
import CallButton from '../../Screens/Profile/UserProfileTabs/CallButton';

import MessageIcon from '../../Assets/icn/messageIcon3.svg';
import InfoIcon from '../../Assets/icn/InfoIcon.svg';
import Colors from "../../Theme/Colors";

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const ReminderComponent = ({searchText}: any) => {
  const [reminders, setReminders] = useState([]);

  const reminderTimeline = useSelector(
    (state: any) => state.user.reminderTimeline,
  );
  const dispatch = useDispatch();
  const {AlarmModule} = NativeModules;
  const [remindPop, setRemindPop] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);
  const [isdelete, setDelete] = useState(false);
  const [iitem, setItem] = useState({});
  // console.log("reminder view= >",JSON.stringify(reminderTimeline));
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const [callingSim, setCallingSim] = useState(true);
  const navigation: any = useNavigation();
  const [filteredData, setFilteredData] = useState([]);
  const [error, setError] = React.useState<Error | null>(null);

const [openMap, setOpenMap] = useState<{ [key: string]: boolean }>({});
const animMap = useRef<{ [key: string]: Animated.Value }>({}).current;

const getAnim = (id: string) => {
  if (!animMap[id]) {
    animMap[id] = new Animated.Value(0);
  }
  return animMap[id];
};

const toggleReminder = (id: string) => {
  const isOpen = openMap[id];

  Animated.timing(getAnim(id), {
    toValue: isOpen ? 0 : 1,
    duration: 300,
    useNativeDriver: true,
  }).start();

  setOpenMap(prev => ({
    ...prev,
    [id]: !isOpen,
  }));
};

// const translateX = slideAnim.interpolate({
//   inputRange: [0, 1],
//   outputRange: [120, 0], // slides from right to left
// });

// const opacity = slideAnim;

  // useEffect(() => {

  //   setReminders(reminderTimeline);
  // }, [reminderTimeline]);

  useEffect(() => {
    // Initialize an array to hold the updated data
    let updatedData = reminderTimeline.map((item: any, index: number) => {
      // Replace the user_name with the full name from the local DB
      item.currentIndex = index;
      item.user_name = getNameforContact(item); // Replace user_name with full name
      return item;
    });

    console.log('updatedData', JSON.stringify(updatedData));

    // Update the filtered data state with the modified globalTimelineData
    setFilteredData(updatedData);
  }, [reminderTimeline]);

  useEffect(() => {
    if (searchText) {
      console.log('searchtextttttt===== > ', searchText);

      const searchTextLower = searchText.toLowerCase();
      const filtered = reminderTimeline.filter((item: any) => {
        const firstName = item.firstName ? item.firstName.toLowerCase() : '';
        const lastName = item.lastName ? item.lastName.toLowerCase() : '';
        const userName = item.user_name ? item.user_name.toLowerCase() : ''; // Check for user_name
        const phoneNumber = item.phoneNumber
          ? item.phoneNumber.toLowerCase()
          : '';

        // Check if the searchText matches any of the fields (firstName, lastName, userName, or phoneNumber)
        return (
          firstName.includes(searchTextLower) ||
          lastName.includes(searchTextLower) ||
          userName.includes(searchTextLower) ||
          phoneNumber.includes(searchTextLower)
        );
      });

      setFilteredData(filtered);
    } else {
      setFilteredData(reminderTimeline); // Reset if searchText is empty
    }
  }, [searchText, reminderTimeline]); // Run when searchText or globalTimelineData changes

  useFocusEffect(
    useCallback(() => {
      console.log('usecall back ');
      dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
    }, []),
  );

  const getNameforContact = (item: any) => {
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    console.log('phoennumber', phoneNumber);

    let numbr = checkAllNumbersInDB(phoneNumber);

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
      //  return item.name === '' || !item.name ? phoneNumber : item.name;
      return phoneNumber;
    }
  };

  const checkAllNumbersInDB = (data: any) => {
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

      const viewDetailsMessage = async (item: any) => {
    console.log('itemmm', JSON.stringify(item));
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    // let data = getContactInLocalDB(phoneNumber);
    console.log('phoneNumber', phoneNumber);

    let numb = checkAllNumbersInDB(phoneNumber);

    let data = getContactInLocalDBWithNumber(numb);

    if (data != undefined) {
      console.log('data from db', JSON.stringify(data));
      // navigation.navigate('CompleteProfile', {
      //   data: data,
      //   comingFrom: 'savedContact',
      //   timeline: false,
      // });

      if (data.profileType == 2) {
        navigation.navigate('BusinessProfile', {
          data: data,
          comingFrom: 'savedContact',
          keyboard: '',
          timeline: true,
        });
      } else {
        navigation.navigate('CompleteProfile', {
          data: data,
          comingFrom: 'savedContact',
          timeline: true,
        });
      }
    } else {
      let ob = {
        alternateNumber: phoneNumber || '', // Set empty string if value doesn't exist
        availabilityStatus: item.availabilityStatus || '', // Check availabilityStatus
        bloodGroup: item.bloodGroup || '', // Check bloodGroup
        businessUser: item.businessUser || {}, // Default to empty object if businessUser doesn't exist
        company: item.company || '', // Check company
        currentCity: item.currentCity || '', // Default to empty string if currentCity doesn't exist
        defaultNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
        designation: item.designation || '', // Check designation
        emailId: item.emailId || '', // Check emailId
        firstName: item.name?.trim() ? item.name : item.phoneNumber || '', // Check name, otherwise phoneNumber
        groups:
          item.groups?.length > 0 ? item.groups : '[{"id":1,"name":"Public"}]', // Set default groups if empty
        homeCity: item.homeCity || '', // Default to empty string if homeCity doesn't exist
        id: item.id || '', // Check id
        isAlreadyRegistered: item.isAlreadyRegistered || false, // Set false if not available
        isBlock: item.isBlock || false, // Set false if not available
        isBusinessUser: item.isBusinessUser || false, // Default to false if isBusinessUser doesn't exist
        isFavourite: item.isFavourite || false, // Default to false if isFavourite doesn't exist
        isSpam: item.isSpam || false, // Default to false if isSpam doesn't exist
        lastName: item.lastName || '', // Default to empty string if lastName doesn't exist
        phoneNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
        profile: item.profile || '', // Default to empty string if profile doesn't exist
        recordID: item.recordID || '', // Check recordID
        upiId: item.upiId || '', // Check upiId
        userId: item.userId || '', // Check userId
        userQr: item.userQr || '', // Check userQr
        userStatus: item.userStatus || '', // Check userStatus
      };
      navigation.navigate('CompleteProfile', {
        data: ob,
        comingFrom: 'recentscreen',
        timeline: false,
      });
    }
    // console.log('data', data);
  };

  const viewDetails = async (item: any) => {
    console.log('itemmm', JSON.stringify(item));
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    // let data = getContactInLocalDB(phoneNumber);
    console.log('phoneNumber', phoneNumber);

    let numb = checkAllNumbersInDB(phoneNumber);

    let data = getContactInLocalDBWithNumber(numb);

    if (data != undefined) {
      console.log('data from db', JSON.stringify(data));
      // navigation.navigate('CompleteProfile', {
      //   data: data,
      //   comingFrom: 'savedContact',
      //   timeline: false,
      // });

      if (data.profileType == 2) {
        navigation.navigate('BusinessProfile', {
          data: data,
          comingFrom: 'savedContact',
          keyboard: '',
          timeline: false,
        });
      } else {
        navigation.navigate('CompleteProfile', {
          data: data,
          comingFrom: 'savedContact',
          timeline: false,
        });
      }
    } else {
      let ob = {
        alternateNumber: phoneNumber || '', // Set empty string if value doesn't exist
        availabilityStatus: item.availabilityStatus || '', // Check availabilityStatus
        bloodGroup: item.bloodGroup || '', // Check bloodGroup
        businessUser: item.businessUser || {}, // Default to empty object if businessUser doesn't exist
        company: item.company || '', // Check company
        currentCity: item.currentCity || '', // Default to empty string if currentCity doesn't exist
        defaultNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
        designation: item.designation || '', // Check designation
        emailId: item.emailId || '', // Check emailId
        firstName: item.name?.trim() ? item.name : item.phoneNumber || '', // Check name, otherwise phoneNumber
        groups:
          item.groups?.length > 0 ? item.groups : '[{"id":1,"name":"Public"}]', // Set default groups if empty
        homeCity: item.homeCity || '', // Default to empty string if homeCity doesn't exist
        id: item.id || '', // Check id
        isAlreadyRegistered: item.isAlreadyRegistered || false, // Set false if not available
        isBlock: item.isBlock || false, // Set false if not available
        isBusinessUser: item.isBusinessUser || false, // Default to false if isBusinessUser doesn't exist
        isFavourite: item.isFavourite || false, // Default to false if isFavourite doesn't exist
        isSpam: item.isSpam || false, // Default to false if isSpam doesn't exist
        lastName: item.lastName || '', // Default to empty string if lastName doesn't exist
        phoneNumber: phoneNumber || '', // Check phoneNumber, default to empty string if not available
        profile: item.profile || '', // Default to empty string if profile doesn't exist
        recordID: item.recordID || '', // Check recordID
        upiId: item.upiId || '', // Check upiId
        userId: item.userId || '', // Check userId
        userQr: item.userQr || '', // Check userQr
        userStatus: item.userStatus || '', // Check userStatus
      };
      navigation.navigate('CompleteProfile', {
        data: ob,
        comingFrom: 'recentscreen',
        timeline: false,
      });
    }
    // console.log('data', data);
  };

  const hasEventTimePassed = (item: any) => {
    // Check if the event is already canceled
    if (item.eventData.status === 'canceled') {
      return true;
    }

    // Get the current time and event time
    const currentDateTime = moment();
    const eventDateTime = moment(item.eventData.time);

    // Check if the event time has passed
    const eventPassed = eventDateTime.isBefore(currentDateTime);

    // Return true if the event has passed, otherwise false
    return eventPassed;
  };

  const calculateCardOpacity = (item: any) => {
    // Get the current time and event time
    const currentDateTime = moment();
    const eventDateTime = moment(item.eventData.time);

    // Check if the event time has passed
    const eventPassed = eventDateTime.isBefore(currentDateTime);

    // console.log("timepassed", eventPassed, "Event Date Time:", eventDateTime.format());

    // Return the opacity based on whether the event has passed
    return eventPassed ? 0.4 : 1;
  };

  const CaneclReminder = (item: any) => {
    const name = item?.firstName + ' ' + item?.lastName;
    const triggerAtMillis = convertToTimestamp(item.eventData.time); // 1 minute from now
    AlarmModule.cancelReminder(
      name,
      JSON.stringify(item),
      triggerAtMillis,
      item.phoneNumber,
    );

    const body = {
      timelineId: item._id,
      token: userData.token,
    };

    console.log('body', JSON.stringify(body));

    socket.emit('cancelReminder', body, confirmCanceledReminder);
  };

  const confirmCanceledReminder = (response: any) => {
    console.log('res', JSON.stringify(response));

    if (response.status) {
      showMessage(response.message);
      dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
  };

  const setReminder = (data: any, item: any) => {
    console.log('timee==>', data);

    const name = item?.firstName + ' ' + item?.lastName;
    console.log('name=====>>>>> ', name);

    const triggerAtMillis = convertToTimestamp(data.eventData.time);
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      item.phoneNumber,
    );
    setRemindPop(false);
  };

  const sendReminder = (note: any, time: any, item: any) => {
    console.log('deedeedeed', JSON.stringify(item));

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    const nameParts = item.user_name ? item.user_name.split(' ') : []; // Split the name into parts based on space
    const firstName = nameParts[0] || ''; // First part is the first name
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

    item.eventData.callnote = note; // Set the latest note

    if (item.reciever) {
      const body = {
        type: 'reminder',
        recievers: [item.reciever],
        timelineId: item._id,
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.eventData.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };

      console.log('body editReminder', JSON.stringify(body));
      // socket.emit('ShareContacts', body, confirmSharedR);
      socket.emit('editReminder', body, (response: any) =>
        confirmSharedR(response, item, body, time),
      );
    } else {
      const body = {
        type: 'reminder',
        recievers: [],
        timelineId: item._id,
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.eventData.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      socket.emit('editReminder', body, (response: any) =>
        confirmSharedR(response, item, body, time),
      );
    }
  };
  const confirmSharedR = (
    response: any,
    item: any,
    body: any,
    newTime: any,
  ) => {
    console.log('res', JSON.stringify(response));
    console.log('itemmmm', JSON.stringify(item));
    console.log('body', JSON.stringify(body));
    setRemindPop(false);

    const name = item?.user_name || item?.eventData?.firstName + ' ' + item?.eventData?.lastName || '';
    const oldTriggerAtMillis = convertToTimestamp(item.eventData.time);
    const newTriggerAtMillis = convertToTimestamp(newTime);

    console.log('old time', item.eventData.time);
    console.log('new time', newTime);
    console.log('name', name);

    if (response.status) {
      showMessage(response.message);

      // Update the alarm with new time
      AlarmModule.updateReminder(
        name,
        JSON.stringify(item),
        oldTriggerAtMillis,
        newTriggerAtMillis,
        item.eventData.phoneNumber,
      );

      // Refresh the timeline
      dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
  };

  const handleLongPress = (item: any) => {
    setDelete(true);
    setItem(item);
    // Alert.alert(
    //   'Confirmation', // Title
    //   'Are you sure you want to delete this?', // Message
    //   [
    //     {
    //       text: 'OK',
    //       onPress: () => DeleteItem(item),
    //     },
    //     {
    //       text: 'Cancel',
    //       onPress: () => console.log('Cancel Pressed'),
    //       style: 'cancel',
    //     },
    //   ],
    //   {cancelable: true}, // This allows for the dialog to be dismissed by clicking outside
    // );
  };

  const getEventStatus = (item: any) => {
    if (item.eventData.status === 'canceled') {
      return {
        displayStatus: 'Canceled',
        opacity: 0.4,
      };
    }

    if (hasEventTimePassed(item)) {
      return {
        displayStatus: 'Passed',
        opacity: calculateCardOpacity(item),
      };
    }

    return {
      displayStatus: 'Active',
      opacity: 1,
    };
  };

  const DeleteItem = (item: any) => {
    setItem('');
    setDelete(false);
    const body = {
      timelineId: item._id,
      token: userData.token,
    };

    console.log('body', JSON.stringify(body));

    // Cancel the alarm before deleting from server
    const name = item?.user_name || '';
    const triggerAtMillis = convertToTimestamp(item.eventData.time);
    AlarmModule.cancelReminder(
      name,
      JSON.stringify(item),
      triggerAtMillis,
      item.eventData.phoneNumber,
    );

    socket.emit('cancelReminder', body, confirmCanceledReminder);
  };

  const getContactNameFromLocalDB = (item: any) => {
    // Step 1: Normalize the phone number
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;
    // console.log("phoneNumber",phoneNumber);

    // if(phoneNumber === undefined){
    //   console.log("itemm undefied",JSON.stringify(item));

    // }

    // console.log("phonenumeber",phoneNumber);

    let numbr = checkAllNumbersInDB(phoneNumber);

    let data = getContactInLocalDBWithNumber(numbr);
    //  if(phoneNumber === "+919416083919"){
    //  console.log('data', JSON.stringify(data));

    //  }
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
      //  return item.name === '' || !item.name ? phoneNumber : item.name;
      return phoneNumber;
    }
  };

  const onCall = (item: any) => {
    try {
    console.log('callingSim', callingSim);
    console.log('callingSim', JSON.stringify(item));
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    if (Platform.OS === 'android') {
      NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
    }
  }catch(err:any){
    // throw new Error('Phone number is required');
    setError(err instanceof Error ? err : new Error('Unknown error'));

  }
  };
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

  const renderReminderItem = ({ item }: any) => {
  const anim = getAnim(item._id);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [120, 0],
  });
    return(
    <MenuProvider>
      <View style={[styles.timelineCardView, {flex: 1, marginTop: '5%'}]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: '4%',
          }}>
          <CustomImage
            source={Icons.clockw}
            tintColor={colors.pureBlack}
            style={{
              height: 25,
              width: 25,
              opacity: getEventStatus(item).opacity,
            }}
          />
          <View style={{marginLeft: '5%', flex: 1}}>
            <Text
              style={[
                styles.reminderTime,
                {opacity: getEventStatus(item).opacity},
              ]}>
              {moment(item.eventData.time).format('hh:mm a')}
            </Text>
            <Text
              style={[
                styles.reminderDate,
                {opacity: getEventStatus(item).opacity},
              ]}>
              {moment(item.eventData.time).format('DD-MM-YYYY')}
            </Text>
          </View>
          <Text
            style={[
              styles.reminderStatus,
              {
                opacity: getEventStatus(item).opacity,
                color:
                  getEventStatus(item).displayStatus === 'Active'
                    ? 'green'
                    : colors.pureBlack,
              },
            ]}>
            {getEventStatus(item).displayStatus}
          </Text>
        </View>
        <View style={styles.followUpContainer}>

          <View>
            <Text style={styles.followUpText}>Follow-up for :</Text>
            <View style={styles.profileContainer}>
             <Image
            source={
              item.profile
                ? {uri: `${url.ImageURL}${item.profile}`}
                : Images.dummy1
            }
            style={styles.profileImage}
          />
            <Text style={styles.userName} onPress={() => viewDetails(item)}>
              {item.user_name}
            </Text>
          </View>
          </View>
        </View>
        <Text style={styles.reminderText}>{item.eventData.callnote}</Text>

<View style={styles.reminderWrapper}>
  <Animated.View
    style={[
      styles.reminderContainer,
      {
        transform: [{ translateX }],
        opacity: anim,
      },
    ]}
  >
    <Text style={styles.reminderText2}>
      Follow-up set on{' '}
      <Text style={styles.dateText}>
        {moment(item.createdAt).format('DD-MM-YYYY')}
      </Text>{' '}
      at{' '}
      <Text style={styles.dateText}>
        {moment(item.createdAt).format('hh:mm a')}
      </Text>
    </Text>
  </Animated.View>

  <TouchableOpacity onPress={() => toggleReminder(item._id)}>
    <InfoIcon
      width={matrics.screenAverage * 3.5 / 100}
      height={matrics.screenAverage * 3.5 / 100}
    />
  </TouchableOpacity>
</View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: (matrics.screenAverage * 4) / 100,
          }}>
          <Menu>
            <MenuTrigger>
              <CustomImage
                source={Icons.menuVertical}
                style={styles.menuIcon}
              />
            </MenuTrigger>
            <MenuOptions customStyles={optionsStyles}>
              <MenuOption
                disabled={hasEventTimePassed(item)}
                onSelect={() => {
                  setRemindPop(true), setItem(item);
                }}>
                <Text
                  style={[
                    styles.menu_text,
                    {color: hasEventTimePassed(item) ? 'lightgray' : 'black'},
                  ]}>
                  Edit
                </Text>
              </MenuOption>
              <MenuOption onSelect={() => handleLongPress(item)}>
                <Text style={styles.menu_text}>Delete</Text>
              </MenuOption>
              <MenuOption
                disabled={hasEventTimePassed(item)}
                onSelect={() => CaneclReminder(item)}>
                <Text
                  style={[
                    styles.menu_text,
                    {color: hasEventTimePassed(item) ? 'lightgray' : 'black'},
                  ]}>
                  Cancel
                </Text>
              </MenuOption>
            </MenuOptions>
          </Menu>
          <View style={{flexDirection: 'row'}}>
            <CallButton
              onCall={() => onCall(item)}
              simInfo={simInfoList}
              callingSim={callingSim}
              onChangeSim={onChangeSim}
            />

            <CustomButton
              style={[
                styles.callTabView,
                {marginLeft: (matrics.screenAverage * 2) / 100},
              ]}
              onPress={() => viewDetailsMessage(item)}>
              <MessageIcon width={matrics.screenAverage * 3.5 / 100} height={matrics.screenAverage * 3.5 / 100} color={Colors.hex_fff} />
              {/* <Text style={styles.callTabText}>Message</Text> */}
            </CustomButton>
          </View>
        </View>
      </View>
      {/* <LongPressDeleteAlert
            visible={isdelete}
            onClosed={()=>setDelete(false)}    
            onPress={() => DeleteItem()}
              />*/}
    </MenuProvider>
  );
  }; 

  const emptyList = () => {
    return (
      <View
        style={{
          height: (matrics.screenAverage * 50) / 100,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={styles.reminderText2}>No Follow ups found</Text>
      </View>
    );
  };

  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const handleSim1Press = () => {
    console.log('Sim 1 Selected');
    setIsPopupVisible(false); // Close popup
  };

  const handleSim2Press = () => {
    console.log('Sim 2 Selected');
    setIsPopupVisible(false); // Close popup
  };

  const openPopup = () => {
    setIsPopupVisible(true);
  };

  const closePopup = () => {
    setIsPopupVisible(false);
  };
  const [refreshing, setRefreshing] = useState(false); // State to track refresh status

  const onRefresh = () => {
    setRefreshing(true);

    // Simulate an API call or data update
    setTimeout(() => {
      // Refresh data here (e.g., fetch new data from API)
      dispatch(getGlobalTimeline({page: 1, type: 'reminder'}));
      setRefreshing(false); // End the refreshing animation
    }); // Simulated delay
  };

  if (error) {
    // Throw to be caught by ErrorBoundary
    throw error;
  }

  return (

    <>
      <FlatList
        data={filteredData}
        style={{marginBottom: '10%'}}
        keyExtractor={(item: any) => item._id.toString()}
        renderItem={renderReminderItem}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{paddingBottom: 40}}
        ListEmptyComponent={emptyList}
      />

      <DeleteReminder
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => DeleteItem(iitem)}
      />
      {remindPop && (
        <ReminderEditModal
          isOpen={remindPop}
          data={iitem}
          onClosed={() => setRemindPop(false)}
          onPress={(note: any, time: any) => sendReminder(note, time, iitem)}
        />
      )}

      <SimPopUp
        visible={isPopupVisible}
        onClosed={closePopup}
        onSim1Press={handleSim1Press}
        onSim2Press={handleSim2Press}
      />
    </>
  );
};

const styles = StyleSheet.create({
  reminderWrapper: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  marginTop: 10,
  marginRight: '5%',
  overflow: 'hidden',
},

reminderContainer: {
  marginRight: 6,
},

reminderText2: {
  fontSize: fontSize.font12,
  color: Colors.hex_a0a0a0,
  fontFamily: fontType.NunitoRegular,
},

dateText: {
  fontSize: fontSize.font14,
  fontWeight: 'bold',
  color: colors.dimBlack,
  fontFamily: fontType.Manrope,
},

  cardTime: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenWidth * 10) / 100,
    marginTop: (matrics.screenWidth * 6) / 100,
    marginBottom: (matrics.screenWidth * 3) / 100,
  },
  timelineCardView: {
    backgroundColor: '#F5f5f5',
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 4) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    borderColor: Colors.hex_e0e0e0,
    borderWidth: 1,
    shadowColor: colors.gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation:7,
  },
  reminderTime: {
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.Manrope,
    fontWeight: '700',
  },
  tabIcon: {
    width: (matrics.screenAverage * 3) / 100,
    height: (matrics.screenAverage * 3) / 100,
    marginBottom: (matrics.screenAverage * 0.5) / 100,
  },
  reminderDate: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope,
    fontWeight: '500',
  },
  reminderStatus: {
    color: colors.pureBlack,

    alignContent: 'flex-end',
    fontSize: fontSize.font10,
    borderWidth: 0.3,
    borderColor: colors.baseBlack,
    marginRight: '2%',
    paddingLeft: '5%',
    paddingRight: '5%',
    paddingTop: '1%',
    paddingBottom: '1%',
    borderRadius: 20,
    fontFamily: fontType.NunitoBold,
  },
  reminderNote: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    marginLeft: (matrics.screenAverage * 2) / 100,
    textAlign: 'justify',
  },
  followUpContainer: {
    flexDirection: 'row',

    justifyContent: 'flex-end',
    marginBottom: 10,
    padding: '5%',
    paddingBottom: '1%',
  },
profileContainer: {
  backgroundColor: Colors.hex_e0e0e0,
  borderRadius: 20,
  bordershadowColor: colors.gray,
  shadowOffset: {width: 0, height: 2},
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation:1,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 10,
  paddingVertical: 6,
  alignSelf: 'flex-start',

},

profileImage: {
  width: 18,
  height: 18,
  borderRadius: 9,
  marginRight: 6,
},

userName: {
  fontSize: fontSize.font14,
  fontFamily: fontType.Manrope,
  fontWeight: '600',
  color: '##3D3D3D',
  textDecorationLine: 'underline',
},
  followUpText: {
    fontSize: fontSize.font13,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_a0a0a0, // Light grey color for "Follow-up for" text
    marginRight: 5,
    textAlign: 'right',
  },

  menuIcon: {
    height: 20,
    width: 20,
    marginLeft: 15,
  },
  menu_text: {
    padding: 5,
    color: colors.pureBlack,
  },
  reminderText: {
    color: colors.pureBlack,
    alignContent: 'flex-end',
    fontSize: fontSize.font16,
    borderWidth: 0.2,
    marginHorizontal: '4%',
    borderColor: colors.gray,
    paddingLeft: '4%',
    paddingRight: '4%',
    paddingTop: '4%',
    paddingBottom: '4%',
    borderRadius: 10,
    fontFamily: fontType.NunitoRegular,
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 20) / 100,
    paddingVertical: (matrics.screenAverage * 2.5) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timeText: {
    fontSize: fontSize.font12,
    fontWeight: 'bold',
    color: colors.dimBlack,
    fontFamily: fontType.NunitoRegular,
  },
});

const optionsStyles = {
  optionsContainer: {
    borderRadius: 10,
    padding: 3,
  },
  optionWrapper: {},
  optionTouchable: {
    underlayColor: 'gold',
    activeOpacity: 70,
  },
  optionText: {
    color: 'brown',
  },
  menu_text: {
    padding: 5,
    color: colors.pureBlack,
  },
};

export default ReminderComponent;
