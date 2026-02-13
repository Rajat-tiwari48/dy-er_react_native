// // BriefsComponent.js
// import React, {useCallback, useEffect, useState} from 'react';
// import {
//   View,
//   FlatList,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   Linking,
//   Alert,
//   Platform,
//   PermissionsAndroid,
//   ToastAndroid,
//   ActivityIndicator,
//   ScrollView,
//   Pressable,
//   RefreshControl,
// } from 'react-native';
// import moment from 'moment';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   colors,
//   fontSize,
//   fontType,
//   Icons,
//   Images,
//   matrics,
//   url,
// } from '../../../../Theme';
// import NotificationView from '../../../../Component/TimelineViews/NotificationView';
// import {getGlobalTimeline} from '../../../../Redux/Actions/UserAction';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDB,
//   getContactInLocalDBWithNumber,
// } from '../../../../LocalDB/ContactDB';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';
// import SuggestionBox from '../../../../Screens/TabScreens/TimelineTab/SuggestionBox';
// import Geolocation, {GeoPosition} from 'react-native-geolocation-service';
// import {formatDateTimeline, normalizePhoneNumber} from '../../../../Utils';
// import CustomImage from '../../../../Component/CustomImage';
// import socket from '../../../../Utils/socket';
// import ProfileImage from '../../../../Component/ProfileImage';

// const BriefsComponent = ({searchText}:any) => {
//   const globalTimelineData = useSelector(
//     (state: any) => state.user.briefTimeline,
//   );
//   const suggestion = useSelector((state: any) => state.user.suggestion);
//   const location = useSelector((state: any) => state.user.locationSuggestion);
//   const [isLoading, setIsLoading] = useState(true);
//   const userData = useSelector((state: any) => state.user.userData);
//   const [refreshing, setRefreshing] = useState(false); // State to track refresh status
//   const dispatch = useDispatch();
//   const navigation: any = useNavigation();
//   const [filteredData, setFilteredData] = useState(globalTimelineData);

//   console.log('searchText', searchText);
//   // console.log('globalTimelineData', JSON.stringify(globalTimelineData));
//   const hasLocation = location && Object.keys(location).length > 0;
//   const hasSuggestion = suggestion && Object.keys(suggestion).length > 0;

//   useEffect(() => {
//     // Initialize an array to hold the updated data
//     let updatedData = globalTimelineData.map((item: any, index: number) => {
//         // Replace the user_name with the full name from the local DB
//         item.currentIndex = index;
//         item.user_name   = getNameforContact(item); // Replace user_name with full name
//         return item;
//     });

//     console.log("updatedData",JSON.stringify(updatedData));
//       // alert(updatedData.length)
//     // Update the filtered data state with the modified globalTimelineData
//     setFilteredData(updatedData);
// }, [globalTimelineData]);

//   useEffect(() => {
//     // Ensure the socket is connected
//     console.log('Connecting to socket...');
//     socket.connect();

//     socket.on('connect', () => {
//       console.log('Socket connected with ID:', socket.id);
//     });

//     socket.on('timelineActivityUpdate', (data) => {
//       console.log('Received timelineActivityUpdate event:', data);
//       // alert("timelineActivityUpdate: " + JSON.stringify(data));
//       dispatch(
//         getGlobalTimeline({
//           page: 1,
//           type: 'global',
//           lat: 0.0,
//           long: 0.0,
//         })
//       );
//     });

//     // Cleanup the socket listener when the component unmounts
//     return () => {
//       console.log('Disconnecting socket...');
//       // socket.off('timelineActivityUpdate'); // Unsubscribe from the event
//       // socket.disconnect();
//     };
//   }, [dispatch]);

//   useFocusEffect(
//     useCallback(() => {
//       // alert("on focuse")
//       // console.log('timelineActivityUpdate',JSON.stringify(globalTimelineData));
//       console.log('1');
//       // dispatch(getGlobalTimeline({page: 1,type:"global"}))
//       getLocation();
//       dispatch(
//         getGlobalTimeline({
//           page: 1,
//           type: 'global',
//           lat: 0.0,
//           long: 0.0,
//         }),
//       );

//       return () => {
//         // When the screen is unfocused, we cleanup the socket listener
//         console.log('Component Unfocused - Cleaning up Socket Events');
//         // socket.off('timelineActivityUpdate');
//       };
//     }, []),
//   );

//   const checkAllNumbersInDB = (data: any) => {
//       const normalizedNumber = normalizePhoneNumber(data);
//       // Only normalize once
//       const numbersToCheck = [
//           normalizedNumber, 
//           `+91${normalizedNumber}`, 
//           `0${normalizedNumber}`
//       ];

//       // Check if any of the numbers exist in the local DB
//       for (const number of numbersToCheck) {
//           if (checkContactInLocalDBNum(number)) {
//               return number;
//           }
//       }

//       return false;
//     };

//     const getNameforContact = (item: any) => {
//       let numbr = checkAllNumbersInDB(item.otherUserDetails.phoneNumber);

//       let data = getContactInLocalDBWithNumber(numbr);

//       if (data != undefined) {
//           if (data.firstName && data.firstName.length > 0) {
//               return data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;
//           }
//           return data.phoneNumber;
//       } else {
//         return item.name === '' || !item.name ? item.otherUserDetails.phoneNumber : item.name;
//       }
//   };

//   useEffect(() => {

//     const hasData =
//       (Array.isArray(globalTimelineData) && globalTimelineData.length > 0) ||
//       (suggestion && typeof suggestion === "object" && Object.keys(suggestion).length > 0) ||
//       (location && typeof location === "object" && Object.keys(location).length > 0);

//     // console.log("✅ Has Data:", hasData);

//     if (hasData) {

//       setIsLoading(false);
//     } else {

//       const timer = setTimeout(() => {
//         // console.log("⏳ Timeout Over! Stopping Loader");
//         setIsLoading(false);
//       }, 2000);

//       return () => clearTimeout(timer);

