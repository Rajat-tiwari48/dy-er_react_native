import Colors from "../../../Theme/Colors";
//  // ReminderComponent.js
//  import React, {useCallback, useEffect, useState} from 'react';
//  import { FlatList, NativeModules, Platform, Pressable, StatusBar, StyleSheet, Text } from 'react-native';
//  import {useDispatch, useSelector} from 'react-redux';
//  import { getGlobalTimeline } from '../../../Redux/Actions/UserAction';
//  import NotificationView from '../../../Component/TimelineViews/NotificationView';
// import { View } from 'react-native';
// import AppHeader from '../../../Component/AppHeader';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import { colors, fontSize, fontType, Icons, matrics } from '../../../Theme';
// import CallHistory from './CallHistory';
// import { FlashList } from '@shopify/flash-list';
// import Swipeable from 'react-native-swipeable';
// import { CallsTab, CustomImage } from '../../../Component';
// import moment from 'moment';
// import { getCallLogs, getMiniStatus, updateCallLogs } from '../../../Redux/Actions/DeviceDataAction';
// import { getSIMInfo, normalizePhoneNumber } from '../../../Utils';
// import { checkContactInLocalDBNum, getContactInLocalDBWithNumber } from '../../../LocalDB/ContactDB';
// import CallListExpandView from './CallListExpandView';

// interface RenderItemProps {
//     item: any;
//     index: number;
//   }
  
//   interface SIMInfo {
//     carrierName: string;
//     simSlotIndex: number;
//   }

 
//  const CallHistoryList = () => {
 

//    const dispatch = useDispatch();
//    const navigation:any = useNavigation();
//    const allCalls = useSelector((state: any) => state.deviceData.allCalls);
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);

//    const missedCalls = useSelector((state: any) => state.deviceData.missedCalls);
//    const receivedCalls = useSelector(
//      (state: any) => state.deviceData.receivedCalls,
//    );
//    const outgoingCalls = useSelector(
//      (state: any) => state.deviceData.outgoingCalls,
//    );
//    const disconnectedCalls = useSelector(
//      (state: any) => state.deviceData.disconnectedCalls,
//    );
//    const rejectedCalls = useSelector(
//      (state: any) => state.deviceData.rejectedCalls,
//    );
//    const [isSwiping, setSwiping] = useState(false);
 
//    const [selectedTab, setSelectedTab] = useState('ALL');
   
//      const tabs = [
//        {id: 'ALL', title: 'All Calls'},
//        {id: 'UNCONNECTED', title: 'Not Connected'},
//        {id: 'MISSED', title: 'Missed'},
//        {id: 'INCOMING', title: 'Received'},
//        {id: 'OUTGOING', title: 'Outgoing'},
//        {id: 'UNKNOWN', title: 'Rejected'},
//      ];

//   useFocusEffect(
//     useCallback(() => {
   
//         StatusBar.setBackgroundColor('white');
//         StatusBar.setBarStyle('dark-content');
//         dispatch(getCallLogs({limit: -1}));
//         console.log("check 2222");
      
     
//       fetchSIMInfo();
//     }, []),
//   );

//   const fetchSIMInfo = async () => {
//     try {
//       const result: any = await getSIMInfo();
//       // console.log('result', JSON.stringify(result));

//       setSimInfoList(result); // Save in state
//     } catch (error) {
//       console.error('Failed to fetch SIM Info:', error);
//     }
//   };

 
//   //  console.log(' locationNotification', JSON.stringify(locationTimeline));
 
//    const leftContent = (
//       <View style={styles.leftView}>
//         {simInfoList.length > 0}
//         <Text style={styles.leftText}>Calling from</Text>
//         <Text style={styles.simText}>
//           Sim {simInfoList.length > 0 ? simInfoList[0].carrierName : ''}
//         </Text>
//       </View>
//     );
  
//     const rightContent = (
//       <View style={[styles.leftView, {alignItems: 'flex-start'}]}>
//         <Text style={[styles.leftText, {textAlign: 'left', marginLeft: '5%'}]}>
//           Calling from
//         </Text>
//         <Text style={[styles.simText, {marginLeft: '7%'}]}>
//           Sim{' '}
//           {simInfoList.length > 1
//             ? simInfoList[1].carrierName
//             : simInfoList.length > 0
//             ? simInfoList[0].carrierName
//             : ''}
//         </Text>
//       </View>
//     );

