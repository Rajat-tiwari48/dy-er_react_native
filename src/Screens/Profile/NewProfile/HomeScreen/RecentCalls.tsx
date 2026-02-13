// import React, {useState} from 'react';
// import {View, Text, FlatList, ScrollView, StyleSheet} from 'react-native';
// import {Button} from '../../../../Component';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';

// import {callLogs} from '../data/callLogs';
// import CallRowAnimated from '../components/CallActionSheet';
// import ExpandedContactCard from '../components/ExpandedContactCard';

// type CallKey = keyof typeof callLogs;

// const filters: {label: string; key: CallKey}[] = [
//   {label: 'Connected', key: 'connected'},
//   {label: 'Not Connected', key: 'nonconnected'},
//   {label: 'Frequent', key: 'frequent'},
//   {label: 'Favourites', key: 'favourites'},
// ];

// const RecentCalls = () => {
//   const [selectedFilter, setSelectedFilter] = useState<CallKey>('connected');
//   const [openIndex, setOpenIndex] = useState<number | null>(null); // slide actions
//   const [expandedIndex, setExpandedIndex] = useState<number | null>(null); // details expand

//   const filteredCalls = callLogs[selectedFilter];

//   const groupedCalls = filteredCalls.reduce((acc: any, contact) => {
//     const label = contact.dateCategory || 'Others';
//     if (!acc[label]) acc[label] = [];
//     acc[label].push(contact);
//     return acc;
//   }, {});

//   let flatIndex = 0;

//   const renderItem = ({item}: any) => {
//     const currentIndex = flatIndex++;
//     const isUser = item.number.endsWith('34'); // TEMP fake check

//     const handleToggleSlide = () => {
//       // slide actions open/close
//       setExpandedIndex(null); // expand band when sliding
//       setOpenIndex(openIndex === currentIndex ? null : currentIndex);
//     };

//     const handleRowPress = () => {
//       // detail expand open/close
//       setOpenIndex(null); // slide band when expand
//       setExpandedIndex(expandedIndex === currentIndex ? null : currentIndex);
//     };

//     return (
//       <View style={{marginBottom: 8}}>
//         <CallRowAnimated
//           item={{name: item.name, profilePic: item.profilePic, time: item.time}}
//           isOpen={openIndex === currentIndex}
//           onToggle={handleToggleSlide}
//           onRowPress={handleRowPress}
//         />

//         {expandedIndex === currentIndex && (
//           <ExpandedContactCard
//             item={{name: item.name, number: item.number, isUser}}
//           />
//         )}
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.sectionTitle}>Recent Calls</Text>

//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.filterContainer}>
//         {filters.map(({label, key}) => (
//           <Button
//             key={key}
//             title={label}
//             onPress={() => {
//               setSelectedFilter(key);
//               setExpandedIndex(null);
//               setOpenIndex(null);
//             }}
//             buttonExtStyle={[
//               styles.filterButton,
//               selectedFilter === key && styles.activeFilterButton,
//             ]}
//             titleExtStyle={[
//               styles.filterText,
//               selectedFilter === key && styles.activeFilterText,
//             ]}
//           />
//         ))}
//       </ScrollView>

//       {Object.keys(groupedCalls).map(group => (
//         <View key={group}>
//           <Text style={styles.sectionDay}>{group}</Text>

//           <FlatList
//             scrollEnabled={false}
//             data={groupedCalls[group]}
//             keyExtractor={item => item.id}
//             renderItem={renderItem}
//           />
//         </View>
//       ))}
//     </View>
//   );
// };

// export default RecentCalls;

// const styles = StyleSheet.create({
//   container: {marginBottom: hp('2%')},
//   sectionTitle: {
//     fontFamily: fontType.Manrope,
//     fontWeight: '600',
//     fontSize: wp('4.2%'),
//     marginBottom: hp('1%'),
//     color: Colors.hex_292929,
//   },
//   filterContainer: {marginBottom: hp('1.5%')},
//   filterButton: {
//     backgroundColor: Colors.f5,
//     borderRadius: wp('6%'),
//     paddingVertical: hp('0.9%'),
//     width: wp('27%'),
//     alignItems: 'center',
//     marginRight: wp('2%'),
//   },
//   activeFilterButton: {backgroundColor: Colors.hex_000},
//   filterText: {fontSize: wp('3.3%'), color: Colors.hex_4E4E4E},
//   activeFilterText: {color: Colors.hex_fff},
//   sectionDay: {
//     fontFamily: fontType.Manrope,
//     fontWeight: '500',
//     fontSize: wp('3.2%'),
//     color: Colors.hex_4A4A4A,
//     marginBottom: hp('0.5%'),
//   },
// });
// import React, {useCallback, useEffect, useRef, useState} from 'react';
// import {
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
//   Platform,
//   NativeModules,
//   TouchableHighlight,
//   Alert,
//   NativeEventEmitter,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   RefreshControl,
//   Linking,
// } from 'react-native';
// import {Icons, colors, fontSize, fontType, matrics} from '../../../../Theme';
// import CustomImage from '../../../../Component/CustomImage';
// import {FlashList} from '@shopify/flash-list';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   getCallLogs,
//   getMiniStatus,
//   updateCallLogs,
// } from '../../../../Redux/Actions/DeviceDataAction';
// import CallListExpandView from '../../../TabScreens/RecentTab/CallListExpandView';
// import {Button, CallsTab} from '../../../../Component';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDB,
//   getContactInLocalDBWithNumber,
//   getlocalDataDetails,
// } from '../../../../LocalDB/ContactDB';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import moment from 'moment';

// import {PanResponderGestureState} from 'react-native';
// // import TopView from '../../ContactTab/TopView';
// // import TopHeader from '../ContactTab/TopHeader';
// // import TopProfileHeader from '../ContactTab/TopProfileHeader';
// // import FavoriteView from '../ContactTab/FavoriteView';
// import {getSIMInfo, normalizePhoneNumber} from '../../../../Utils';
// import {Gifs} from '../../../../Theme/Constants';
// import FastImage from 'react-native-fast-image';
// // import AnimatedSearchBox from '../../../Component/AnimatedSearchBox';
// import axios from 'axios';
// import {BASE_URL} from '../../../../Utils/ApiConfig';
// import {useCameraPermission} from 'react-native-vision-camera';
// import {SwipeListView, SwipeRow} from 'react-native-swipe-list-view';

// interface RenderItemProps {
//   item: any;
//   index: number;
// }

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// const CallLogList = React.memo((props: any) => {
//   const {} = props;
//   const dispatch = useDispatch();
//   const allCalls = useSelector((state: any) => state.deviceData.allCalls);
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const {hasPermission, requestPermission} = useCameraPermission();
//   // const swipeListViewRef = useRef<SwipeListViewRef>(null);
//   const rowRefs = useRef<{[key: string]: any}>({});

//   const [isSwiping, setSwiping] = useState(false);
//   const [count, setCount] = useState(1);
//   const [openRowKey, setOpenRowKey] = useState<string | null>(null); // Track the currently open row

//   const [reminder, setReminder] = useState(null);
//   const [error, setError] = useState('');

//   // const [refreshing, setRefreshing] = useState(false); // State to track refresh status

//   // const onRefresh = () => {
//   //     setRefreshing(true);

//   //     // Simulate an API call or data update
//   //     setTimeout(() => {
//   //       // Refresh data here (e.g., fetch new data from API)
//   //       // dispatch(getGlobalTimeline({page: 1,type:"reminder"}))
//   //       setRefreshing(false); // End the refreshing animation
//   //     }, ); // Simulated delay
//   //   };

//   // console.log('allCalls', JSON.stringify(allCalls));
//   const {CallLogModule} = NativeModules;
//   const userData = useSelector((state: any) => state.user.userData);

//   useFocusEffect(
//     useCallback(() => {
//       dispatch(getCallLogs({limit: 250}));

//       fetchNearestReminder();
//       fetchSIMInfo();
//     }, []),
//   );

//   const fetchNearestReminder = async () => {
//     try {
//       const response = await axios.get(BASE_URL + 'getNearestReminder', {
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//           'bearer-token': userData?.token,
//         },
//       });
//       // console.log("getNearestReminder",JSON.stringify(response));

//       if (
//         response.data.status === 'success' &&
//         Object.keys(response.data.data).length > 0
//       ) {
//         setReminder(response.data.data);
//       } else {
//         setReminder(null); // No reminder data available
//       }
//     } catch (err) {
//       setError('Failed to fetch reminder. Please check your network.');
//     } finally {
//       // setLoading(false);
//     }
//   };

//   const fetchSIMInfo = async () => {
//     try {
//       const result: any = await getSIMInfo();
//       console.log('result', JSON.stringify(result));

//       setSimInfoList(result); // Save in state
//     } catch (error) {
//       console.error('Failed to fetch SIM Info:', error);
//     }
//   };

//   useEffect(() => {
//     const eventEmitter = new NativeEventEmitter(CallLogModule);
//     const subscription = eventEmitter.addListener('onNewCallLog', () => {
//       console.log('A new call log was added');

//       dispatch(getCallLogs({limit: 250}));
//     });

//     return () => subscription.remove();
//   }, []);

//   const onSwipeLeft = (item: any) => {
//     console.log('left');
//     if (simInfoList.length > 0) {
//       if (Platform.OS === 'android') {
//         console.log('num', item.phoneNumber);

//         NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//       }
//     }
//   };

//   const {DemoClass} = NativeModules;

//   // useEffect(() => {
//   //   const eventEmitter = new NativeEventEmitter(DemoClass);

//   //   const subscription = eventEmitter.addListener('CALL_STATUS', status => {
//   //     console.log('Call Status: ', status);

//   //     if (status === 'IDLE') {
//   //       // Alert.alert("Call Ended", "You can now make another call.");
//   //     }
//   //   });

//   //   return () => subscription.remove();
//   // }, []);

//   // Handler for swipe right gesture
//   const onCall = (item: any,sim:number) => {
//     console.log('right');

//     if (Platform.OS === 'android') {
//       console.log('num', item.phoneNumber);
//       if (sim == 2) {
//         NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
//       } else {
//         NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//       }
//     }
//   };