//     }
//   }, [globalTimelineData, location, suggestion]);

//   useEffect(() => {
//     if (searchText) {
//         const searchTextLower = searchText.toLowerCase();
//         const filtered = globalTimelineData.filter((item: any) => {
//             const firstName = item.otherUserDetails.firstName ? item.otherUserDetails.firstName.toLowerCase() : '';
//             const lastName = item.otherUserDetails.lastName ? item.otherUserDetails.lastName.toLowerCase() : '';
//             const userName = item.user_name ? item.user_name.toLowerCase() : '';  // Check for user_name
//             const phoneNumber = item.otherUserDetails.phoneNumber ? item.otherUserDetails.phoneNumber.toLowerCase() : '';

//             // Check if the searchText matches any of the fields (firstName, lastName, userName, or phoneNumber)
//             return (
//                 firstName.includes(searchTextLower) ||
//                 lastName.includes(searchTextLower) ||
//                 userName.includes(searchTextLower) ||
//                 phoneNumber.includes(searchTextLower)
//             );
//         });

//         setFilteredData(filtered);
//     } else {
//         setFilteredData(globalTimelineData); // Reset if searchText is empty
//     }
// }, [searchText, globalTimelineData]);  // Run when searchText or globalTimelineData changes

//   const getLocation = async () => {
//     const hasPermission = await hasLocationPermission();

//     if (!hasPermission) {
//       return;
//     }

//     Geolocation.getCurrentPosition(
//       position => {
//         // dispatch(getGlobalTimeline({page: 1,lat:position.coords.latitude,long:position.coords.longitude}))
//         console.log('2');
//         dispatch(
//           getGlobalTimeline({
//             page: 1,
//             type: 'locationSuggestion',
//             lat: position.coords.latitude,
//             long: position.coords.longitude,
//             // lat:28.7041,
//             // long:77.1025

//           }),
//         );
//       },
//       error => {},
//       {
//         accuracy: {
//           android: 'high',
//           ios: 'best',
//         },
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 10000,
//         distanceFilter: 0,
//         forceRequestLocation: true,
//         forceLocationManager: false,
//         showLocationDialog: true,
//       },
//     );
//   };

//   const hasPermissionIOS = async () => {
//     const openSetting = () => {
//       Linking.openSettings().catch(() => {
//         Alert.alert('Unable to open settings');
//       });
//     };
//     const status = await Geolocation.requestAuthorization('whenInUse');

//     if (status === 'granted') {
//       return true;
//     }

//     if (status === 'denied') {
//       Alert.alert('Location permission denied');
//     }

//     if (status === 'disabled') {
//       Alert.alert(
//         `Turn on Location Services to allow TelePhone App to determine your location.`,
//         '',
//         [
//           {text: 'Go to Settings', onPress: openSetting},
//           {text: "Don't Use Location", onPress: () => {}},
//         ],
//       );
//     }

//     return false;
//   };

//   const hasLocationPermission = async () => {
//     if (Platform.OS === 'ios') {
//       const hasPermission = await hasPermissionIOS();
//       return hasPermission;
//     }

//     if (Platform.OS === 'android' && Platform.Version < 23) {
//       return true;
//     }

//     const hasPermission = await PermissionsAndroid.check(
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//     );

//     if (hasPermission) {
//       return true;
//     }

//     const status = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//     );

//     if (status === PermissionsAndroid.RESULTS.GRANTED) {
//       return true;
//     }

//     if (status === PermissionsAndroid.RESULTS.DENIED) {
//       ToastAndroid.show(
//         'Location permission denied by user.',
//         ToastAndroid.LONG,
//       );
//     } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
//       ToastAndroid.show(
//         'Location permission revoked by user.',
//         ToastAndroid.LONG,
//       );
//     }

//     return false;
//   };

//   const renderBriefItem = ({item}: any) => {
//     switch (item.type) {
//       case 'message':
//         return renderCallNote(item);
//       case 'location':
//         return renderLocationCard(item);
//       case 'contact':
//         return renderContactCard(item);
//       case 'callnote':
//         return renderCallNote(item);
//       case 'statusReply':
//         return renderStatusReply(item);
//       case 'notificationRecieved':
//         return renderNotifyMessage(item)  

//       default:
//         return null;
//     }
//   };

//   // const TimelineMessage = (item:any) => {
//   //   return (
//   //     <View style={styles.container}>
//   //       {/* Message Card */}
//   //       <View style={styles.messageCard}>
//   //         {/* Message Bubble */}
//   //         <View style={styles.messageBubble}>
//   //           <Text style={styles.messageText}>
//   //             Hey 👋,{"\n"}I am in your city.
//   //           </Text>
//   //         </View>

//   //         {/* Call Button */}
//   //         <TouchableOpacity style={styles.callButton}>
//   //           <Image
//   //             source={require("../assets/call_icon.png")} // Replace with actual call icon
//   //             style={styles.callIcon}
//   //           />
//   //           <Text style={styles.callText}>Call</Text>
//   //           <View style={styles.simBadge}>
//   //             <Text style={styles.simText}>2</Text>
//   //           </View>
//   //         </TouchableOpacity>
//   //       </View>

//   //       {/* Timestamp */}
//   //       <Text style={styles.timestamp}>2:34 AM</Text>
//   //     </View>
//   //   );
//   // };

//   const viewDetails = (item: any) => {
//     // Alert.alert("We are working on it.Contact")
//     console.log('itemmm ', JSON.stringify(item));
//     let numb = checkAllNumbersInDB(item.otherUserDetails.phoneNumber);

//     let data = getContactInLocalDBWithNumber(numb);
//     console.log('eventData', item.otherUserDetails.phoneNumber);
//     console.log('data', JSON.stringify(data));

//     if (data != undefined) {
//       navigation.push('CompleteProfile', {
//         key: Date.now().toString(),
//         data: data,
//         comingFrom: 'savedContact',
//         timeline: true,
//       });
//     }else{