//       const onSwipeLeft = (item: any) => {
//         console.log('left');
//         if (simInfoList.length > 0) {
//           if (Platform.OS === 'android') {
//             console.log('num', item.phoneNumber);
    
//             NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//           }
//         }
//       };

//         const onSwipeRight = (item: any) => {
//           console.log('right');
      
//           if (Platform.OS === 'android') {
//             console.log('num', item.phoneNumber);
//             if (simInfoList.length > 1) {
//               NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
//             } else {
//               NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
//             }
//           }
//         };


//           const CheckDetail = async (item: any) => {
//             console.log('itemmm', item);
//             let numbr = checkAllNumbersInDB(item.phoneNumber);
        
//             let data = getContactInLocalDBWithNumber(numbr);
//             // console.log('data', JSON.stringify(data));
        
//             if (data != undefined) {
//               if (data.profileType == 2) {
//                 navigation.navigate('BusinessProfile', {
//                   data: data,
//                   comingFrom: 'savedContact',
//                   keyboard:'',
//                   timeline: false,
//                 });
//               } else {
//                 navigation.navigate('CompleteProfile', {
//                   data: data,
//                   comingFrom: 'savedContact',
//                   timeline: false,
//                 });
//               }
//             } else {
//               let ob = {
//                 alternateNumber: item.phoneNumber,
//                 availabilityStatus: '',
//                 bloodGroup: '',
//                 businessUser: {},
//                 company: '',
//                 currentCity: '',
//                 defaultNumber: item.phoneNumber,
//                 designation: '',
//                 emailId: '',
//                 firstName: item.name,
//                 groups: '[{"id":1,"name":"Public"}]',
//                 homeCity: '',
//                 id: '',
//                 isAlreadyRegistered: false,
//                 isBlock: false,
//                 isBusinessUser: false,
//                 isFavourite: false,
//                 isSpam: false,
//                 lastName: '',
//                 phoneNumber: item.phoneNumber,
//                 profile: '',
//                 recordID: '13757',
//                 upiId: '',
//                 userId: '',
//                 userQr: '',
//                 userStatus: '',
//               };
//               navigation.navigate('CompleteProfile', {
//                 data: ob,
//                 comingFrom: 'recentscreen',
//                 timeline: false,
//               });
//             }
//             // console.log('data', data);
//           };

//           const checkAllNumbersInDB = (data: any) => {
//             const normalizedNumber = normalizePhoneNumber(data);
//             // console.log('nor num', normalizedNumber);
        
//             if (checkContactInLocalDBNum(normalizedNumber)) {
//               return normalizedNumber;
//             }
//             if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//               return `+91${normalizedNumber}`;
//             }
//             if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//               return `0${normalizedNumber}`;
//             }
        
//             return false;
//           };
    
//           const getNameforContact = (item: any) => {
//             let numbr = checkAllNumbersInDB(item.phoneNumber);
//             // console.log('numb', numbr);
//             // if (!numbr) {
//             let data = getContactInLocalDBWithNumber(numbr);
        
//             // console.log('data', JSON.stringify(data));
//             if (data != undefined) {
//               if (data.firstName) {
//                 if (data.firstName.length > 0) {
//                   if (data.lastName) {
//                     return data.firstName + ' ' + data.lastName;
//                   } else {
//                     return data.firstName;
//                   }
//                 } else {
//                   return data.phoneNumber;
//                 }
//               } else {
//                 return data.phoneNumber;
//               }
//             } else {
//               return item.phoneNumber ;
//             }
//           };
    
//             function onPress(item: any, index: number, number: number) {
//               let payload = {
//                 item: item,
//                 index: index,
//                 type: 'expand',
//                 selectedTab: selectedTab,
//               };
//               console.log("item onpress",item);
          
//               dispatch(getMiniStatus(number));
//               dispatch(updateCallLogs(payload));
//             }
        
    
        
 
//   const renderItem = ({item, index}: RenderItemProps) => {
 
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
//         <>
//           <Swipeable
//             onSwipeStart={() => setSwiping(true)}
//             onSwipeRelease={() => setSwiping(false)}
//             leftContent={leftContent}
//             rightContent={rightContent}
//             onLeftActionRelease={() => onSwipeLeft(item)}
//             onRightActionRelease={() => onSwipeRight(item)}>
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
//                   marginLeft: (matrics.screenAverage * 4) / 100,
//                 }}>
//                 <Text style={styles.callerName}>
//                 {getNameforContact(item)}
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
//                 style={{padding: '4%'}}
//                 onPress={() => CheckDetail(item)}>
//                 <CustomImage source={Icons.avatar} style={styles.tabIcon2} />
//               </Pressable>