//   // console.log("all calls"+JSON.stringify(allCalls));
//   const missedCalls = useSelector((state: any) => state.deviceData.missedCalls);
//   const receivedCalls = useSelector(
//     (state: any) => state.deviceData.receivedCalls,
//   );
//   const outgoingCalls = useSelector(
//     (state: any) => state.deviceData.outgoingCalls,
//   );
//   const disconnectedCalls = useSelector(
//     (state: any) => state.deviceData.disconnectedCalls,
//   );
//   const rejectedCalls = useSelector(
//     (state: any) => state.deviceData.rejectedCalls,
//   );
//   const navigation: any = useNavigation();

//   const [selectedTab, setSelectedTab] = useState('ALL');

//   const tabs = [
//     {id: 'ALL', title: 'All Calls'},
//     {id: 'UNCONNECTED', title: 'Not Connected'},
//     {id: 'MISSED', title: 'Missed'},
//     {id: 'INCOMING', title: 'Received'},
//     {id: 'OUTGOING', title: 'Outgoing'},
//     {id: 'UNKNOWN', title: 'Rejected'},
//   ];

//   function onPress(item: any, index: number, number: number) {
//     let payload = {
//       item: item,
//       index: index,
//       type: 'expand',
//       selectedTab: selectedTab,
//     };
//     console.log('item onpress', item);

//     dispatch(getMiniStatus(number));
//     dispatch(updateCallLogs(payload));
//   }

//   const CheckDetail = async (item: any) => {
//     console.log('itemmm', item);
//     let numbr = checkAllNumbersInDB(item.phoneNumber);

//     let data = getContactInLocalDBWithNumber(numbr);
//     // console.log('data', JSON.stringify(data));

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
//       let ob = {
//         alternateNumber: item.phoneNumber,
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
//         recordID: '13757',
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
//     }
//     // console.log('data', data);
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

//   const getNameforContact = (item: any) => {
//     let numbr = checkAllNumbersInDB(item.phoneNumber);
//     // console.log('numb', numbr);
//     // if (!numbr) {
//     let data = getContactInLocalDBWithNumber(numbr);

//     // console.log('data', JSON.stringify(data));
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
//       return item.phoneNumber;
//     }
//   };

//   const leftContent = (
//     <View style={styles.leftView}>
//       {simInfoList.length > 0}
//       <Text style={styles.leftText}>Calling from</Text>
//       <Text style={styles.simText}>
//         Sim {simInfoList.length > 0 ? simInfoList[0].carrierName : ''}
//       </Text>
//     </View>
//   );

//   const rightContent = (
//     <View style={[styles.leftView, {alignItems: 'flex-start'}]}>
//       <Text style={[styles.leftText, {textAlign: 'left', marginLeft: '5%'}]}>
//         Calling from
//       </Text>
//       <Text style={[styles.simText, {marginLeft: '7%'}]}>
//         Sim{' '}
//         {simInfoList.length > 1
//           ? simInfoList[1].carrierName
//           : simInfoList.length > 0
//           ? simInfoList[0].carrierName
//           : ''}
//       </Text>
//     </View>
//   );

//   const renderItem2 = ({item, index}: any) => {
//     return (
//       <SwipeRow
//         ref={ref => {
//           if (ref) {
//             rowRefs.current[item.timestamp] = ref; // Store the reference of the row
//           }
//         }}
//         rightOpenValue={75} // Set the swipe distance when swiped to the right
//       >
//         <View style={{backgroundColor: 'white', padding: 20}}>
//           <Text style={{color: Colors.hex_000}}>{'demo'}</Text>
//         </View>
//         <View
//           style={{backgroundColor: 'red', flex: 1, justifyContent: 'center'}}>
//           <Text>Hidden Action</Text>
//         </View>
//       </SwipeRow>
//     );
//   };

//   const openRow = (item:any,index: number) => {
//     console.log("simInfoList",JSON.stringify(simInfoList));
//     const rowKey = allCalls[index]?.timestamp || index; // Use timestamp or fallback to index
//     const rowRef = rowRefs.current[rowKey];
//       // alert('click')
//     // if(simInfoList.length > 1){
//     //     console.log("1");

//     // Check if the row is currently open
//     if (openRowKey === rowKey) {
//       console.log("1");
//       // Close the row
//       rowRef?.manuallySwipeRow(130); // Close row by setting swipe to 0
//       setOpenRowKey("130"); // Reset open row key
//     } else {
//       console.log("2");
//       // Open the row
//       rowRef?.manuallySwipeRow(-130); // Open the row (swipe it to the left)
//       setOpenRowKey(rowKey); // Set the row as open
//     }
//   // }else{
//   //   console.log("2");
//   //   if (Platform.OS === 'android') {
//   //     console.log('num', item.phoneNumber);
//   //     rowRef?.manuallySwipeRow(0); // Close row by setting swipe to 0
//   //     NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//   //   }
//   // }
//   };

//   const renderItem = ({item, index}: any) => {
//     const arr =
//       selectedTab == 'ALL'
//         ? allCalls
//         : selectedTab == 'MISSED'
//         ? missedCalls
//         : selectedTab == 'INCOMING'
//         ? receivedCalls
//         : selectedTab == 'OUTGOING'
//         ? outgoingCalls
//         : selectedTab == 'UNKNOWN'
//         ? rejectedCalls
//         : disconnectedCalls;
//     const isUpperIndex = arr[index - 1]?.isHeader ? true : false;
//     const isLowerIndex =
//       arr[index + 1]?.isHeader || index === arr.length - 1 ? true : false;

//     if (item.isHeader) {
//       return <Text style={styles.headerTitle}>{item.title}</Text>;
//     } else {
//       let time = '';
//       let date = '';

//       if (item.dateTime.match(/\d{2}-\d{2}-\d{4}/)) {
//         // Case with date and time (e.g., "08-01-2024 04:57 PM")
//         const dateTimeFormat = 'MM-DD-YYYY hh:mm A';
//         const momentDateTime = moment(item.dateTime, dateTimeFormat, true);

//         if (momentDateTime.isValid()) {
//           date = momentDateTime.format('D MMMM YYYY');
//           time = momentDateTime.format('hh:mm A');
//         } else {
//           console.error('Unexpected dateTime format:', item.dateTime);
//         }
//       } else if (item.dateTime.includes('AM') || item.dateTime.includes('PM')) {
//         // Case with time and AM/PM only (e.g., "05:36 PM")
//         time = item.dateTime;
//       } else {
//         // Handle unexpected cases
//         console.error('Unexpected dateTime format:', item.dateTime);
//       }

//       return (
//         <SwipeRow
//           ref={ref => {
//             if (ref) {
//               rowRefs.current[item.timestamp] = ref; // Store the reference of the row
//             }
//           }}
//           // leftOpenValue={0} // Set the swipe distance when swiped to the left
//           // rightOpenValue={75} // Set the swipe distance when swiped to the right
//         >
//           <View style={styles2.rowBack}>
//             <Pressable
//               onPress={() => onCall(item,1)}
//               style={styles.qrCodeView}>
//               <Image source={Icons.call1} style={styles.qrCode} />
//             </Pressable>
//           { simInfoList.length>1 &&
//             <Pressable
//              onPress={() => onCall(item,2)}
//               style={[styles.qrCodeView, {marginRight: 0}]}>
//               <Image source={Icons.call2} style={styles.qrCode} />
//             </Pressable>
//             }
//           </View>
//           <View>
//             <Pressable
//               style={[
//                 styles.callLogsView,
//                 isUpperIndex ? styles.upperBoarder : {},
//                 isLowerIndex ? styles.lowerBoarder : {},
//                 {
//                   backgroundColor: isSwiping ? colors.greenColor : colors.white,
//                 },
//               ]}
//               onPress={() => onPress(item, index, item.phoneNumber)}>
//               <CustomImage
//                 source={
//                   item.type === 'MISSED'
//                     ? Icons.missedCall
//                     : item.type === 'OUTGOING'
//                     ? Icons.outgoingCall
//                     : item.type === 'INCOMING'
//                     ? Icons.receivedCall
//                     : Icons.block
//                 }
//                 style={styles.callsIcon}
//                 resizeMode="contain"
//               />
//               <View
//                 style={{
//                   flex: 1,
//                   marginLeft: (matrics.screenAverage * 3) / 100,
//                 }}>
//                 <Text style={styles.callerName}>
//                   {getNameforContact(item)}
//                   {/* {item.name === '' || !item.name
//                     ? item.phoneNumber
//                     : item.name} */}
//                   {}
//                 </Text>
//                 <View style={{flexDirection: 'row', marginTop: '2%'}}>
//                   <Text style={styles.count}>1</Text>
//                   <Text style={styles.time}>
//                     {time}
//                     {'   '}
//                   </Text>
//                   {date && <Text style={styles.time}>{date}</Text>}
//                 </View>
//               </View>

//               <Pressable
//                 onPress={() => openRow(item,index)}
//                 style={styles.qrCodeView2}>
//                 <Image source={Icons.call} style={[styles.qrCode2]} />
//               </Pressable>
//             </Pressable>

//             {item.isExpand && <CallListExpandView item={item} />}
//           </View>
//         </SwipeRow>
//       );
//     }
//   };

//   const onChangeTab = (text: string) => {
//     setSelectedTab(text);
//   };
//   const listEmptyComponent = () => {
//     return (
//       <View style={styles.listEmptyView}>
//         <Text>No contact to display</Text>
//       </View>
//     );
//   };

//   const getFormattedDateTime = (reminder: any) => {
//     if (!reminder?.eventData?.time) return {date: '-------', time: '-- / --'};

//     const dateObj = moment(reminder.eventData.time);

//     // 🔥 Check if it's Today or Tomorrow
//     if (dateObj.isSame(moment(), 'day')) {
//       return {date: 'Today', time: dateObj.format('hh:mm A')}; // Example: "Today, 03:57 PM"
//     } else if (dateObj.isSame(moment().add(1, 'day'), 'day')) {
//       return {date: 'Tomorrow', time: dateObj.format('hh:mm A')}; // Example: "Tomorrow, 03:57 PM"
//     }

//     return {
//       date: dateObj.format('DD-MM-YYYY'), // Format: 18-02-2025
//       time: dateObj.format('hh:mm A'), // Format: 03:57 PM
//     };
//   };

//   const {date, time} = getFormattedDateTime(reminder);

//   // const openScanner = async () => {
//   //   if (hasPermission) {
//   //     navigation.navigate('ScanScreen');
//   //   } else {
//   //     const res = await requestPermission();
//   //     if (res) {
//   //       navigation.navigate('ScanScreen');
//   //     } else {
//   //       Linking.openSettings();
//   //     }
//   //   }
//   // };