//       const updatedUserDetails = {
//         ...item.otherUserDetails,
//         userId: item.otherUserDetails._id, // Add _id as userId
//       };

//       navigation.push('CompleteProfile', {
//         key: Date.now().toString(),
//         data: updatedUserDetails,
//         comingFrom: 'unsaved',
//         timeline: true,
//       });
//     }
//   };

//   const getContactNameFromLocalDB = (item: any) => {
//     // Step 1: Normalize the phone number

//     let numbr = checkAllNumbersInDB( item.otherUserDetails.phoneNumber);

//      let data = getContactInLocalDBWithNumber(numbr);
//     //  console.log('data', JSON.stringify(data));
//      if (data != undefined) {
//        if (data.firstName) {
//          if (data.firstName.length > 0) {
//            if (data.lastName) {
//              return data.firstName + ' ' + data.lastName;
//            } else {
//              return data.firstName;
//            }
//          } else {
//            return data.phoneNumber;
//          }
//        } else {
//          return data.phoneNumber;
//        }
//      } else {
//        return item.name === '' || !item.name ? item.otherUserDetails.phoneNumber : item.name;
//      }
//   };

//   // const renderMessageCard = (item:any) => (
//   //   <TouchableOpacity style={{ flexDirection: 'column' ,}}
//   //   onPress={()=>viewDetails(item)}>
//   //     <View style={{ maxHeight:30 }}>
//   //       <Image source={Icons.shaddow} resizeMode="stretch" style={{ width: '100%', height: '100%' }} />
//   //     </View>
//   //     <View style={[styles.card, styles.messageCard]}>
//   //     <Image source={
//   //               item.otherUserDetails.profile
//   //                 ? {uri: url.ImageURL + item.otherUserDetails.profile}
//   //                 : Images.dummy1
//   //               // Images.dummy1
//   //             } style={styles.profileImage} />
//   //       <View style={styles.cardContent}>
//   //         <View style={styles.headerRow}>
//   //           <Text style={styles.name}>{item.otherUserDetails.firstName}{" "}{item.otherUserDetails.lastName}</Text>
//   //           <Text style={styles.time}>{formatDateTimeline(item.createdAt)}</Text>
//   //         </View>
//   //         <View style={styles.containsContainer}>
//   //         <Text style={styles.containsText}>Contains:</Text>
//   //           <Image source={Icons.locationn} style={styles.icon} />
//   //           </View>
//   //         <Text style={styles.content}>{item.content}</Text>

//   //       </View>
//   //     </View>
//   //   </TouchableOpacity>
//   // );

//   const renderLocationCard = (item: any) => (
//     <TouchableOpacity
//       style={{flexDirection: 'column'}}
//       onPress={() => viewDetails(item)}>
//       <View style={[styles.card, styles.locationCard]}>

//         <Image
//           source={
//             item.otherUserDetails.profile
//               ? {uri: url.ImageURL + item.otherUserDetails.profile}
//               : Images.dummy1
//             // Images.dummy1
//           }
//           style={styles.profileImage}
//         />
//         <View style={styles.cardContent}>
//           <View style={styles.headerRow}>
//             <Text style={styles.name}>{item.user_name}</Text>
//             <Text style={styles.time}>
//               {formatDateTimeline(item.createdAt)}
//             </Text>
//           </View>
//           <View style={styles.containsContainer}>
//             <Text style={styles.containsText}>Contains:</Text>
//             <Image source={Icons.locationn} style={styles.contact_icon} />
//           </View>
//           <Text style={styles.content}>{(item.sender !== userData?.id)?'Location Received':'Location Sent'}</Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
//   const renderContactCard = (item: any) => (

//     <TouchableOpacity
//       style={{flexDirection: 'column'}}
//       onPress={() => viewDetails(item)}>
//       <View style={[styles.card, styles.contactCard]}>
//         <Image
//           source={
//             item.otherUserDetails.profile
//               ? {uri: url.ImageURL + item.otherUserDetails.profile}
//               : Images.dummy1
//             // Images.dummy1
//           }
//           style={styles.profileImage}
//         />
//         <View style={styles.cardContent}>
//           <View style={styles.headerRow}>
//           <Text style={styles.name}>{item.user_name}</Text>
//             <Text style={styles.time}>
//               {formatDateTimeline(item.createdAt)}
//             </Text>
//           </View>
//           <View style={styles.containsContainer}>
//             <Text style={styles.containsText}>Contains:</Text>
//             <Image source={Icons.contactt} style={styles.contact_icon} />
//           </View>

//           <Text style={styles.content}>

//             <Text style={styles.content}>{(item.sender !== userData?.id)?'Contact Received':'Contact Sent'}{": "}</Text>
//             {item.eventData.firstName}
//           </Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

// //   const renderCallNote = (item: any) => (
// //     <TouchableOpacity
// //       style={{flexDirection: 'column'}}
// //       onPress={() => viewDetails(item)}>
// //       <View style={[styles.card, styles.contactCard]}>
// //         <Image
// //           source={
// //             item.otherUserDetails.profile
// //               ? {uri: url.ImageURL + item.otherUserDetails.profile}
// //               : Images.dummy1
// //           }
// //           style={styles.profileImage}
// //         />
// //         <View style={styles.cardContent}>
// //           <View style={styles.headerRow}>
// //           <Text style={styles.name}>{item.user_name}</Text>

// //             {/* Date and Counter Container */}
// //             <View style={styles.timeContainer}>
// //               <Text style={styles.time}>
// //                 {formatDateTimeline(item.createdAt)}
// //               </Text>
// //             </View>
// //           </View>

// //           <View style={styles.containsContainer}>
// //             <Text style={styles.containsText}>Contains:</Text>
// //             <Image
// //               source={Icons.message}
// //               style={styles.icon}
// //               tintColor={colors.baseBlack}
// //             />
// //             <View style={{flex: 1}} />
// //             {item.pendingMessages && item.pendingMessages > 0 ? (
// //               <Text style={styles.circularCounter}>{item.pendingMessages}</Text>
// //             ) : null}
// //           </View>