//               {/* <Pressable
//               style={styles.callTabView}
//               onPress={() => onPressAdd(item)}>
//               <CustomImage
//                 source={Icons.info}
//                 style={styles.tabIcon2}
//                 tintColor={colors.white}
//               />
              
//             </Pressable> */}

//               {/* <Text >{item.sim_slot}</Text> */}
//             </Pressable>
//           </Swipeable>
//           {item.isExpand && <CallListExpandView item={item} />}
//         </>
//       );
//     }
//   };

//    const renderReminderItem = (itemmm: any) => (
   
    
//          <NotificationView type ="global" item={itemmm} />
//    );

//   const listEmptyComponent = () => {
//     return (
//       <View style={styles.listEmptyView}>
//         <Text>No contact to display</Text>
//       </View>
//     );
//   };
//   const onChangeTab = (text: string) => {
//     setSelectedTab(text);
//   };

//   const HeaderComponent = () => (
//     <View>
//       <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
//     </View>
//   );
 
//    return (
//     <View style={{ flex: 1,}}>
//     <AppHeader title={"Call History"}
//     titleStyle={{ fontFamily: fontType.NunitoBold,}} onPressBack={() => navigation.pop()} />
//     <FlashList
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
//         extraData={allCalls}
//         // onEndReached={onEndReached} // Trigger the fetch when end of list is reached
//         // onEndReachedThreshold={0.8} // Trigger when 80% of the list is scrolled
//         overScrollMode="never"
//         renderItem={renderItem}
//         ListEmptyComponent={listEmptyComponent}
        
//         keyExtractor={(item, index) => index.toString()}
//         ListHeaderComponent={<HeaderComponent />}
//       />
//   </View>
   
//    );
//  };
 
 
//  export default CallHistoryList;
//  const styles = StyleSheet.create({
//    callLogsView: {
//      flexDirection: 'row',
//      alignItems: 'center',
//      backgroundColor: colors.color4,
//      marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//      padding: '5%',
//    },
//    listEmptyView: {
//      flex: 1,
//      marginTop: '50%',
//      alignContent: 'center',
//      alignItems: 'center',
//    },
//    tabIcon2: {
//      width: (matrics.screenAverage * 2.5) / 100,
//      height: (matrics.screenAverage * 2.5) / 100,
//    },
//    saveButton: {
//      width: matrics.screenAverage*13/100,
//      minHeight: matrics.screenAverage*4/100,
    
//      alignSelf:'center'
//    },
   
//    saveTitle: {
//      fontSize: fontSize.font14,
//        color: colors.white,
//        fontFamily: fontType.NunitoSemiBold,
//    },
 