//   // const HeaderComponent = () => (
//   //   <View>
//   //     {/* <TopView /> */}
//   //     <View
//   //       style={{
//   //         flex: 1,
//   //         flexDirection: 'row',
//   //         marginHorizontal: '2%',
//   //         marginVertical: '2%',
//   //         marginTop: (matrics.screenWidth * 5) / 100,
//   //       }}>
//   //       <TouchableOpacity
//   //         style={[styles.scanContact_card]}
//   //         onPress={() => openScanner()}>
//   //         {/* Icon */}
//   //         <View style={{flexDirection: 'row', paddingRight: '10%'}}>
//   //           <View style={styles.row}>
//   //             <FastImage
//   //               style={styles.qrScan}
//   //               source={Gifs.qrScan}
//   //               resizeMode={FastImage.resizeMode.contain}
//   //             />
//   //             <View style={{flexDirection: 'column'}}>
//   //               <Text style={[styles.scanTitle, {color: colors.baseBlack}]}>
//   //                 Scan QR
//   //               </Text>
//   //               <Text style={[styles.scanTitleMid]}>To Save Contact</Text>
//   //             </View>
//   //           </View>
//   //         </View>

//   //         {/* <AnimatedSearchBox /> */}
//   //       </TouchableOpacity>

//   //       {/* Follow-Ups Section */}
//   //       <TouchableOpacity
//   //         style={[styles.scanContact_card]}
//   //         onPress={() => navigation.navigate('ShortProfile', {index: '0'})}>
//   //         {/* Icon */}
//   //         <View style={{flexDirection: 'row', paddingRight: '10%'}}>
//   //           <View style={styles.row}>
//   //             <FastImage
//   //               style={styles.qrShare}
//   //               source={Gifs.qrshare}
//   //               resizeMode={FastImage.resizeMode.contain}
//   //             />
//   //             <View style={{flexDirection: 'column'}}>
//   //               <Text style={[styles.scanTitle, {color: colors.baseBlack}]}>
//   //                 Share QR
//   //               </Text>
//   //               <Text style={[styles.scanTitleMid]}>To Share Contact</Text>
//   //             </View>
//   //           </View>
//   //         </View>

//   //         {/* <AnimatedSearchBox /> */}
//   //       </TouchableOpacity>
//   //     </View>

//   //     {/* <TopHeader /> */}

//   //     {/* <FavoriteView /> */}

//   //     {/* <View
//   //       style={{
//   //         flex: 1,
//   //         flexDirection: 'row',
//   //         marginHorizontal: '2%',
//   //       }}>
//   //       <TouchableOpacity
//   //         style={styles.card}
//   //         onPress={() => navigation.navigate('ServiceSelectionScreen')}>
//   //         {/* Icon */}
//   //         {/* <View style={{flexDirection: 'row', paddingRight: '10%'}}>
//   //           <FastImage
//   //             style={styles.icon}
//   //             source={Gifs.location}
//   //             resizeMode={FastImage.resizeMode.contain}
//   //           />
//   //           <View style={styles.row}>
//   //             <Text style={styles.cardTitle}>Nearby Services</Text>
//   //           </View>
//   //         </View> */}

//   //         {/* <AnimatedSearchBox /> */}
//   //       {/* </TouchableOpacity> */}

//   //       {/* Follow-Ups Section */}
//   //       // <TouchableOpacity
//   //       //   style={[styles.card, {alignItems: 'flex-start'}]}
//   //       //   onPress={() => {
//   //       //     navigation.navigate('Timeline', {isfollow: true}),
//   //       //       (global.isfollow = 'true');
//   //       //   }}>
//   //       //   {/* Watch Image */}
//   //       //   <View
//   //       //     style={{flexDirection: 'row', marginLeft: '2%', marginTop: '5%'}}>
//   //       //     <FastImage
//   //       //       style={[
//   //       //         styles.iconwatch,
//   //       //         {marginHorizontal: '6%', marginLeft: '12%'},
//   //       //       ]}
//   //       //       source={Gifs.clock_sim}
//   //       //       resizeMode={FastImage.resizeMode.contain}
//   //       //     />

//   //       //     {/* Card Content */}
//   //       //     <View style={[styles2.cardContent, {}]}>
//   //       //       {/* Follow-Ups Title */}
//   //       //       <Text style={styles.cardTitle}>Follow-Ups</Text>

//   //       //       {/* Row for Next at and Time */}
//   //       //     </View>
//   //       //   </View>
//   //       //   <View style={[styles2.row, {marginTop: '1%', marginLeft: '15%'}]}>
//   //       //     <Text style={styles2.followUpText}>Next at:</Text>
//   //       //     <View style={styles2.timeContainer}>
//   //       //       <Text style={styles2.time2}>{time}</Text>
//   //       //       <Text style={styles2.date}>{date}</Text>
//   //       //     </View>
//   //       //   </View>
//   //       // </TouchableOpacity>
//   //     // </View> */}
//   //     <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
//   //   </View>
//   // );
//   const [isLoading, setIsLoading] = useState(false);

//   const onEndReached = () => {
//     // Prevent dispatching while loading more data
//     if (!isLoading) {
//       setIsLoading(true); // Set loading state to true to prevent multiple requests

//       console.log('count before', count);

//       // Update the `count` state before dispatching the action
//       // Here, the count is incremented and then used in the dispatch
//       setCount(prevCount => {
//         const newCount = prevCount + 1;
//         console.log('count after', newCount); // Log the updated count
//         dispatch(getCallLogs({limit: newCount * 400})); // Fetch more call logs based on the updated count
//         return newCount;
//       });
//     }
//   };

//   // const renderHiddenItem = (data: any, rowMap: any) => (
//   //   <View style={styles2.rowBack}>
//   //     {!data.item.isHeader && (
//   //       <>
//   //         <Pressable
//   //           onPress={() => navigation.navigate('SettingScreen')}
//   //           style={styles.qrCodeView}>
//   //           <Image source={Icons.call1} style={styles.qrCode} />
//   //         </Pressable>

//   //         <Pressable
//   //           onPress={() => navigation.navigate('SettingScreen')}
//   //           style={[styles.qrCodeView, {marginRight: 0}]}>
//   //           <Image source={Icons.call2} style={styles.qrCode} />
//   //         </Pressable>
//   //       </>
//   //     )}
//   //   </View>
//   // );

//   return (
//     <>
//       {/* <TopProfileHeader /> */}
//       <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
//       <Text style={styles.time}>{allCalls.length}</Text>
//       <FlashList
//         showsVerticalScrollIndicator={false}
//         data={
//           selectedTab == 'ALL'
//             ? allCalls
//             : selectedTab == 'MISSED'
//             ? missedCalls
//             : selectedTab == 'INCOMING'
//             ? receivedCalls
//             : selectedTab === 'OUTGOING'
//             ? outgoingCalls
//             : selectedTab === 'UNKNOWN'
//             ? rejectedCalls
//             : disconnectedCalls
//         }
//         estimatedItemSize={200}
//         keyboardShouldPersistTaps="handled"
//         extraData={allCalls}
//         onEndReached={onEndReached} // Trigger the fetch when end of list is reached
//         onEndReachedThreshold={0.8} // Trigger when 80% of the list is scrolled
//         overScrollMode="never"
//         renderItem={renderItem}
//         ListEmptyComponent={listEmptyComponent}
//         ListFooterComponent={
//           // Button that will appear at the bottom after all scrolling is done
//           <Button
//             title={'See More'}
//             buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
//             titleExtStyle={[styles.saveTitle]}
//             onPress={() => navigation.navigate('CallHistoryList')}
//           />
//         }
//         keyExtractor={(item, index) => index.toString()}
//         // ListHeaderComponent={<HeaderComponent />}
//       />

//       {/* <SwipeListView
//             // ref={swipeListViewRef}
//             showsVerticalScrollIndicator={false}
//             data={
//               selectedTab == 'ALL'
//                 ? allCalls
//                 : selectedTab == 'MISSED'
//                 ? missedCalls
//                 : selectedTab == 'INCOMING'
//                 ? receivedCalls
//                 : selectedTab === 'OUTGOING'
//                 ? outgoingCalls
//                 : selectedTab === 'UNKNOWN'
//                 ? rejectedCalls
//                 : disconnectedCalls
//             }

//             keyboardShouldPersistTaps="handled"
//             extraData={allCalls}
//             onEndReached={onEndReached} // Trigger the fetch when end of list is reached
//             onEndReachedThreshold={0.8} // Trigger when 80% of the list is scrolled
//             overScrollMode="never"
//             renderItem={renderItem}
//             ListEmptyComponent={listEmptyComponent}
//             ListFooterComponent={
//               // Button that will appear at the bottom after all scrolling is done
//               <Button
//               title={'See More'}
//               buttonExtStyle={[styles.saveButton,{paddingHorizontal:'2%',
//               }]}
//               titleExtStyle={[styles.saveTitle,]}
//               onPress={() => navigation.navigate("CallHistoryList")}
//             />
//             }
//             keyExtractor={(item:any) => item.timestamp}
//             ListHeaderComponent={<HeaderComponent />}
//               // renderHiddenItem={renderHiddenItem}
//               useNativeDriver={false}
//               rightOpenValue={-130}
//               leftOpenValue={0}

//             /> */}
//       {/* <Button
//         title={'See More'}
//         buttonExtStyle={[styles.saveButton,{paddingHorizontal:'2%',
//         }]}
//         titleExtStyle={[styles.saveTitle,]}
//         // onPress={() => onShare()}
//       /> */}
//     </>
//   );
// });

// export default CallLogList;

// const styles = StyleSheet.create({
//   callLogsView: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: colors.color4,
//     marginHorizontal: (matrics.screenAverage * 1.5) / 100,
//     padding: '5%',
//   },
//   listEmptyView: {
//     flex: 1,
//     marginTop: '50%',
//     alignContent: 'center',
//     alignItems: 'center',
//   },
//   tabIcon2: {
//     width: (matrics.screenAverage * 2.5) / 100,
//     height: (matrics.screenAverage * 2.5) / 100,
//   },
//   qrCodeView: {
//     padding: '2%',
//     backgroundColor: colors.white,
//     borderRadius: 15,