// //           <Text style={styles.content} numberOfLines={2}>
// //             {item.eventData.callnote}
// //           </Text>

// //           {item.sender !== userData?.userId &&
// //           item.eventData?.type === 'save' ? (
// //             <View >
// //               {/* <Image source={Icons.bookmark} style={styles.icon2} />
// //               <Text style={[styles.content2, {marginLeft: '2%'}]}>
// //                 Saved for Me
// //               </Text> */}
// //             </View>
// //           ) : item.sender == userData?.id ? (
// //             <>
// //               {item.seen ? (
// //                 <Image source={Icons.doubletick} style={styles.icon2} />
// //               ) : (
// //                 <Image source={Icons.tick} style={styles.icon2} />
// //               )}
// //             </>
// //           ) : null}
// //         </View>
// //       </View>
// //     </TouchableOpacity>
// //   );

//  const renderCallNote = ( item : any) => {
//   // Logic to determine if we show the green dot (online status)
//   const isOnline = false; // You can link this to real data later

//   return (
//     <TouchableOpacity
//       style={styles.itemContainer} // Updated style
//       onPress={() => viewDetails(item)}>

//       {/* LEFT: Profile Image */}
//       <View style={styles.avatarContainer}>
//         <Image
//           source={
//            item.otherUserDetails.profile
//                ? {uri: url.ImageURL + item.otherUserDetails.profile}
//               : Images.dummy1
//           }
//           style={styles.avatar}
//         />
//         {/* Green Online Dot */}
//         {isOnline && <View style={styles.onlineDot} />}
//       </View>

//       {/* MIDDLE: Name and Message */}
//       <View style={styles.textContainer}>
//         <Text style={styles.nameText} numberOfLines={1}>
//           {item.user_name}
//         </Text>
//         <Text style={styles.msgText} numberOfLines={1}>
//           {item.eventData.callnote || "Sent a message"}
//         </Text>
//       </View>

//       {/* RIGHT: Time and Badge */}
//       <View style={styles.metaContainer}>
//         <Text style={styles.dateText}>
//             {/* You might need to adjust formatDateTimeline to return "Today", "Yesterday" */}
//             {formatDateTimeline(item.createdAt)} 
//         </Text>

//         {/* Badge Counter */}
//         {item.pendingMessages && item.pendingMessages > 0 ? (
//           <View style={styles.badgeContainer}>
//             <Text style={styles.badgeText}>{item.pendingMessages}</Text>
//           </View>
//         ) : null}
//       </View>
//     </TouchableOpacity>
//   );
// };

// const renderNotifyMessage = (item: any) => (
//     <TouchableOpacity
//       style={{flexDirection: 'column'}}
//       onPress={() => viewDetails(item)}>
//       <View style={[styles.card, styles.contactCard]}>
//         <Image
//           source={
//             item.otherUserDetails.profile
//               ? {uri: url.ImageURL + item.otherUserDetails.profile}
//               : Images.dummy1
//           }
//           style={styles.profileImage}
//         />
//         <View style={styles.cardContent}>
//           <View style={styles.headerRow}>
//              <Text style={styles.name}>{item.user_name}</Text>

//             {/* Date and Counter Container */}
//             <View style={styles.timeContainer}>
//               <Text style={styles.time}>
//                 {formatDateTimeline(item.createdAt)}
//               </Text>
//             </View>
//           </View>

//           <View style={styles.containsContainer}>
//             <Text style={styles.containsText}>Contains:</Text>
//             <Image
//               source={Icons.wave}
//               style={styles.icon}
//               tintColor={colors.baseBlack}
//             />
//             <View style={{flex: 1}} />
//             {item.pendingMessages && item.pendingMessages > 0 ? (
//               <Text style={styles.circularCounter}>{item.pendingMessages}</Text>
//             ) : null}
//           </View>

//           <Text style={styles.content} numberOfLines={2}>
//           Hey 👋, I am in your city.
//           </Text>