//    rightText: {
//      backgroundColor: 'green',
//      flex: 1,
//      color: 'white',
//      textAlign: 'left',
//      textAlignVertical: 'center',
//      alignContent: 'center',
//      verticalAlign: 'middle',
//      fontFamily: fontType.NunitoRegular,
//      fontSize: fontSize.font16,
//    },
//    leftView: {
//      backgroundColor: Colors.rgba_0_119_12_03, // Set background color with opacity
//      flex: 1,
//      justifyContent: 'center', // Centers content vertically
//      alignItems: 'flex-end', // Aligns content to the right
//      paddingRight: '10%', // Adds some right padding to keep the text away from the edge
//    },
//    leftText: {
//      color: 'black',
//      textAlign: 'right',
//      fontFamily: fontType.NunitoRegular,
//      fontSize: fontSize.font16,
//      fontWeight: '500',
//      lineHeight: 24, // Space between lines
//    },
//    simText: {
//      color: 'black',
//      textAlign: 'center', // Centers Sim1 text horizontally
//      fontFamily: fontType.NunitoRegular,
//      fontWeight: '800',
//      fontSize: fontSize.font16,
//      marginRight: '5%',
//    },
//    upperBoarder: {
//      borderTopLeftRadius: 20,
//      borderTopRightRadius: 20,
//    },
//    lowerBoarder: {
//      borderBottomLeftRadius: 20,
//      borderBottomRightRadius: 20,
//    },
//    callsIcon: {
//      width: (matrics.screenAverage * 3) / 100,
//      height: (matrics.screenAverage * 3) / 100,
//    },
//    callTabView: {
//      backgroundColor: colors.baseBlack,
//      borderRadius: (matrics.screenWidth * 10) / 100 / 2,
//      width: (matrics.screenWidth * 6) / 100,
//      height: (matrics.screenWidth * 6) / 100,
//      justifyContent: 'center',
//      alignItems: 'center',
//      marginRight: (matrics.screenAverage * 2) / 100,
//    },
//    callerName: {
//      flex: 1,
//      color: colors.baseBlack,
//      fontSize: fontSize.font16,
//      fontFamily: fontType.NunitoSemiBold,
//    },
//    separator: {
//      height: (matrics.screenAverage * 6) / 100,
//      marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//      backgroundColor: colors.callsTabBg,
//    },
//    headerTitle: {
//      color: colors.lightBlack,
//      fontSize: fontSize.font12,
//      fontFamily: fontType.NunitoRegular,
//      marginLeft: (matrics.screenAverage * 8) / 100,
//      marginTop: (matrics.screenAverage * 3) / 100,
//      marginBottom: (matrics.screenAverage * 2) / 100,
//    },
//    sectionHeader: {
//      height: (matrics.screenAverage * 5) / 100,
//      borderTopLeftRadius: 15,
//      borderTopRightRadius: 15,
//      marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//      backgroundColor: colors.callsTabBg,
//    },
//    sectionFooter: {
//      height: (matrics.screenAverage * 5) / 100,
//      borderBottomLeftRadius: 15,
//      borderBottomRightRadius: 15,
//      marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//      backgroundColor: colors.callsTabBg,
//    },
//    time: {
//      color: colors.lightBlack,
//      fontSize: fontSize.font10,
//      fontFamily: fontType.NunitoRegular,
//      textAlign: 'center',
//    },
//    count: {
//      color: colors.inputBg,
//      fontSize: fontSize.font6,
//      fontFamily: fontType.NunitoRegular,
//      backgroundColor: colors.pureBlack,
//      borderRadius: 10,
//      paddingHorizontal: (matrics.screenAverage * 1) / 100,
//      paddingVertical: (matrics.screenAverage * 0.4) / 100,
//      marginRight: (matrics.screenAverage * 1) / 100,
//      textAlign: 'center',
//    },
//    card: {
//      justifyContent: 'center',
//      flex: 1,
//      marginHorizontal: '3%',
//      backgroundColor: Colors.hex_1f1f1f,
//      borderRadius: 20,
//      marginVertical: 5,
//      paddingVertical: '2%',
//      paddingBottom: '3%',
//      alignItems: 'center', // Aligns icon and text properly
//    },
//    row: {
//      flexDirection: 'row', // Ensures icon and text are in the same line
//      alignItems: 'center',
//      marginBottom: 3, // Adds spacing between title and input
//    },
//    icon: {
//      width: 15,
//      height: 15,
//      marginRight: 5,
//    },
//    icon2: {
//      width: 14,
//      height: 14,
//    },
//    iconwatch: {
//      width: 13,
//      height: 13,
//    },
//    cardContent: {
//      flex: 1,
//      backgroundColor: 'red',
//    },
//    cardTitle: {
//      color: Colors.hex_fff,
//      fontSize: fontSize.font14,
//      fontFamily: fontType.Proxima_reg,
//      marginBottom: 8,
//    },
//    inputContainer: {
//      flexDirection: 'row',
//      backgroundColor: Colors.hex_fff,
//      paddingHorizontal: '20%',
//      paddingLeft: '5%',
//      fontFamily: fontType.Proxima_reg,
//      borderRadius: 20,
//      height: (matrics.screenWidth * 4) / 100,
//      marginBottom: '2%',
//    },
//    searchIcon: {
//      width: 15,
//      height: 15,
//      alignSelf: 'center',
//      marginRight: 10,
//    },
//    input: {
//      flexDirection: 'row',
//      backgroundColor: Colors.hex_fff,
//      fontFamily: fontType.Proxima_reg,
//      fontSize: fontSize.font12,
//      textAlignVertical: 'center',
//      borderRadius: 20,
//      height: (matrics.screenWidth * 4) / 100,
//    },
//    followUpText: {
//      color: Colors.hex_ccc,
//      fontSize: fontSize.font14,
//    },
//    time2: {
//      color: Colors.hex_fff,
//      fontSize: fontSize.font12,
//      fontWeight: 'bold',
//      marginTop: 4,
//    },
//    date: {
//      color: Colors.hex_ccc,
//      fontSize: fontSize.font14,
//      marginTop: 4,
//    },
//  });
 