//     marginRight: '5%',
//     height: (matrics.screenWidth * 12) / 100,
//     width: (matrics.screenWidth * 12) / 100,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   qrCodeView2: {
//     padding: '2%',
//     backgroundColor: colors.backColor,
//     borderRadius: 15,
//     marginRight: '3%',
//     height: (matrics.screenWidth * 12) / 100,
//     width: (matrics.screenWidth * 12) / 100,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   qrCode: {
//     height: (matrics.screenWidth * 8) / 100,
//     width: (matrics.screenWidth * 8) / 100,
//     // marginHorizontal: matrics.screenWidth * 4 / 100,
//   },
//   qrCode2: {
//     height: (matrics.screenWidth * 4) / 100,
//     width: (matrics.screenWidth * 4) / 100,
//     // marginHorizontal: matrics.screenWidth * 4 / 100,
//   },
//   saveButton: {
//     width: (matrics.screenAverage * 13) / 100,
//     minHeight: (matrics.screenAverage * 4) / 100,

//     alignSelf: 'center',
//   },

//   saveTitle: {
//     fontSize: fontSize.font14,
//     color: colors.white,
//     fontFamily: fontType.NunitoSemiBold,
//   },

//   rightText: {
//     backgroundColor: 'green',
//     flex: 1,
//     color: 'white',
//     textAlign: 'left',
//     textAlignVertical: 'center',
//     alignContent: 'center',
//     verticalAlign: 'middle',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font16,
//   },
//   leftView: {
//     backgroundColor: Colors.rgba_0_119_12_03, // Set background color with opacity
//     flex: 1,
//     justifyContent: 'center', // Centers content vertically
//     alignItems: 'flex-end', // Aligns content to the right
//     paddingRight: '10%', // Adds some right padding to keep the text away from the edge
//   },
//   leftText: {
//     color: 'black',
//     textAlign: 'right',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font16,
//     fontWeight: '500',
//     lineHeight: 24, // Space between lines
//   },
//   simText: {
//     color: 'black',
//     textAlign: 'center', // Centers Sim1 text horizontally
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: '800',
//     fontSize: fontSize.font16,
//     marginRight: '5%',
//   },
//   upperBoarder: {
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   lowerBoarder: {
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   callsIcon: {
//     width: (matrics.screenAverage * 3) / 100,
//     height: (matrics.screenAverage * 3) / 100,
//   },
//   callTabView: {
//     backgroundColor: colors.baseBlack,
//     borderRadius: (matrics.screenWidth * 10) / 100 / 2,
//     width: (matrics.screenWidth * 6) / 100,
//     height: (matrics.screenWidth * 6) / 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: (matrics.screenAverage * 2) / 100,
//   },
//   callerName: {
//     flex: 1,
//     color: colors.baseBlack,
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoSemiBold,
//   },
//   separator: {
//     height: (matrics.screenAverage * 6) / 100,
//     marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//     backgroundColor: colors.callsTabBg,
//   },
//   headerTitle: {
//     color: colors.lightBlack,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoRegular,
//     marginLeft: (matrics.screenAverage * 8) / 100,
//     marginTop: (matrics.screenAverage * 3) / 100,
//     marginBottom: (matrics.screenAverage * 2) / 100,
//   },
//   sectionHeader: {
//     height: (matrics.screenAverage * 5) / 100,
//     borderTopLeftRadius: 15,
//     borderTopRightRadius: 15,
//     marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//     backgroundColor: colors.callsTabBg,
//   },
//   sectionFooter: {
//     height: (matrics.screenAverage * 5) / 100,
//     borderBottomLeftRadius: 15,
//     borderBottomRightRadius: 15,
//     marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//     backgroundColor: colors.callsTabBg,
//   },
//   time: {
//     color: colors.lightBlack,
//     fontSize: fontSize.font10,
//     fontFamily: fontType.NunitoRegular,
//     textAlign: 'center',
//   },
//   simcount: {
//     color: colors.lightBlack,
//     fontSize: fontSize.font14,
//     position: 'absolute',
//     top: 4,
//     right: 10,
//     fontFamily: fontType.NunitoRegular,
//     textAlign: 'center',
//   },
//   count: {
//     color: colors.inputBg,
//     fontSize: fontSize.font6,
//     fontFamily: fontType.NunitoRegular,
//     backgroundColor: colors.pureBlack,
//     borderRadius: 10,
//     paddingHorizontal: (matrics.screenAverage * 1) / 100,
//     paddingVertical: (matrics.screenAverage * 0.4) / 100,
//     marginRight: (matrics.screenAverage * 1) / 100,
//     textAlign: 'center',
//   },
//   card: {
//     justifyContent: 'center',
//     flex: 1,
//     marginHorizontal: '3%',
//     backgroundColor: Colors.hex_1f1f1f,
//     borderRadius: 20,
//     paddingVertical: '2%',
//     paddingBottom: '3%',
//     alignItems: 'center',
//   },
//   scanContact_card: {
//     justifyContent: 'center',
//     flex: 1,
//     marginHorizontal: '3%',
//     backgroundColor: colors.white,
//     borderRadius: 17,
//     marginVertical: 5,
//     paddingVertical: '2%',
//     paddingBottom: '3%',
//     borderWidth: 0.5,
//     borderColor: colors.lightGray,
//     alignItems: 'center', // Aligns icon and text properly
//   },
//   row: {
//     flexDirection: 'row', // Ensures icon and text are in the same line
//     alignItems: 'center',
//   },
//   icon: {
//     width: 15,
//     height: 15,
//     marginRight: 5,
//   },
//   qrScan: {
//     width: 20,
//     height: 20,
//     marginHorizontal: '10%',
//   },
//   qrShare: {
//     width: 25,
//     height: 25,
//     marginLeft: '8%',
//     marginRight: '8%',
//   },
//   icon2: {
//     width: 14,
//     height: 14,
//   },
//   iconwatch: {
//     width: 13,
//     height: 13,
//   },
//   cardContent: {
//     flex: 1,
//     backgroundColor: 'red',
//   },
//   cardTitle: {
//     color: Colors.hex_fff,
//     fontSize: fontSize.font14,
//     fontFamily: fontType.Proxima_reg,
//     marginBottom: 8,
//   },
//   scanTitle: {
//     color: colors.pureBlack,
//     fontSize: fontSize.font16,
//     textAlign: 'left',
//     fontFamily: fontType.NunitoSemiBold,
//     marginTop: '4%',
//   },
//   scanTitleMid: {
//     color: colors.dimBlack,
//     fontSize: fontSize.font14,
//     textAlign: 'left',
//     fontFamily: fontType.NunitoRegular,
//     marginBottom: '4%',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     backgroundColor: Colors.hex_fff,
//     paddingHorizontal: '20%',
//     paddingLeft: '5%',
//     fontFamily: fontType.Proxima_reg,
//     borderRadius: 20,
//     height: (matrics.screenWidth * 4) / 100,
//     marginBottom: '2%',
//   },
//   searchIcon: {
//     width: 15,
//     height: 15,
//     alignSelf: 'center',
//     marginRight: 10,
//   },
//   input: {
//     flexDirection: 'row',
//     backgroundColor: Colors.hex_fff,
//     fontFamily: fontType.Proxima_reg,
//     fontSize: fontSize.font12,
//     textAlignVertical: 'center',
//     borderRadius: 20,
//     height: (matrics.screenWidth * 4) / 100,
//   },
//   followUpText: {
//     color: Colors.hex_ccc,
//     fontSize: fontSize.font14,
//   },
//   time2: {
//     color: Colors.hex_fff,
//     fontSize: fontSize.font12,
//     fontWeight: 'bold',
//     marginTop: 4,
//   },
//   date: {
//     color: Colors.hex_ccc,
//     fontSize: fontSize.font14,
//     marginTop: 4,
//   },
// });

// const styles2 = StyleSheet.create({
//   cardContent: {
//     flex: 1, // Allow content to take up remaining
//   },

//   row: {
//     flexDirection: 'row', // Align "Next at:" and time container horizontally
//     justifyContent: 'space-between', // Space between text and time container
//     marginLeft: '10%',
//   },
//   followUpText: {
//     color: Colors.hex_ccc,
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font12,
//   },
//   timeContainer: {
//     alignItems: 'flex-end',
//   },
//   time2: {
//     color: Colors.hex_fff,
//     marginLeft: '23%',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font12,
//     textAlignVertical: 'center',
//   },
//   date: {
//     color: Colors.hex_fff,
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font12,

//     marginTop: 4, // Space between "04:16 AM" and "Today"
//   },
//   rowBack: {
//     alignItems: 'center',
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginRight: '7%',
//   },

//   backRightBtn: {
//     alignItems: 'center',
//     bottom: 0,
//     justifyContent: 'center',
//     position: 'absolute',
//     top: 0,
//     width: '25%',
//   },
//   backRightBtnRight: {
//     right: 12,

//     borderBottomRightRadius: 3,
//     borderTopRightRadius: 2,
//     borderColor: colors.dimBlack,
//     marginTop: '3%',
//     marginBottom: '3%',
//   },
// });

// import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
// import {
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
//   Platform,
//   NativeModules,
//   NativeEventEmitter,
//   Image,
//   Linking,
//   Alert,
//   TouchableOpacity,
//   ScrollView,
//   LayoutAnimation,
//   UIManager,
// } from 'react-native';
// import {Icons, colors, fontSize, fontType, matrics} from '../../../../Theme';
// import CustomImage from '../../../../Component/CustomImage';
// import {FlashList} from '@shopify/flash-list';
// import {SwipeListView} from 'react-native-swipe-list-view';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   getCallLogs,
//   getMiniStatus,
//   updateCallLogs,
// } from '../../../../Redux/Actions/DeviceDataAction';
// import CallListExpandView from '../../../TabScreens/RecentTab/CallListExpandView';
// import {Button, CallsTab} from '../../../../Component';
// import {getSIMInfo, normalizePhoneNumber} from '../../../../Utils';
// import {
//   getContactInLocalDB,
//   getlocalDataDetails,
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../../../LocalDB/ContactDB';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import moment from 'moment';
// import axios from 'axios';
// import {BASE_URL} from '../../../../Utils/ApiConfig';
// import {url} from '../../../../Theme';

// import {useCameraPermission} from 'react-native-vision-camera';

// // Icons for New UI Actions
// import SmsIcon from '../../../../Assets/icn/message.svg';
// import CloseIcon from '../../../../Assets/icn/close.svg';

// // Enable LayoutAnimation for Android
// if (
//   Platform.OS === 'android' &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// const CallLogList = React.memo((props: any) => {
//   const {} = props;
//   const dispatch = useDispatch();

//   // --- REDUX DATA ---
//   const allCalls = useSelector((state: any) => state.deviceData.allCalls);
//   const missedCalls = useSelector((state: any) => state.deviceData.missedCalls);
//   const receivedCalls = useSelector(
//     (state: any) => state.deviceData.receivedCalls,
//   );
//   const outgoingCalls = useSelector(
//     (state: any) => state.deviceData.outgoingCalls,
//   );
//   const disconnectedCalls = useSelector(
//     (state: any) => state.deviceData.disconnectedCalls,
//   );
//   const rejectedCalls = useSelector(
//     (state: any) => state.deviceData.rejectedCalls,
//   );

//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const {CallLogModule, DemoClass} = NativeModules;
//   const userData = useSelector((state: any) => state.user.userData);
//   const navigation: any = useNavigation();
//   const {hasPermission, requestPermission} = useCameraPermission();

//   // --- STATE ---
//   const [count, setCount] = useState(1);
//   const [reminder, setReminder] = useState(null);
//   const [error, setError] = useState('');
//   const [selectedTab, setSelectedTab] = useState('ALL');
//   const [isLoading, setIsLoading] = useState(false);

//   // NEW: Track which row is open to hide/show icons
//   const [openRowKey, setOpenRowKey] = useState<string | null>(null);

//   // --- DYNAMIC WIDTH CALCULATION ---
//   // 1. Calculate buttons: Dual Sim = 4 buttons, Single Sim = 3 buttons
//   const hiddenButtonCount = simInfoList.length > 1 ? 4 : 3;
//   // 2. Button size (40px) + Margin (3px left + 3px right) = 46px
//   const ACTION_BTN_SIZE = 46;
//   // 3. Exact width needed
//   const SOFT_SWIPE_WIDTH = hiddenButtonCount * ACTION_BTN_SIZE;

//   // --- INITIALIZATION ---
//   useFocusEffect(
//     useCallback(() => {
//       dispatch(getCallLogs({limit: 250}));
//       fetchNearestReminder();
//       fetchSIMInfo();
//     }, []),
//   );

//   const fetchNearestReminder = async () => {
//     try {
//       const response = await axios.get(BASE_URL + 'getNearestReminder', {
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//           'bearer-token': userData?.token,
//         },
//       });
//       if (
//         response.data.status === 'success' &&
//         Object.keys(response.data.data).length > 0
//       ) {
//         setReminder(response.data.data);
//       } else {
//         setReminder(null);
//       }
//     } catch (err) {
//       setError('Failed to fetch reminder. Please check your network.');
//     }
//   };

//   const fetchSIMInfo = async () => {
//     try {
//       const result: any = await getSIMInfo();
//       setSimInfoList(result);
//     } catch (error) {
//       console.error('Failed to fetch SIM Info:', error);
//     }
//   };

//   useEffect(() => {
//     const eventEmitter = new NativeEventEmitter(CallLogModule);
//     const subscription = eventEmitter.addListener('onNewCallLog', () => {
//       console.log('A new call log was added');
//       dispatch(getCallLogs({limit: 250}));
//     });
//     return () => subscription.remove();
//   }, []);

//   // --- NATIVE CALL ACTIONS ---
//   const onCall = (item: any, sim: number) => {
//     if (Platform.OS === 'android') {
//       if (sim == 2) {
//         NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
//       } else {
//         NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//       }
//     }
//   };

//   const contactCache = useRef(new Map());

//   const getContactFromDB = (phoneNumber: string) => {
//     if (contactCache.current.has(phoneNumber)) {
//       return contactCache.current.get(phoneNumber);
//     }
//     const normalized = normalizePhoneNumber(phoneNumber);
//     const data = getContactInLocalDBWithNumber(normalized);
//     contactCache.current.set(phoneNumber, data);
//     return data;
//   };

//   const getAvatarSource = (item: any) => {
//     const contact = getContactFromDB(item.phoneNumber);
//     if (contact?.profile) {
//       return {uri: url.ImageURL + contact.profile};
//     }
//     return Icons.profile;
//   };

//   const onMessage = (item: any) => {
//     const url = `whatsapp://send?phone=${item.phoneNumber}`;
//     Linking.openURL(url).catch(() => {
//       Linking.openURL(`sms:${item.phoneNumber}`);
//     });
//   };

//   const getContactName = (item: any) => {
//     const matchedNumber = checkAllNumbersInDB(item.phoneNumber);
//     if (!matchedNumber) return item.phoneNumber;
//     const contact = getContactInLocalDBWithNumber(matchedNumber);
//     if (!contact) return item.phoneNumber;
//     if (contact.firstName) {
//       return contact.lastName
//         ? `${contact.firstName} ${contact.lastName}`
//         : contact.firstName;
//     }
//     return item.phoneNumber;
//   };

//   // --- HELPER FUNCTIONS ---
//   const CheckDetail = async (item: any) => {
//     let numbr = checkAllNumbersInDB(item.phoneNumber);
//     let data = getContactInLocalDBWithNumber(numbr);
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
//       navigation.navigate('CompleteProfile', {
//         data: {},
//         comingFrom: 'recentscreen',
//         timeline: false,
//       });
//     }
//   };

//   const checkAllNumbersInDB = (data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);
//     if (checkContactInLocalDBNum(normalizedNumber)) return normalizedNumber;
//     if (checkContactInLocalDBNum(`+91${normalizedNumber}`))
//       return `+91${normalizedNumber}`;
//     if (checkContactInLocalDBNum(`0${normalizedNumber}`))
//       return `0${normalizedNumber}`;
//     return false;
//   };

//   const getNameforContact = (item: any) => {
//     let numbr = checkAllNumbersInDB(item.phoneNumber);
//     let data = getContactInLocalDBWithNumber(numbr);
//     if (data != undefined) {
//       if (data.firstName && data.firstName.length > 0) {
//         return data.lastName
//           ? data.firstName + ' ' + data.lastName
//           : data.firstName;
//       }
//       return data.phoneNumber;
//     }
//     return item.phoneNumber;
//   };

//   const listData = useMemo(() => {
//     let data: any[] = [];
//     if (selectedTab === 'ALL') data = allCalls;
//     else if (selectedTab === 'UNCONNECTED') data = disconnectedCalls;
//     else if (selectedTab === 'MISSED') data = missedCalls;
//     else if (selectedTab === 'INCOMING') data = receivedCalls;
//     else data = allCalls;

//     return data.map((item: any, index: number) => ({
//       ...item,
//       keyRaw: `${item.phoneNumber}-${item.timestamp}-${index}`,
//     }));
//   }, [
//     selectedTab,
//     allCalls,
//     missedCalls,
//     receivedCalls,
//     disconnectedCalls,
//   ]);

//   const renderRow = useCallback(
//     (data, rowMap) => renderItem(data, rowMap),
//     [openRowKey, selectedTab, SOFT_SWIPE_WIDTH],
//   );

//   const CallWithSimBadge = ({simNumber}: {simNumber: string}) => (
//     <View
//       style={{
//         width: '100%',
//         height: '100%',
//         alignItems: 'center',
//         justifyContent: 'center',
//       }}>
//       <Image
//         source={Icons.call}
//         style={[styles.actionIcon, {tintColor: colors.baseBlack}]}
//         resizeMode="contain"
//       />
//       {simNumber ? (
//         <Text style={styles.simBadgeText}>{simNumber}</Text>
//       ) : null}
//     </View>
//   );

//   const tabs = [
//     {id: 'ALL', title: 'Connected'},
//     {id: 'UNCONNECTED', title: 'Not Connected'},
//     {id: 'MISSED', title: 'Frequent'},
//     {id: 'INCOMING', title: 'Favourites'},
//   ];

//   const onChangeTab = (text: string) => {
//     setSelectedTab(text);
//   };

//   function onPress(item: any, index: number, number: number) {
//     let payload = {
//       item: item,
//       index: index,
//       type: 'expand',
//       selectedTab: selectedTab,
//     };
//     dispatch(getMiniStatus(number));
//     dispatch(updateCallLogs(payload));
//   }

//   const onEndReached = () => {
//     if (!isLoading) {
//       setIsLoading(true);
//       setCount(prevCount => {
//         const newCount = prevCount + 1;
//         dispatch(getCallLogs({limit: newCount * 400}));
//         return newCount;
//       });
//     }
//   };

//   const listEmptyComponent = () => (
//     <View style={styles.listEmptyView}>
//       <Text>No contact to display</Text>
//     </View>
//   );

//   // --- RENDER ITEMS ---

//   // 1. Hidden Layer
//   const renderHiddenItem = (data: any, rowMap: any) => {
//     const {item} = data;
//     const rowKey = item.keyRaw;

//     const closeRow = () => {
//       if (rowMap[rowKey]) {
//         // Animate Closing
//         LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//         rowMap[rowKey].closeRow();
//         setOpenRowKey(null);
//       }
//     };

//     if (item.isHeader) return <View />;

//     return (
//       <View style={styles.hiddenContainer}>
//         {/* Dynamic Width for Buttons */}
//         <View
//           style={[
//             dynamicStyles.hiddenButtonContainer,
//             {width: SOFT_SWIPE_WIDTH},
//           ]}>
//           <Pressable
//             onPress={() => {
//               onCall(item, 1);
//               closeRow();
//             }}
//             style={styles.actionBtn}>
//             <CallWithSimBadge simNumber={simInfoList.length > 1 ? '1' : ''} />
//           </Pressable>

//           {simInfoList.length > 1 && (
//             <Pressable
//               onPress={() => {
//                 onCall(item, 2);
//                 closeRow();
//               }}
//               style={styles.actionBtn}>
//               <CallWithSimBadge simNumber="2" />
//             </Pressable>
//           )}

//           <Pressable
//             onPress={() => {
//               onMessage(item);
//               closeRow();
//             }}
//             style={styles.actionBtn}>
//             <SmsIcon width={22} height={22} color={colors.baseBlack} />
//           </Pressable>

//           <Pressable
//             onPress={closeRow}
//             style={[styles.actionBtn, styles.closeBtn]}>
//             <CloseIcon width={18} height={18} color={colors.baseBlack} />
//           </Pressable>
//         </View>
//       </View>
//     );
//   };

//   // 2. Visible Layer
//   const renderItem = (data: any, rowMap: any) => {
//     const {item, index} = data;
//     const rowKey = item.keyRaw;
//     const isOpen = openRowKey === rowKey;

//     if (item.isHeader) {
//       return (
//         <View style={styles.headerContainer}>
//           <Text style={styles.headerText}>{item.title}</Text>
//         </View>
//       );
//     }

//     let time = '';
//     if (item.dateTime) {
//       if (item.dateTime.includes('AM') || item.dateTime.includes('PM'))
//         time = item.dateTime;
//       else time = item.dateTime;
//     }

//     return (
//       <View style={{backgroundColor: colors.white}}>
//         <Pressable
//           activeOpacity={1}
//           style={[
//             styles.frontContainer,
//             // LOGIC: Shrink the front container padding to accommodate buttons.
//             // LayoutAnimation makes this smooth.
//             // Flexbox handles determining if "space is sufficient".
//             isOpen && {paddingRight: SOFT_SWIPE_WIDTH},
//           ]}
//           onPress={() => onPress(item, index, item.phoneNumber)}>
          
//           <View
//             style={[
//               styles.avatarWrapper,
//               isOpen && styles.avatarWrapperCompact,
//             ]}>
//             <Image
//               source={getAvatarSource(item)}
//               style={styles.avatar}
//               resizeMode="cover"
//             />
//           </View>

//           <View style={styles.infoWrapper}>
//             <Text style={styles.nameText} numberOfLines={1}>
//               {getContactName(item)}
//             </Text>
//             <View style={styles.statusRow}>
//               <CustomImage
//                 source={
//                   item.type === 'MISSED'
//                     ? Icons.missedCall
//                     : item.type === 'OUTGOING'
//                     ? Icons.outgoingCall
//                     : item.type === 'INCOMING'
//                     ? Icons.receivedCall
//                     : Icons.block
//                 }
//                 style={styles.statusIcon}
//                 resizeMode="contain"
//               />
//               <Text style={styles.timeText}> • {time}</Text>
//             </View>
//           </View>

//           {!isOpen ? (
//             <Pressable
//               onPress={() => {
//                 // 1. Close others
//                 if (openRowKey && openRowKey !== rowKey && rowMap[openRowKey]) {
//                   rowMap[openRowKey].closeRow();
//                 }
//                 // 2. Open this row
//                 if (rowMap[rowKey]) {
//                   // Trigger smooth resize animation
//                   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//                   setOpenRowKey(rowKey);
//                   rowMap[rowKey].manuallySwipeRow(-SOFT_SWIPE_WIDTH);
//                 }
//               }}
//               style={styles.singleCallBtn}>
//               <Image
//                 source={Icons.call}
//                 style={styles.singleCallIcon}
//                 resizeMode="contain"
//               />
//             </Pressable>
//           ) : (
//              // Placeholder to keep height consistent (48px)
//             <View style={{width: 48, height: 48}} />
//           )}
//         </Pressable>

//         {item.isExpand && (
//           <View style={styles.expandViewWrapper}>
//             <CallListExpandView item={item} />
//           </View>
//         )}
//       </View>
//     );
//   };

//   const dynamicStyles = useMemo(
//     () =>
//       StyleSheet.create({
//         hiddenButtonContainer: {
//           flexDirection: 'row',
//           alignItems: 'center',
//         },
//       }),
//     [],
//   );

//   const styles = useMemo(() => getStyles(), []);

//   return (
//     <View style={styles.screenContainer}>
//       <View style={styles.topHeader}>
//         <Text style={styles.topTitle}>Recent Calls</Text>
//       </View>

//       <View style={styles.tabContainer}>
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.tabScrollContainer}>
//           {tabs.map(tab => (
//             <Pressable
//               key={tab.id}
//               onPress={() => onChangeTab(tab.id)}
//               style={[
//                 styles.tabPill,
//                 selectedTab === tab.id
//                   ? styles.tabActive
//                   : styles.tabInactive,
//               ]}>
//               <Text
//                 style={[
//                   styles.tabText,
//                   selectedTab === tab.id
//                     ? styles.tabTextActive
//                     : styles.tabTextInactive,
//                 ]}>
//                 {tab.title}
//               </Text>
//             </Pressable>
//           ))}
//         </ScrollView>
//       </View>

//       <SwipeListView
//         ListComponent={FlashList}
//         data={listData}
//         renderItem={renderRow}
//         renderHiddenItem={renderHiddenItem}
//         // Use calculated width
//         rightOpenValue={-SOFT_SWIPE_WIDTH}
//         disableRightSwipe={false}
//         disableLeftSwipe={true}
//         closeOnRowOpen={true}
//         closeOnRowBeginSwipe={true}
//         keyExtractor={(item: any) => item.keyRaw}
//         onRowOpen={rowKey => {
//             // Animate on manual swipe too
//             LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//             setOpenRowKey(rowKey);
//         }}
//         onRowClose={rowKey => {
//           if (openRowKey === rowKey) {
//             LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//             setOpenRowKey(null);
//           }
//         }}
//         previewRowKey={'0'}
//         previewOpenValue={-40}
//         previewOpenDelay={3000}
//         estimatedItemSize={80}
//         contentContainerStyle={{paddingBottom: 50}}
//         onEndReached={onEndReached}
//         onEndReachedThreshold={0.8}
//         ListEmptyComponent={listEmptyComponent}
//         ListFooterComponent={
//           <View style={{paddingBottom: 20}}>
//             <Button
//               title={'See More'}
//               buttonExtStyle={[
//                 styles.saveButton,
//                 {paddingHorizontal: '2%'},
//               ]}
//               titleExtStyle={[styles.saveTitle]}
//               onPress={() => navigation.navigate('CallHistoryList')}
//             />
//           </View>
//         }
//       />
//     </View>
//   );
// });

// export default CallLogList;

// const getStyles = () =>
//   StyleSheet.create({
//     screenContainer: {flex: 1, backgroundColor: colors.white},
//     topHeader: {paddingTop: 10, backgroundColor: colors.white},
//     topTitle: {
//       fontSize: fontSize.font22,
//       fontFamily: fontType.NunitoBold,
//       color: colors.baseBlack,
//     },
//     tabContainer: {flexDirection: 'row', marginVertical: 15},
//     tabPill: {
//       paddingVertical: 8,
//       paddingHorizontal: 16,
//       borderRadius: 20,
//       marginRight: 10,
//     },
//     tabActive: {backgroundColor: Colors.hex_1A1A1A},
//     tabInactive: {backgroundColor: Colors.f5},
//     tabText: {fontSize: fontSize.font13, fontFamily: fontType.NunitoSemiBold},
//     tabTextActive: {color: colors.white},
//     tabTextInactive: {color: Colors.hex_666},
//     headerContainer: {paddingVertical: 8, backgroundColor: colors.white},
//     headerText: {
//       fontSize: fontSize.font14,
//       color: Colors.hex_666,
//       fontFamily: fontType.NunitoRegular,
//     },

//     // Hidden Layer
//     actionBtn: {
//       width: 40,
//       height: 40,
//       borderRadius: 12,
//       backgroundColor: Colors.hex_F7F8FA,
//       alignItems: 'center',
//       justifyContent: 'center',
//       marginHorizontal: 3,
//     },
//     closeBtn: {borderWidth: 1, borderColor: Colors.hex_eee},
//     actionIcon: {width: 20, height: 20},
//     simBadgeText: {
//       position: 'absolute',
//       top: 5,
//       right: 8,
//       fontSize: fontSize.font9,
//       fontWeight: 'bold',
//       color: colors.baseBlack,
//     },

//     // Visible Layer
//     frontContainer: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: colors.white,
//       paddingVertical: 12,
//       height: 75,
//       // Default padding, enough to not touch edge
//       paddingRight: 10, 
//     },
//     avatar: {
//       width: 48,
//       height: 48,
//       borderRadius: 16,
//       backgroundColor: Colors.hex_eee,
//     },
//     // Flex: 1 is crucial here. 
//     // It tells the Name/Info to take available space.
//     // If we add paddingRight (shrink), this Flex view will compress automatically.
//     infoWrapper: {flex: 1, justifyContent: 'center'},
//     nameText: {
//       fontSize: fontSize.font16,
//       color: Colors.hex_111,
//       fontFamily: fontType.NunitoBold,
//       marginBottom: 4,
//     },
//     statusRow: {flexDirection: 'row', alignItems: 'center'},
//     statusIcon: {width: 12, height: 12, marginRight: 5, tintColor: Colors.hex_888},
//     timeText: {fontSize: fontSize.font13, color: Colors.hex_888, fontFamily: fontType.NunitoRegular},
//     singleCallBtn: {
//       width: 48,
//       height: 48,
//       borderRadius: 16,
//       backgroundColor: Colors.hex_F7F8FA,
//       alignItems: 'center',
//       justifyContent: 'center',
//     },
//     singleCallIcon: {width: 22, height: 22, tintColor: Colors.hex_111},
//     expandViewWrapper: {
//       backgroundColor: colors.white,
//       paddingHorizontal: 5,
//       paddingBottom: 5,
//     },
//     listEmptyView: {
//       flex: 1,
//       marginTop: '50%',
//       alignContent: 'center',
//       alignItems: 'center',
//     },
//     saveButton: {
//       width: (matrics.screenAverage * 13) / 100,
//       minHeight: (matrics.screenAverage * 4) / 100,
//       alignSelf: 'center',
//       marginVertical: 20,
//     },
//     saveTitle: {
//       fontSize: fontSize.font14,
//       color: colors.white,
//       fontFamily: fontType.NunitoSemiBold,
//     },
//     time: {
//       color: colors.lightBlack,
//       fontSize: fontSize.font10,
//       fontFamily: fontType.NunitoRegular,
//       textAlign: 'center',
//     },
//     tabScrollContainer: {
//       paddingHorizontal: 10,
//       paddingBottom: 5,
//     },
//     avatarWrapper: {
//       marginRight: 15,
//     },
//     avatarWrapperCompact: {
//       marginRight: -4,
//     },
//     hiddenContainer: {
//       position: 'absolute',
//       right: 0,
//       top: 0,
//       bottom: 0,
//       flexDirection: 'row',
//       alignItems: 'center',
//       justifyContent: 'flex-end',
//       paddingRight: 0,
//       backgroundColor: colors.white,
//     },
//   });

// import React, { useCallback, useEffect, useMemo, useState } from 'react';
// import { View, StyleSheet, Text, NativeModules, NativeEventEmitter } from 'react-native';
// import { FlashList } from '@shopify/flash-list';
// import { useDispatch, useSelector } from 'react-redux';
// import { getCallLogs } from '../../../../Redux/Actions/DeviceDataAction';
// import { getSIMInfo, normalizePhoneNumber } from '../../../../Utils';
// import { getContactInLocalDBWithNumber } from '../../../../LocalDB/ContactDB';
// import { colors, fontType, url, Icons } from '../../../../Theme';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import CallLogItem from './CallLogItem'; // The new optimized component below

// // --- Helper to pre-calculate data (Moves expensive logic out of render) ---
// const formatCallData = (rawList) => {
//   return rawList.map((item, index) => {
//     // 1. Calculate Name Once
//     const normalized = normalizePhoneNumber(item.phoneNumber);
//     const contact = getContactInLocalDBWithNumber(normalized);
    
//     let displayName = item.phoneNumber;
//     let avatar = null;

//     if (contact) {
//       if (contact.firstName) {
//         displayName = contact.lastName
//           ? `${contact.firstName} ${contact.lastName}`
//           : contact.firstName;
//       }
//       if (contact.profile) {
//         avatar = { uri: url.ImageURL + contact.profile };
//       }
//     }

//     // 2. Format Time Once
//     let displayTime = item.dateTime; // Assume formatted or use moment here once

//     return {
//       ...item,
//       id: `${item.phoneNumber}-${item.timestamp}-${index}`, // Stable Key
//       displayName,
//       avatar,
//       displayTime,
//       contactData: contact, // Pass full contact if needed for navigation
//     };
//   });
// };

// const CallLogList = () => {
//   const dispatch = useDispatch();
//   const navigation = useNavigation();
//   const [simInfoList, setSimInfoList] = useState([]);
  
//   // Track only the ID of the open row
//   const [openRowId, setOpenRowId] = useState(null); 

//   const allCalls = useSelector((state) => state.deviceData.allCalls);
  
//   // Memoize the prepared data so it doesn't recalculate on every state change
//   const preparedData = useMemo(() => formatCallData(allCalls), [allCalls]);

//   useEffect(() => {
//     dispatch(getCallLogs({ limit: 250 }));
//     // ... fetch SIM info logic
//   }, []);

//   const handleToggleRow = useCallback((id) => {
//     setOpenRowId((prev) => (prev === id ? null : id));
//   }, []);

//   const handleRowPress = useCallback((item) => {
//      // Navigation logic here
//      console.log("Navigate to details", item.displayName);
//   }, []);

//   const renderItem = useCallback(({ item }) => {
//     return (
//       <CallLogItem
//         item={item}
//         isOpen={openRowId === item.id}
//         onToggle={() => handleToggleRow(item.id)}
//         onRowPress={() => handleRowPress(item)}
//         simCount={simInfoList.length} // Pass logic to child
//       />
//     );
//   }, [openRowId, simInfoList]);

//   return (
//     <View style={styles.screenContainer}>
//       <View style={styles.topHeader}>
//         <Text style={styles.topTitle}>Recent Calls</Text>
//       </View>

//       <View style={{ flex: 1 }}>
//         <FlashList
//           data={preparedData}
//           renderItem={renderItem}
//           estimatedItemSize={75}
//           keyExtractor={(item) => item.id}
//           contentContainerStyle={{ paddingBottom: 50 }}
//         />
//       </View>
//     </View>
//   );
// };

// export default CallLogList;

// const styles = StyleSheet.create({
//   screenContainer: { flex: 1, backgroundColor: colors.white },
//   topHeader: { padding: 15, backgroundColor: colors.white },
//   topTitle: { fontSize: fontSize.font22, fontFamily: fontType.NunitoBold, color: colors.baseBlack },
// });

import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  NativeModules,
  NativeEventEmitter,
  Image,
  Linking,
  ScrollView,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../../../../Theme';
import {FlashList} from '@shopify/flash-list';
import {SwipeListView} from 'react-native-swipe-list-view';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCallLogs,
  getMiniStatus,
  updateCallLogs,
} from '../../../../Redux/Actions/DeviceDataAction';
import CallListExpandView from '../../../TabScreens/RecentTab/CallListExpandView';
import {Button} from '../../../../Component';
import {getSIMInfo, normalizePhoneNumber} from '../../../../Utils';
import {
  checkContactInLocalDBNum,
  getContactInLocalDBWithNumber,
} from '../../../../LocalDB/ContactDB';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {url} from '../../../../Theme';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// Icons
import SmsIcon from '../../../../Assets/icn/message.svg';
import CloseIcon from '../../../../Assets/icn/close.svg';
import Colors from "../../../../Theme/Colors";