//           {item.sender !== userData?.userId &&
//           item.eventData?.type === 'save' ? (
//             <View >
//               {/* <Image source={Icons.bookmark} style={styles.icon2} />
//               <Text style={[styles.content2, {marginLeft: '2%'}]}>
//                 Saved for Me
//               </Text> */}
//             </View>
//           ) : item.sender == userData?.id ? (
//             <>
//               {item.seen ? (
//                 <Image source={Icons.doubletick} style={styles.icon2} />
//               ) : (
//                 <Image source={Icons.tick} style={styles.icon2} />
//               )}
//             </>
//           ) : null}
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const getProfileImageUri = (item:any) => {
//     if (item?.statusInfo?.thumbnail) {
//       return url.ImageURL + item.statusInfo.thumbnail; // Use thumbnail if available
//     } else if (item?.statusInfo?.content) {
//       if (item.statusInfo.content.endsWith(".mp4")) {
//         return Icons.broken; // Use local fallback if it's a video
//       }
//       return url.ImageURL + item.statusInfo.content; // Use content if it's an image
//     } else {
//       return Icons.broken; // Final fallback if both are missing
//     }
//   };

//   const renderStatusReply = (item: any) => (
//     <TouchableOpacity
//       style={{flexDirection: 'column'}}
//       onPress={() => viewDetails(item)}>
//       <View style={[styles.card, styles.contactCard]}>
//         <View style={styles.cardContent}>
//           <View style={styles.headerRow}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginBottom: '4%',
//               }}>
//               <Image
//                 source={
//                   item.otherUserDetails.profile
//                     ? {uri: url.ImageURL + item.otherUserDetails.profile}
//                     : Images.dummy1
//                 }
//                 style={styles.profileImage}
//               />
//               <View style={{marginLeft:'5%'}}>
//               <Text style={[styles.name, {marginLeft: '5%'}]}>
//                 {getContactNameFromLocalDB(item)}
//               </Text>
//               <View style={[styles.containsContainer,{paddingLeft:'5%',paddingTop:'3%'}]}>
//                   <Text style={styles.containsText}>Contains:</Text>
//                   <Image source={Icons.status_icon} style={styles.status_icon} 
//                   tintColor={Colors.hex_4d4d4d} />
//               </View>
//               </View>
//             </View>

//             {/* Date and Counter Container */}
//             <View style={styles.timeContainer}>
//               <Text style={styles.time}>
//                 {formatDateTimeline(item.createdAt)}
//               </Text>
//             </View>

//           </View>

//           <TouchableOpacity
//             style={styles.cardBackground}
//             onPress={() => {
//               viewDetails(item);
//             }}>
//             <View style={{flex: 1}}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignContent: 'center',
//                   padding: '2%',

//                 }}>
//                 <CustomImage
//                   source={Icons.forward}
//                   style={styles.reply_icon}
//                   tintColor={Colors.hex_a6a6a6}
//                 />
//                 <Text style={styles.reply_text}>{'Reply'}</Text>
//               </View>
//               <Text style={[styles.content,{paddingLeft:'5%',paddingBottom:'4%'}]} numberOfLines={2}>{item.eventData.callnote}</Text>
//             </View>
//             <View style={{flexDirection: 'column'}}>
//               <ProfileImage
//                 source={typeof getProfileImageUri(item) === "string" ? { uri: getProfileImageUri(item) } : getProfileImageUri(item)}
//                 profileViewExt={styles.profileViewExt}
//                 profileImageExt={styles.profileImageExt}
//               />
//               <Text
//                 style={{
//                   color: Colors.hex_a6a6a6,
//                   fontSize: fontSize.font12,
//                   fontFamily: fontType.NunitoRegular,
//                   alignSelf:'center'
//                 }}>
//                 {'Status'}
//               </Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//    const emptyList = () => {
//       return (
//         <View
//           style={{
//             height: (matrics.screenAverage * 50) / 100,
//             alignItems: 'center',
//             justifyContent:'center'
//           }}>
//           <Text style={styles.reminderText2}>No Brief found</Text>
//         </View>
//       );
//     };

//   const onRefresh = () => {
//     setRefreshing(true);

//     // Simulate an API call or data update
//     setTimeout(() => {
//       // Refresh data here (e.g., fetch new data from API)
//       dispatch(
//         getGlobalTimeline({
//           page: 1,
//           type: 'global',
//           lat: 0.0,
//           long: 0.0,
//         }),
//       );
//       setRefreshing(false); // End the refreshing animation
//     }); // Simulated delay
//   };

//   return (
//     <ScrollView
//       refreshControl={
//         <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//       }
//       showsVerticalScrollIndicator={false}>
//       {/* Loader */}
//       {isLoading ? (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color={colors.baseBlack} />
//         </View>
//       ) : (
//         <>
//           {!hasLocation && hasSuggestion && (
//             <View
//               style={{
//                 borderRadius: 20,
//                 // marginTop: '7%',
//                 // marginHorizontal: (matrics.screenAverage * 2.5) / 100,
//               }}>
//               {/* <View style={styles.topBlankView}>
//                 <Pressable style={styles.callNoteInfoView}>
//                   <CustomImage
//                     source={Icons.magicsearch}
//                     style={styles.resendIcon2}
//                   />
//                   <Text style={styles.callNoteText}>
//                     Suggested Contact by Magic Search
//                   </Text>
//                 </Pressable>
//               </View> */}
//             </View>
//           )}
//           {/* {(hasLocation || hasSuggestion) && (
//             <View style={styles.notificationBox}>
//               {hasLocation ? (
//                 <NotificationView type="global" item={location} />
//               ) : (
//                 <>
//                   <SuggestionBox />
//                 </>
//               )}
//             </View>
//           )} */}

//           {/* List view */}
//           <FlatList
//             data={filteredData}
//             // style={{marginBottom: '30%'}}
//             keyExtractor={item => item._id.toString()}
//             renderItem={renderBriefItem}
//             extraData={globalTimelineData}
//             scrollEnabled={false}
//             ListEmptyComponent={emptyList}
//             contentContainerStyle={{paddingBottom: 1}}
//           />
//         </>
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 15,
//     paddingHorizontal: 20,
//     borderBottomWidth: 0.5,
//     borderBottomColor: Colors.hex_f0f0f0, // Light separator line
//     backgroundColor: Colors.hex_fff,
//   },

//   // LEFT: AVATAR
//   avatarContainer: {
//     position: 'relative',
//     marginRight: 15,
//   },
//   avatar: {
//     width: 50,
//     height: 50,
//     borderRadius: 16, // Squircle shape like screenshot
//     backgroundColor: Colors.hex_eee,
//   },
//   onlineDot: {
//     position: 'absolute',
//     top: -2,
//     right: -2,
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     backgroundColor: Colors.hex_2ecc71, // Green color
//     borderWidth: 2,
//     borderColor: Colors.hex_fff,
//   },

//   // MIDDLE: TEXT
//   textContainer: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   nameText: {
//     fontSize: fontSize.font16,
//     fontWeight: 'bold',
//     color: Colors.hex_000,
//     marginBottom: 4,
//     fontFamily: fontType.NunitoBold,
//   },
//   msgText: {
//     fontSize: fontSize.font14,
//     color: Colors.hex_888,
//     fontFamily: fontType.NunitoRegular,
//   },

//   // RIGHT: META DATA
//   metaContainer: {
//     alignItems: 'flex-end',
//     justifyContent: 'flex-start',
//     marginLeft: 10,
//   },
//   dateText: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_aaa,
//     marginBottom: 8,
//     fontFamily: fontType.NunitoRegular,
//   },
//   badgeContainer: {
//     backgroundColor: Colors.hex_333, // Dark badge like screenshot
//     borderRadius: 10,
//     minWidth: 20,
//     height: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 5,
//   },
//   badgeText: {
//     color: Colors.hex_fff,
//     fontSize: fontSize.font11,
//     fontWeight: 'bold',
//   },
//   loaderContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   cardBackground: {
//     flexDirection: 'row',
//     borderColor:colors.gray,
//     borderWidth:0.2,
//     padding:"2%",
//     borderRadius: (matrics.screenAverage * 2) / 100,
//   },
//   topBlankView: {},
//   callNoteInfoView: {
//     flexDirection: 'row',
//     marginHorizontal: (matrics.screenWidth * 6) / 100,
//     alignItems: 'center',
//   },
//   reply_text: {
//     color: Colors.hex_a6a6a6,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoBold,

//   },
//   reminderText2: {
//     fontSize: fontSize.font12,
//     color: Colors.hex_a0a0a0, 
//     fontFamily: fontType.NunitoRegular,
//   },
//   reply_icon: {
//     height: (matrics.screenAverage * 2.5) / 100,
//     width: (matrics.screenAverage * 2.5) / 100,
//     marginHorizontal: (matrics.screenAverage * 2) / 100,
//     marginRight:(matrics.screenAverage * 1) / 100,
//   },
//   profileViewExt: {
//     height: (matrics.screenAverage * 4) / 100,
//     width: (matrics.screenAverage * 6) / 100,
//   },
//   profileImageExt: {
//     height: (matrics.screenAverage * 6) / 100,
//     width: (matrics.screenAverage * 6) / 100,
//   },
//   reply: {
//     color: colors.pureBlack,
//     fontSize: fontSize.font16,
//     fontFamily: fontType.NunitoSemiBold,
//     marginLeft: '10%',
//     marginRight: '2%',
//     marginTop: '1%',
//     marginBottom: '5%',
//     flex: 1,
//   },
//   saveView: {
//     flexDirection: 'row',
//     paddingVertical: 4,
//     alignItems: 'flex-end',
//     marginTop: '3%',
//     alignSelf: 'flex-end',
//     alignContent:'center'
//   },
//   containsContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 5,
//     marginVertical: '3%',
//   },
//   counterText: {
//     color: Colors.hex_fff,
//     fontSize: fontSize.font12,
//     padding: 20,
//     borderRadius: 20, // half of width and height for a perfect circle
//     backgroundColor: colors.baseBlack, // Tomato color (or any color of choice)
//   },
//   timeContainer: {
//     alignItems: 'center',
//   },
//   resendIcon2: {
//     width: (matrics.screenAverage * 2.2) / 100,
//     aspectRatio: 1 / 1,
//   },
//   callNoteText: {
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoBold,
//     color: colors.dimBlack,
//     marginLeft: (matrics.screenAverage * 1.5) / 100,
//   },
//   containsText: {
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: 'bold',
//     color: Colors.hex_666,
//     marginRight: 5,
//   },
//   icon: {
//     width: 15,
//     height: 15,
//     marginLeft: '3%',
//   },
//   contact_icon: {
//     width: 12,
//     height: 12,
//     marginLeft: '3%',
//   },
//   status_icon: {
//     width: 15,
//     height: 15,
//     marginLeft: '3%',
//   },
//   icon2: {
//     width: (matrics.screenAverage * 1.8) / 100,
//     height: (matrics.screenAverage * 1.8) / 100,
//     alignItems: 'flex-end',
//     marginTop: '3%',
//     alignSelf: 'flex-end',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: '10%',
//     marginHorizontal: '10%',
//   },
//   tab: {
//     padding: 10,
//     marginHorizontal: 10,
//   },
//   notificationBox: {
//     marginTop: '3%',
//     marginHorizontal: 10,
//     marginBottom: 15,
//     height: 160,
//     justifyContent: 'center',
//   },
//   notificationText: {
//     color: Colors.hex_a0a0a0,
//     fontSize: fontSize.font16,
//     textAlign: 'center',
//   },
//   activeTab: {
//     borderBottomWidth: 2,
//     borderBottomColor: 'black',
//   },
//   tabText: {
//     fontSize: fontSize.font18,
//     color: colors.baseBlack,
//   },
//   circularCounter: {
//     width: 20, // Set width and height to the same value to make it a circle
//     height: 20,
//     marginRight: '4%',
//     borderRadius: 10, // Half of width and height for a perfect circle
//     backgroundColor: Colors.hex_000, // Dark black background color
//     color: Colors.hex_fff, // White text color
//     textAlign: 'center',
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: 'bold',
//     lineHeight: 20, // Center the text vertically
//   },
//   activeTabText: {
//     color: 'black',
//     fontWeight: 'bold',
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginRight: '5%',
//     alignItems: 'center',
//   },
//   card: {
//     flexDirection: 'row',
//     padding: '5%',
//     // paddingTop: '2%',
//     borderRadius: 25,
//     backgroundColor: Colors.hex_f8f8f8,
//   },
//   messageCard: {
//     marginHorizontal: '5%',
//         // marginVertical: '2%',
//     marginBottom: 10
//   },
//   locationCard: {
//     marginHorizontal: '5%',
//     // marginVertical: '2%',
//     marginBottom: 10
//   },
//   contactCard: {
//     marginHorizontal: '5%',
//     marginVertical: '2%',
//   },
//   profileImage: {
//     width: 50,
//     height: 50,
//     borderRadius: 20,
//     marginTop: '4%',
//   },
//   cardContent: {
//     marginLeft: '5%',
//     flex: 1,
//     marginTop: '2%',
//   },
//   name: {
//     fontWeight: '700',
//     marginTop: '2%',
//     fontSize: fontSize.font14,
//     color: colors.pureBlack,
//     fontFamily: fontType.NunitoSemiBold,
//   },
//   content: {
//     fontSize: fontSize.font14,
//     color: colors.dimBlack,
//     fontFamily: fontType.NunitoRegular,
//     marginTop: '2%',
//   },
//   content2: {
//     fontSize: fontSize.font10,
//     color: colors.dimBlack,
//     fontFamily: fontType.NunitoBold,

//   },
//   time: {
//     color: 'gray',
//     fontSize: fontSize.font10,
//     fontFamily: fontType.NunitoRegular,
//   },
// });

// export default BriefsComponent;
// BriefsComponent.js
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
  PermissionsAndroid,
  ToastAndroid,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  colors,
  fontSize,
  fontType,
  Icons,
  Images,
  matrics,
  url,
} from '../../../../Theme';
import {getGlobalTimeline} from '../../../../Redux/Actions/UserAction';
import {
  checkContactInLocalDBNum,
  getContactInLocalDBWithNumber,
} from '../../../../LocalDB/ContactDB';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import {formatDateTimeline, normalizePhoneNumber} from '../../../../Utils';
import socket from '../../../../Utils/socket';
import CustomImage from '../../../../Component/CustomImage';
import Colors from "../../../../Theme/Colors";

const BriefsComponent = ({searchText}: any) => {
  const globalTimelineData = useSelector(
    (state: any) => state.user.briefTimeline,
  );
  const suggestion = useSelector((state: any) => state.user.suggestion);
  const location = useSelector((state: any) => state.user.locationSuggestion);
  const [isLoading, setIsLoading] = useState(true);
  const userData = useSelector((state: any) => state.user.userData);
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [filteredData, setFilteredData] = useState(globalTimelineData);

  const hasLocation = location && Object.keys(location).length > 0;
  const hasSuggestion = suggestion && Object.keys(suggestion).length > 0;

  // --- 1. DATA PROCESSING ---
  useEffect(() => {
    let updatedData = globalTimelineData.map((item: any, index: number) => {
      item.currentIndex = index;
      item.user_name = getNameforContact(item);
      return item;
    });
    setFilteredData(updatedData);
  }, [globalTimelineData]);

  // --- 2. SOCKETS & UPDATES ---
  useEffect(() => {
    if(!socket.connected) socket.connect();

    const handleUpdate = (data: any) => {
      console.log('Received timelineActivityUpdate:', data);
      dispatch(
        getGlobalTimeline({
          page: 1,
          type: 'global',
          lat: 0.0,
          long: 0.0,
        }),
      );
    };

    socket.on('timelineActivityUpdate', handleUpdate);

    // Cleanup
    return () => {
      socket.off('timelineActivityUpdate', handleUpdate);
    };
  }, [dispatch]);

  // --- 3. FOCUS EFFECT & PERMISSIONS ---
  useFocusEffect(
    useCallback(() => {
      getLocation();
      dispatch(
        getGlobalTimeline({
          page: 1,
          type: 'global',
          lat: 0.0,
          long: 0.0,
        }),
      );
    }, []),
  );

  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    const numbersToCheck = [
      normalizedNumber,
      `+91${normalizedNumber}`,
      `0${normalizedNumber}`,
    ];
    for (const number of numbersToCheck) {
      if (checkContactInLocalDBNum(number)) {
        return number;
      }
    }
    return false;
  };

  const getNameforContact = (item: any) => {
    let numbr = checkAllNumbersInDB(item.otherUserDetails.phoneNumber);

    let data = getContactInLocalDBWithNumber(numbr);
    if (data != undefined) {
      if (data.firstName && data.firstName.length > 0) {
        return data.lastName
          ? `${data.firstName} ${data.lastName}`
          : data.firstName;
      }
      return data.phoneNumber;
    } else {
      return item.name === '' || !item.name
        ? item.otherUserDetails.phoneNumber
        : item.name;
    }
  };

  // --- 4. LOADING STATE ---
  useEffect(() => {
    const hasData =
      (Array.isArray(globalTimelineData) && globalTimelineData.length > 0) ||
      (suggestion && Object.keys(suggestion).length > 0) ||
      (location && Object.keys(location).length > 0);

    if (hasData) {
      setIsLoading(false);
    } else {
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [globalTimelineData, location, suggestion]);

  // --- 5. SEARCH FILTER ---
  useEffect(() => {
    if (searchText) {
      const searchTextLower = searchText.toLowerCase();
      const filtered = globalTimelineData.filter((item: any) => {
        const firstName = item.otherUserDetails.firstName?.toLowerCase() || '';
        const lastName = item.otherUserDetails.lastName?.toLowerCase() || '';
        const userName = item.user_name?.toLowerCase() || '';
        const phoneNumber = item.otherUserDetails.phoneNumber?.toLowerCase() || '';
        return (
          firstName.includes(searchTextLower) ||
          lastName.includes(searchTextLower) ||
          userName.includes(searchTextLower) ||
          phoneNumber.includes(searchTextLower)
        );
      });
      setFilteredData(filtered);
    } else {
      setFilteredData(globalTimelineData);
    }
  }, [searchText, globalTimelineData]);

  // --- 6. LOCATION PERMISSIONS ---
  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();
    if (!hasPermission) return;

    Geolocation.getCurrentPosition(
      position => {
        dispatch(
          getGlobalTimeline({
            page: 1,
            type: 'locationSuggestion',
            lat: position.coords.latitude,
            long: position.coords.longitude,
          }),
        );
      },
      error => {},
      {
        accuracy: {android: 'high', ios: 'best'},
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        showLocationDialog: true,
      },
    );
  };

  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const status = await Geolocation.requestAuthorization('whenInUse');
      return status === 'granted';
    }
    if (Platform.OS === 'android' && Platform.Version < 23) return true;

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    if (hasPermission) return true;

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return status === PermissionsAndroid.RESULTS.GRANTED;
  };

  // --- 7. NAVIGATION ---
  const viewDetails = (item: any) => {
    console.log('viewDetails item:', item);
    let numb = checkAllNumbersInDB(item.otherUserDetails.phoneNumber);
    let data = getContactInLocalDBWithNumber(numb);

    if (data != undefined) {
      navigation.push('CompleteProfile', {
        key: Date.now().toString(),
        data: data,
        comingFrom: 'savedContact',
        timeline: true,
      });
    } else {
      const updatedUserDetails = {
        ...item.otherUserDetails,
        userId: item.otherUserDetails._id,
      };
      navigation.push('CompleteProfile', {
        key: Date.now().toString(),
        data: updatedUserDetails,
        comingFrom: 'unsaved',
        timeline: true,
      });
    }
  };
  // console.log('otherUserDetails:', globalTimelineData);

  // --- 8. HELPER: GENERIC ROW RENDERER ---
  // This function creates the uniform "Chat List" look for ALL item types
  const renderGenericRow = (item: any, subtitle: string | React.ReactNode, icon?: any) => {
    // Determine Online Status (Hardcoded or based on data)
    const isOnline = false; // Logic can be added here
    // console.log('Rendering item:', item);

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => viewDetails(item)}
        activeOpacity={0.7}
      >
        {/* LEFT: Avatar */}
        <View style={styles.avatarContainer}>
            <Image
            source={
                item.otherUserDetails.profile
                ? {uri: url.ImageURL + item.otherUserDetails.profile}
                : Images.dummy1
            }
            style={styles.avatar}
            resizeMode="cover"
            />
            {isOnline && <View style={styles.onlineDot} />}
        </View>

        {/* MIDDLE: Name & Subtitle */}
        <View style={styles.textContainer}>
            <Text style={styles.nameText} numberOfLines={1}>
                {item.user_name}
            </Text>

            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                {/* Optional Small Icon for Location/Contact types */}
                {icon && (
                    <Image 
                        source={icon} 
                        style={styles.smallIcon} 
                        resizeMode="contain" 
                        tintColor={Colors.hex_888}
                    />
                )}
                <Text style={styles.msgText} numberOfLines={1}>
                    {subtitle}
                </Text>
            </View>
        </View>

        {/* RIGHT: Time & Badge */}
        <View style={styles.metaContainer}>
            <Text style={styles.dateText}>
                {formatDateTimeline(item.createdAt)}
            </Text>

            {item.pendingMessages && item.pendingMessages > 0 ? (
                <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{item.pendingMessages}</Text>
                </View>
            ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  // --- 9. RENDERERS FOR SPECIFIC TYPES ---
  // All map to renderGenericRow for consistency

  const renderCallNote = (item: any) => {
    // Default message type
    return renderGenericRow(item, item.eventData.callnote || "No message content");
  };

  const renderLocationCard = (item: any) => {
    const isReceived = item.sender !== userData?.id;
    const text = isReceived ? 'Location Received' : 'Location Sent';
    return renderGenericRow(item, text, Icons.locationBlack); // Pass location icon
  };

  const renderContactCard = (item: any) => {
    const isReceived = item.sender !== userData?.id;
    const text = isReceived ? `Contact Received: ${item.eventData.firstName}` : `Contact Sent: ${item.eventData.firstName}`;
    return renderGenericRow(item, text, Icons.user); // Pass user icon
  };

  const renderStatusReply = (item: any) => {
    const text = `Status Reply: ${item.eventData.callnote || ''}`;
    return renderGenericRow(item, text, Icons.status_icon);
  };

  const renderNotifyMessage = (item: any) => {
     return renderGenericRow(item, "Hey 👋, I am in your city.");
  };

  const renderBriefItem = ({item}: any) => {
    switch (item.type) {
      case 'message': return renderCallNote(item);
      case 'location': return renderLocationCard(item);
      case 'contact': return renderContactCard(item);
      case 'callnote': return renderCallNote(item);
      case 'statusReply': return renderStatusReply(item);
      case 'notificationRecieved': return renderNotifyMessage(item);
      default: return null;
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    dispatch(getGlobalTimeline({ page: 1, type: 'global', lat: 0.0, long: 0.0 }));
    setTimeout(() => setRefreshing(false), 1000);
  };

  const emptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No Brief found</Text>
    </View>
  );

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
      style={{flex: 1, backgroundColor: Colors.hex_fff}}
    >
      {isLoading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={colors.baseBlack} />
        </View>
      ) : (
        <>
          {/* Location/Suggestion Boxes can remain if you want, or hide them to match SS exactly */}
           {/* {!hasLocation && hasSuggestion && <View style={{height: 10}} />}  */}

          <FlatList
            data={filteredData}
            keyExtractor={item => item._id.toString()}
            renderItem={renderBriefItem}
            extraData={globalTimelineData}
            scrollEnabled={false}
            ListEmptyComponent={emptyList}
          />
        </>
      )}
    </ScrollView>
  );
};