// Enable LayoutAnimation for Android
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const RecentCalls = React.memo(() => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();

  // --- REDUX DATA ---
  const allCalls = useSelector((state: any) => state.deviceData.allCalls);
  const missedCalls = useSelector((state: any) => state.deviceData.missedCalls);
  const receivedCalls = useSelector(
    (state: any) => state.deviceData.receivedCalls,
  );
  const outgoingCalls = useSelector(
    (state: any) => state.deviceData.outgoingCalls,
  );
  const disconnectedCalls = useSelector(
    (state: any) => state.deviceData.disconnectedCalls,
  );
  const rejectedCalls = useSelector(
    (state: any) => state.deviceData.rejectedCalls,
  );

  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const {CallLogModule, DemoClass} = NativeModules;

  // --- STATE ---
  const [count, setCount] = useState(1);
  const [selectedTab, setSelectedTab] = useState('ALL');
  const [isLoading, setIsLoading] = useState(false);
 

  // NEW: Track which row is open to hide/show icons
  const [openRowKey, setOpenRowKey] = useState<string | null>(null);

  // --- DYNAMIC WIDTH CALCULATION ---
  const hiddenButtonCount = simInfoList.length > 1 ? 4 : 3;
  const ACTION_BTN_SIZE = 46;
  const SOFT_SWIPE_WIDTH = hiddenButtonCount * ACTION_BTN_SIZE;

  // --- INITIALIZATION ---
  useFocusEffect(
    useCallback(() => {
      dispatch(getCallLogs({limit: 250}));
      fetchSIMInfo();
    }, []),
  );

  const fetchSIMInfo = async () => {
    try {
      const result: any = await getSIMInfo();
      setSimInfoList(result);
    } catch (error) {
      console.error('Failed to fetch SIM Info:', error);
    }
  };

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(CallLogModule);
    const subscription = eventEmitter.addListener('onNewCallLog', () => {
      console.log('A new call log was added');
      dispatch(getCallLogs({limit: 250}));
    });
    return () => subscription.remove();
  }, []);

  // --- NATIVE CALL ACTIONS ---
  const onCall = useCallback((item: any, sim: number) => {
    if (Platform.OS === 'android') {
      if (sim == 2) {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
      } else {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
      }
    }
  }, []);

  const contactCache = useRef(new Map());

  const getContactFromDB = useCallback((phoneNumber: string) => {
    if (contactCache.current.has(phoneNumber)) {
      return contactCache.current.get(phoneNumber);
    }
    const normalized = normalizePhoneNumber(phoneNumber);
    const data = getContactInLocalDBWithNumber(normalized);
    contactCache.current.set(phoneNumber, data);
    return data;
  }, []);

  const getAvatarSource = useCallback((item: any) => {
    const contact = getContactFromDB(item.phoneNumber);
    if (contact?.profile) {
      return {uri: url.ImageURL + contact.profile};
    }
    return Icons.profile;
  }, [getContactFromDB]);

  const onMessage = useCallback((item: any) => {
    const url = `whatsapp://send?phone=${item.phoneNumber}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL(`sms:${item.phoneNumber}`);
    });
  }, []);

  const getContactName = useCallback(
    (item: any) => {
      const matchedNumber = checkAllNumbersInDB(item.phoneNumber);
      if (!matchedNumber) return item.phoneNumber;
      const contact = getContactInLocalDBWithNumber(matchedNumber);
      if (!contact) return item.phoneNumber;
      if (contact.firstName) {
        return contact.lastName
          ? `${contact.firstName} ${contact.lastName}`
          : contact.firstName;
      }
      return item.phoneNumber;
    },
    [],
  );

  const checkAllNumbersInDB = useCallback((data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    if (checkContactInLocalDBNum(normalizedNumber)) return normalizedNumber;
    if (checkContactInLocalDBNum(`+91${normalizedNumber}`))
      return `+91${normalizedNumber}`;
    if (checkContactInLocalDBNum(`0${normalizedNumber}`))
      return `0${normalizedNumber}`;
    return false;
  }, []);

  const listData = useMemo(() => {
    let data: any[] = [];
    if (selectedTab === 'ALL') data = allCalls;
    else if (selectedTab === 'UNCONNECTED') data = disconnectedCalls;
    else if (selectedTab === 'MISSED') data = missedCalls;
    else if (selectedTab === 'INCOMING') data = receivedCalls;
    else data = allCalls;

    return data.map((item: any, index: number) => ({
      ...item,
      keyRaw: `${item.phoneNumber}-${item.timestamp}-${index}`,
    }));
  }, [
    selectedTab,
    allCalls,
    missedCalls,
    receivedCalls,
    disconnectedCalls,
  ]);

  const renderRow = useCallback(
    (data, rowMap) => renderItem(data, rowMap),
    [openRowKey, selectedTab, SOFT_SWIPE_WIDTH],
  );

  const CallWithSimBadge = useCallback(
    ({simNumber}: {simNumber: string}) => (
      <View
        style={{
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Image
          source={Icons.call}
          style={[styles.actionIcon, {tintColor: colors.baseBlack}]}
          resizeMode="contain"
        />
        {simNumber ? (
          <Text style={styles.simBadgeText}>{simNumber}</Text>
        ) : null}
      </View>
    ),
    [],
  );

  const tabs = [
    {id: 'ALL', title: 'Connected'},
    {id: 'UNCONNECTED', title: 'Not Connected'},
    {id: 'MISSED', title: 'Frequent'},
    {id: 'INCOMING', title: 'Favourites'},
  ];

  const onChangeTab = useCallback((text: string) => {
    setSelectedTab(text);
  }, []);

  const onPress = useCallback(
    (item: any, index: number, number: number) => {
      let payload = {
        item: item,
        index: index,
        type: 'expand',
        selectedTab: selectedTab,
      };
      dispatch(getMiniStatus(number));
      dispatch(updateCallLogs(payload));
    },
    [selectedTab, dispatch],
  );

  const onEndReached = useCallback(() => {
    if (!isLoading) {
      setIsLoading(true);
      setCount(prevCount => {
        const newCount = prevCount + 1;
        dispatch(getCallLogs({limit: newCount * 400}));
        return newCount;
      });
    }
  }, [isLoading, dispatch]);

  const listEmptyComponent = useCallback(
    () => (
      <View style={styles.listEmptyView}>
        <Text>No contact to display</Text>
      </View>
    ),
    [],
  );

  // --- RENDER ITEMS ---

  // 1. Hidden Layer
  const renderHiddenItem = useCallback(
    (data: any, rowMap: any) => {
      const {item} = data;
      const rowKey = item.keyRaw;

      const closeRow = () => {
        if (rowMap[rowKey]) {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          rowMap[rowKey].closeRow();
          setOpenRowKey(null);
        }
      };

      if (item.isHeader) return <View />;

      return (
        <View style={styles.hiddenContainer}>
          <View
            style={[
              dynamicStyles.hiddenButtonContainer,
              {width: SOFT_SWIPE_WIDTH},
            ]}>
            <Pressable
              onPress={() => {
                onCall(item, 1);
                closeRow();
              }}
              style={styles.actionBtn}>
              <CallWithSimBadge simNumber={simInfoList.length > 1 ? '1' : ''} />
            </Pressable>

            {simInfoList.length > 1 && (
              <Pressable
                onPress={() => {
                  onCall(item, 2);
                  closeRow();
                }}
                style={styles.actionBtn}>
                <CallWithSimBadge simNumber="2" />
              </Pressable>
            )}

            <Pressable
              onPress={() => {
                onMessage(item);
                closeRow();
              }}
              style={styles.actionBtn}>
              <SmsIcon width={22} height={22} color={colors.baseBlack} />
            </Pressable>

            <Pressable
              onPress={closeRow}
              style={[styles.actionBtn, styles.closeBtn]}>
              <CloseIcon width={18} height={18} color={colors.baseBlack} />
            </Pressable>
          </View>
        </View>
      );
    },
    [SOFT_SWIPE_WIDTH, simInfoList, onCall, onMessage, CallWithSimBadge],
  );

  // 2. Visible Layer
  const renderItem = useCallback(
    (data: any, rowMap: any) => {
      const {item, index} = data;
      const rowKey = item.keyRaw;
      const isOpen = openRowKey === rowKey;

      if (item.isHeader) {
        return (
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{item.title}</Text>
          </View>
        );
      }

      let time = '';
      if (item.dateTime) {
        if (item.dateTime.includes('AM') || item.dateTime.includes('PM'))
          time = item.dateTime;
        else time = item.dateTime;
      }

      return (
        <View style={{backgroundColor: colors.white}}>
          <Pressable
            activeOpacity={1}
            style={[
              styles.frontContainer,
              isOpen && {paddingRight: SOFT_SWIPE_WIDTH},
            ]}
            onPress={() => onPress(item, index, item.phoneNumber)}>
            <View
              style={[
                styles.avatarWrapper,
                isOpen && styles.avatarWrapperCompact,
              ]}>
              <Image
                source={getAvatarSource(item)}
                style={styles.avatar}
                resizeMode="cover"
              />
            </View>

            <View style={styles.infoWrapper}>
              <Text style={styles.nameText} numberOfLines={1}>
                {getContactName(item)}
              </Text>
              <View style={styles.statusRow}>
                <Image
                  source={
                    item.type === 'MISSED'
                      ? Icons.missedCall
                      : item.type === 'OUTGOING'
                      ? Icons.outgoingCall
                      : item.type === 'INCOMING'
                      ? Icons.receivedCall
                      : Icons.block
                  }
                  style={styles.statusIcon}
                  resizeMode="contain"
                />
                <Text style={styles.timeText}> • {time}</Text>
              </View>
            </View>

            {!isOpen ? (
              <Pressable
                onPress={() => {
                  if (openRowKey && openRowKey !== rowKey && rowMap[openRowKey]) {
                    rowMap[openRowKey].closeRow();
                  }
                  if (rowMap[rowKey]) {
                    LayoutAnimation.configureNext(
                      LayoutAnimation.Presets.easeInEaseOut,
                    );
                    setOpenRowKey(rowKey);
                    rowMap[rowKey].manuallySwipeRow(-SOFT_SWIPE_WIDTH);
                  }
                }}
                style={styles.singleCallBtn}>
                <Image
                  source={Icons.call}
                  style={styles.singleCallIcon}
                  resizeMode="contain"
                />
              </Pressable>
            ) : (
              <View style={{width: 48, height: 48}} />
            )}
          </Pressable>

          {item.isExpand && (
            <View style={styles.expandViewWrapper}>
              <CallListExpandView item={item} />
            </View>
          )}
        </View>
      );
    },
    [
      openRowKey,
      SOFT_SWIPE_WIDTH,
      onPress,
      getAvatarSource,
      getContactName,
    ],
  );

  const dynamicStyles = useMemo(
    () =>
      StyleSheet.create({
        hiddenButtonContainer: {
          flexDirection: 'row',
          alignItems: 'center',
        },
      }),
    [],
  );

  return (
    <View style={styles.screenContainer}>
      <View style={styles.topHeader}>
        <Text style={styles.topTitle}>Recent Calls</Text>
      </View>

      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContainer}>
          {tabs.map(tab => (
            <Pressable
              key={tab.id}
              onPress={() => onChangeTab(tab.id)}
              style={[
                styles.tabPill,
                selectedTab === tab.id ? styles.tabActive : styles.tabInactive,
              ]}>
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab.id
                    ? styles.tabTextActive
                    : styles.tabTextInactive,
                ]}>
                {tab.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <SwipeListView
        ListComponent={FlashList}
        data={listData}
        renderItem={renderRow}
        renderHiddenItem={renderHiddenItem}
        rightOpenValue={-SOFT_SWIPE_WIDTH}
        disableRightSwipe={false}
        disableLeftSwipe={true}
        closeOnRowOpen={true}
        closeOnRowBeginSwipe={true}
        keyExtractor={(item: any) => item.keyRaw}
        onRowOpen={rowKey => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setOpenRowKey(rowKey);
        }}
        onRowClose={rowKey => {
          if (openRowKey === rowKey) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setOpenRowKey(null);
          }
        }}
        previewRowKey={'0'}
        previewOpenValue={-40}
        previewOpenDelay={3000}
        estimatedItemSize={80}
        contentContainerStyle={{paddingBottom: 50}}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.8}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={
          <View style={{paddingBottom: 20}}>
            <Button
              title={'See More'}
              buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
              titleExtStyle={[styles.saveTitle]}
              onPress={() => navigation.navigate('CallHistoryList')}
            />
          </View>
        }
      />
    </View>
  );
});

export default RecentCalls;

const styles = StyleSheet.create({
  screenContainer: {flex: 1, backgroundColor: colors.white},
  topHeader: {paddingTop: 10, backgroundColor: colors.white},
  topTitle: {
    fontSize: wp('4.2%'),
    fontFamily: fontType.Manrope,
    fontWeight: '600',
    color: Colors.hex_292929,
  },
  tabContainer: {flexDirection: 'row', marginVertical: 15},
  tabPill: {
    paddingVertical: hp('0.9%'),
    paddingHorizontal: 16,
    borderRadius: wp('6%'),
    marginRight: 10,
  },
  tabActive: {backgroundColor: Colors.hex_1A1A1A},
  tabInactive: {backgroundColor: Colors.f5},
  tabText: {fontSize: wp('3.3%'), fontFamily: fontType.Manrope},
  tabTextActive: {color: colors.white},
  tabTextInactive: {color: Colors.hex_666},
  headerContainer: {paddingVertical: 8, backgroundColor: colors.white},
  headerText: {
    fontSize: wp('3.2%'),
    color: Colors.hex_4A4A4A,
    fontFamily: fontType.Manrope,
    fontWeight: '500',
  },

  // Hidden Layer
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.hex_F7F8FA,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  closeBtn: {borderWidth: 1, borderColor: Colors.hex_eee},
  actionIcon: {width: 20, height: 20},
  simBadgeText: {
    position: 'absolute',
    top: 5,
    right: 8,
    fontSize: fontSize.font9,
    fontWeight: 'bold',
    color: colors.baseBlack,
  },

  // Visible Layer
  frontContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: 12,
    height: 75,
    paddingRight: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.hex_eee,
  },
  infoWrapper: {flex: 1, justifyContent: 'center'},
  nameText: {
    fontSize: wp('3.9%'),
    color: Colors.hex_111,
    fontFamily: fontType.Manrope,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusRow: {flexDirection: 'row', alignItems: 'center'},
  statusIcon: {width: 12, height: 12, marginRight: 5, tintColor: Colors.hex_888},
  timeText: {
    fontSize: wp('3%'),
    color: Colors.hex_888,
    fontFamily: fontType.Manrope,
  },
  singleCallBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.hex_F7F8FA,
    alignItems: 'center',
    justifyContent: 'center',
  },
  singleCallIcon: {width: 22, height: 22, tintColor: Colors.hex_111},
  expandViewWrapper: {
    backgroundColor: colors.white,
    paddingHorizontal: 5,
    paddingBottom: 5,
  },
  listEmptyView: {
    flex: 1,
    marginTop: '50%',
    alignContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    width: (matrics.screenAverage * 13) / 100,
    minHeight: (matrics.screenAverage * 4) / 100,
    alignSelf: 'center',
    marginVertical: 20,
  },
  saveTitle: {
    fontSize: fontSize.font14,
    color: colors.white,
    fontFamily: fontType.NunitoSemiBold,
  },
  tabScrollContainer: {
    paddingHorizontal: 10,
    paddingBottom: 5,
  },
  avatarWrapper: {
    marginRight: 15,
  },
  avatarWrapperCompact: {
    marginRight: -4,
  },
  hiddenContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 0,
    backgroundColor: colors.white,
  },
});