// --- 10. STYLES MATCHING THE SCREENSHOT ---
const styles = StyleSheet.create({
  // Main List Item Row
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: Colors.hex_fff,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.hex_f0f0f0, // Very light separator
  },

  // Avatar Styling
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18, // "Squircle" shape from screenshot
    backgroundColor: Colors.hex_EEEEEE,
  },
  onlineDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.hex_2ecc71, // Green dot
    borderWidth: 2,
    borderColor: Colors.white,
  },

  // Text Content
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 10,
  },
  nameText: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold, // or 'System' fontWeight: '700'
    color: Colors.pureBlack,
    marginBottom: 4,
  },
  msgText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_888888, // Grey subtitle
    flex: 1,
  },
  smallIcon: {
      width: 14,
      height: 14,
      marginRight: 4,
      tintColor: Colors.hex_888888
  },

  // Meta Data (Time & Badge)
  metaContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 40, // Height helps space Time top and Badge bottom
  },
  dateText: {
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_AAAAAA, // Light grey for time
  },
  badgeContainer: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.hex_222222, // Dark black/grey badge
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginTop: 4,
  },
  badgeText: {
    color: Colors.white,
    fontSize: fontSize.font10,
    fontWeight: 'bold',
  },

  // Utility Styles
  loaderContainer: {
    height: matrics.screenHeight * 0.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    height: matrics.screenHeight * 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: fontSize.font14,
    color: Colors.hex_a0a0a0,
    fontFamily: fontType.NunitoRegular,
  },
});

export default BriefsComponent;
