import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";
// import React, {useEffect, useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ScrollView,
//   SafeAreaView,
//   TouchableOpacity,
//   StatusBar,
//   Linking,
//   ActivityIndicator,
//   Platform,
//   Alert,
//   NativeModules,
//   BackHandler,
//   TextInput,
//   Keyboard,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import FeatherIcon from 'react-native-vector-icons/Feather';
// import ImageCropPicker from 'react-native-image-crop-picker'; // From your imports

// // --- Your Project Imports ---
// import {
//   addFavourite,
//   editProfile,
//   getProfileTimeline,
//   updateLoaderStatus,
//   updateSwitchProfile,
// } from '../../../../Redux/Actions/UserAction'; 
// import { getDisplayName, normalizePhoneNumber, showMessage } from '../../../../Utils'; 
// import {
//   addContactToDB,
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../../../LocalDB/ContactDB';
// import {
//   GET_USER_DETAIL_SUCCESS,
//   SET_CONTACTS,
//   UPDATE_PROFILE_NUMBER,
// } from '../../../../Redux/Constants';
// import { url, colors, matrics, Images } from '../../../../Theme'; 
// import socket from '../../../../Utils/socket'; 
// import { GLOBAL_VARIABLE } from '../../../../Navigation/StackNavigator'; 

// const SavedContactProfile = (props) => {
//   const {navigation} = props;
//   const {data, timeline, comingFrom} = props.route.params;
  
//   const dispatch = useDispatch();
//   const contactData = useSelector((state) => state.deviceData.contactData);
//   const profileDetail = useSelector((state) => state.user.profileDetail);
//   const userData = useSelector((state) => state.user.userData);

//   // --- State from Old Code ---
//   const [data2, setData2] = useState(data);
//   const [activeIndex, setActiveIndex] = useState(timeline ? 1 : 0);
//   const [isEditable, setEditable] = useState(false);
//   const [isSaved, setSaved] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [username, setUsername] = useState(data?.firstName + ' ' + (data?.lastName || ''));
//   const [comingFromState, setComingFromState] = useState(comingFrom);
//   const [designation, setDesignation] = useState(data?.designation);
//   const [company, setCompany] = useState(data?.company);
//   const [profile, setProfile] = useState(data?.profile ? url.ImageURL + data?.profile : null);
//   const [updatetext, setUpdatetext] = useState("");
  
//   const usernameRef = useRef(null);

//   // --- Effect: Initialization ---
//   useEffect(() => {
//     if (comingFrom === 'scanner') {
//       setUsername(getNameforContact(data));
//     } else {
//       setUsername(getDisplayName(data2));
//     }
  
//     if (!socket.connected) socket.connect();
//     dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});

//     if (GLOBAL_VARIABLE) {
//       setSaved(true);
//       if (comingFrom === "savedContact" && data.userId) {
//         dispatch(getProfileTimeline({ userId: data.userId }));
//       }
//     } else {
//       if (checkAllNumbersInDB(data)) {
//         setSaved(true);
//         if (comingFrom === "oldfriend") {
//           setComingFromState("savedContact");
//         }
//       } else {
//         setSaved(false);
//       }
//     }
//   }, []);

//   // --- Effect: Back Handler ---
//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
//       handleBackPress();
//       return true;
//     });
//     return () => backHandler.remove();
//   }, [updatetext]); // Added updatetext dependency

//   useEffect(() => {
//     if (isEditable && usernameRef.current) usernameRef.current.focus();
//   }, [isEditable]);

//   // --- Logic Functions ---

//   const handleBackPress = () => {
//     if (comingFrom === "recentscreen" && props.route.params?.onGoBack) {
//       props.route.params.onGoBack(updatetext);
//     }
//     navigation.goBack();
//   };

//   const getNameforContact = (item) => {
//     let numbr = checkAllNumbersInDB2(item.phoneNumber);
//     let localData = getContactInLocalDBWithNumber(numbr);
//     if (localData != undefined) {
//       if (localData.firstName && localData.firstName.length > 0) {
//         return localData.firstName + ' ' + (localData.lastName || '');
//       }
//       return localData.phoneNumber;
//     }
//     return item.firstName + ' ' + item.lastName;
//   };

//   const checkAllNumbersInDB2 = (dataNum) => {
//     const normalizedNumber = normalizePhoneNumber(dataNum);
//     if (checkContactInLocalDBNum(normalizedNumber)) return normalizedNumber;
//     if (checkContactInLocalDBNum(+91${normalizedNumber})) return +91${normalizedNumber};
//     if (checkContactInLocalDBNum(0${normalizedNumber})) return 0${normalizedNumber};
//     return false;
//   };

//   const checkAllNumbersInDB = (itemData) => {
//     let alternateNumberArray = [];
//     if (typeof itemData.alternateNumber === 'string') {
//       try {
//         const parsed = JSON.parse(itemData.alternateNumber);
//         alternateNumberArray = Array.isArray(parsed) ? parsed : [itemData.alternateNumber];
//       } catch (error) {
//         alternateNumberArray = [itemData.alternateNumber];
//       }
//     } else if (Array.isArray(itemData.alternateNumber)) {
//       alternateNumberArray = itemData.alternateNumber;
//     }
//     alternateNumberArray.push(itemData.phoneNumber);

//     for (const number of alternateNumberArray) {
//       if (!number) continue;
//       const normalizedNumber = normalizePhoneNumber(number);
//       if (checkContactInLocalDBNum(normalizedNumber) || 
//           checkContactInLocalDBNum(+91${normalizedNumber}) || 
//           checkContactInLocalDBNum(0${normalizedNumber})) {
//         return true;
//       }
//     }
//     return false;
//   };

//   const updateContact = async (recordID, rawID, newDisplayName, phoneNumbers, myData) => {
//     try {
//       const response = await new Promise((resolve, reject) => {
//         NativeModules.CallModule.updateContact(
//           recordID, rawID, newDisplayName, phoneNumbers, myData,
//           (success) => resolve(success),
//           (error) => reject(error),
//         );
//       });
//       console.log(response);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const createContact = async (newDisplayName, phoneNumbers, newContact) => {
//       try {
//         const response = await new Promise((resolve, reject) => {
//           NativeModules.CallModule.createContact(
//             newDisplayName, phoneNumbers, newContact,
//             (success) => resolve(success),
//             (error) => reject(error),
//           );
//         });
//         console.log("Contact added: " + response);
//       } catch (error) {
//         console.error(error);
//       }
//   };

//   // --- Interactions ---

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

//   const onSaveChanges = () => {
//     // Logic from your provided code
//     if (comingFrom !== 'myContact') {
//       setLoading(true);
//       let myData = {...data2};
//       myData.firstName = username;
//       myData.lastName = ''; // Simplified as per your code
//       myData.alternateNumber = JSON.stringify(data2?.alternateNumber);

//       updateContact(data2.recordID, data2.rawContactId, username, data2?.alternateNumber, myData)
//         .then(response => {
//           setUpdatetext("update text");
//           setData2(myData);
//           setEditable(false);
//           dispatch({type: UPDATE_PROFILE_NUMBER, data: myData});
//           showMessage('Contact Updated');
//           setLoading(false);
//         });
//     } else {
//         // Handle My Profile Edit logic if needed (from your else block)
//         let formData = new FormData();
//         const name = username.split(' ');
//         formData.append('firstName', name[0]);
//         formData.append('lastName', name[1] ? name[1] : '');
//         formData.append('designation', designation);
//         formData.append('company', company);
//         // ... append other fields ...
//         if (profile !== url.ImageURL + profileDetail.profile) {
//             let img = { name: 'check.jpg', type: 'image/jpeg', uri: profile };
//             formData.append('profile', img);
//         }
//         dispatch(editProfile(formData));
//         setEditable(false);
//     }
//   };

//   const onSaveContact = () => {
//     dispatch(updateLoaderStatus(true));
//     if(username.length === 0){
//       showMessage("Please enter name");
//       dispatch(updateLoaderStatus(false));
//       return;
//     }
//     const name = username.split(' ');
//     let array2 = [];
//     array2.push(profileDetail?.phoneNumber);
    
//     // Construct Object (Same as your code)
//     const newContact = {
//         firstName: name[0],
//         lastName: name.slice(1).join(' ') || '',
//         phoneNumber: profileDetail?.phoneNumber ?? '',
//         // ... (rest of your object properties) ...
//         groups:"[{\"id\": 1, \"name\": \"Public\"}]"
//     };

//     setData2(newContact);
    
//     createContact(username, array2, newContact).then(response => {
//         showMessage('Contact Saved.');
//         setSaved(true);
//         const updatedContacts = [...contactData, newContact].sort((a, b) =>
//           (a.firstName || '').localeCompare(b.firstName || ''),
//         );
//         dispatch({ type: SET_CONTACTS, data: updatedContacts });
//         dispatch(updateLoaderStatus(false));
//         navigation.goBack();
//     }).catch(error => {
//         showMessage('Failed to create contact.');
//         dispatch(updateLoaderStatus(false));
//     });
//   };

//   const onExchangeContact = () => {
//      // Your Exchange Logic
//      if (!socket.connected) {
//         showMessage('Oops, Socket not connected');
//         return;
//       }
//       // ... socket.emit logic ...
//       onSaveContact(); // Save locally as well
//   };

//   const addToFavourite = () => {
//     dispatch(addFavourite(profileDetail));
//   };

//   const shareContact = () => {
//     navigation.navigate('SelectContact', {data: data, comingFrom: 'profile'});
//   };

//   const openMap = () => {
//     const locationData = data2.currentCity || data2.homeCity;
//     if (!locationData) { showMessage("No location available"); return; }
    
//     let address = typeof locationData === 'object' ? (locationData.description || JSON.stringify(locationData)) : locationData;
//     const url = Platform.select({
//       ios: maps:0,0?q=${address},
//       android: geo:0,0?q=${address}
//     });
//     Linking.openURL(url);
//   };

//   // --- Helpers for Render ---
//   const getPhoneNumbers = () => {
//     let nums = [];
//     if (data2.phoneNumber) nums.push({ label: 'Mobile', number: data2.phoneNumber });
    
//     // Parse alternate numbers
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

//   const phoneList = getPhoneNumbers();

//   // --- RENDER ---
//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.hex_fff} />
      
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerLeft}>
//           <TouchableOpacity onPress={handleBackPress}>
//             <FeatherIcon name="arrow-left" size={24} color={Colors.hex_000} />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>User Profile</Text>
//         </View>
        
//         {/* Right Header Actions */}
//         <View style={{flexDirection: 'row'}}>
//             {isSaved && !isEditable && (
//                 <TouchableOpacity onPress={onClickEdit} style={{ marginRight: 15 }}>
//                     <FeatherIcon name="edit-2" size={22} color={Colors.hex_333} />
//                 </TouchableOpacity>
//             )}
//             {isEditable && (
//                  <TouchableOpacity onPress={onSaveChanges} style={{ marginRight: 15 }}>
//                     <FeatherIcon name="check" size={24} color={colors.primary} />
//                 </TouchableOpacity>
//             )}
//             <TouchableOpacity>
//                <Icon name="message-text-outline" size={24} color={Colors.hex_333} />
//             </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
//         {/* Profile Header (Avatar + Fav + Share) */}
//         <View style={styles.profileHeader}>
//           <TouchableOpacity onPress={openGallery} disabled={!isEditable}>
//             <Image
//                 source={profile ? { uri: profile } : { uri: 'https://i.pravatar.cc/150?u=default' }}
//                 style={styles.avatar}
//             />
//             {isEditable && (
//                 <View style={styles.cameraIconBadge}>
//                     <Icon name="camera" size={14} color={Colors.hex_fff} />
//                 </View>
//             )}
//           </TouchableOpacity>

//           {isSaved && (
//               <>
//                 <TouchableOpacity style={styles.favoriteIcon} onPress={addToFavourite}>
//                     <Icon name={profileDetail?.isFavourite ? "heart" : "heart-outline"} size={24} color={profileDetail?.isFavourite ? "red" : Colors.hex_333} />
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.shareIcon} onPress={shareContact}>
//                     <Icon name="share-variant-outline" size={24} color={Colors.hex_333} />
//                 </TouchableOpacity>
//               </>
//           )}
//         </View>

//         {/* Name & Role Section */}
//         <View style={styles.nameSection}>
//           {isEditable ? (
//              <TextInput
//                 ref={usernameRef}
//                 style={[styles.nameText, { borderBottomWidth: 1, borderColor: Colors.hex_ccc, paddingVertical: 2 }]}
//                 value={username}
//                 onChangeText={setUsername}
//                 placeholder="Enter Name"
//              />
//           ) : (
//              <Text style={styles.nameText}>{username}</Text>
//           )}

//           {/* Role/Company */}
//           <View style={{marginTop: 4}}>
//              {isEditable ? (
//                 <>
//                     <TextInput 
//                         style={[styles.roleText, { borderBottomWidth: 1, borderColor: Colors.hex_eee }]} 
//                         value={designation} 
//                         onChangeText={setDesignation} 
//                         placeholder="Designation"
//                     />
//                     <TextInput 
//                         style={[styles.roleText, { borderBottomWidth: 1, borderColor: Colors.hex_eee }]} 
//                         value={company} 
//                         onChangeText={setCompany} 
//                         placeholder="Company"
//                     />
//                 </>
//              ) : (
//                 (designation || company) && (
//                     <Text style={styles.roleText}>
//                         {designation} {company ? at ${company} : ''}
//                     </Text>
//                 )
//              )}
//           </View>
//         </View>

//         {/* Status Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionLabel}>Status</Text>
//           <Text style={styles.statusText}>{data2?.userStatus || "No status available"}</Text>
//         </View>

//         {/* Action Grid */}
//         <View style={styles.actionGrid}>
//           <ActionButton icon="phone-outline" label="Call" onPress={() => Linking.openURL(tel:${data2.phoneNumber})} />
//           <ActionButton icon="history" label="History" onPress={() => showMessage("Call History")} />
//           <ActionButton icon="clock-outline" label="Remind me" onPress={() => showMessage("Reminder Set")} />
//           <ActionButton icon="map-marker-outline" label="Location" onPress={openMap} />
//         </View>

//         {/* Phone Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionLabel}>Phone</Text>
//           {phoneList.map((item, index) => (
//              <View key={index} style={[styles.phoneRowContainer, index > 0 && { marginTop: 12 }]}>
//                 <View style={styles.phoneRow}>
//                     <Icon name="phone-outline" size={20} color={Colors.hex_666} />
//                     <Text style={styles.phoneText}>{item.number}</Text>
//                     <TouchableOpacity onPress={() => { showMessage("Copied"); }}>
//                         <Icon name="content-copy" size={18} color={Colors.hex_666} style={styles.copyIcon} />
//                     </TouchableOpacity>
//                 </View>
//                 <Icon name={index === 0 ? "star" : "star-outline"} size={22} color={index === 0 ? Colors.hex_444 : Colors.hex_999} />
//              </View>
//           ))}
//         </View>

//         {/* Details Section */}
//         <View style={styles.section}>
//           <Text style={styles.sectionLabel}>User Details</Text>
          
//           <DetailRow icon="account-group-outline" label="Contact Group" value={data2?.groups || "Public"} />
//           {data2?.bloodGroup && <DetailRow icon="water-outline" label="Blood Group" value={data2.bloodGroup} />}
          
//           {data2?.currentCity && (
//               <DetailRow 
//                 icon="home-outline" label="Lives In" 
//                 value={typeof data2.currentCity === 'object' ? JSON.stringify(data2.currentCity) : data2.currentCity} 
//                 multiline 
//               />
//           )}

//           {data2?.upiId && (
//               <DetailRow icon="card-account-details-outline" label="UPI Id" value={data2.upiId} rightIcon="content-copy" />
//           )}

//           {data2?.emailId && (
//               <DetailRow icon="email-outline" label="Email Id" value={data2.emailId} rightIcon="email-edit-outline" />
//           )}
//         </View>

//         {/* Footer Actions */}
//         <View style={styles.footerContainer}>
//            {!isSaved ? (
//                 <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '100%'}}>
//                    <TouchableOpacity 
//                         style={[styles.footerButton, { width: comingFrom === 'scanner' ? '48%' : '100%', backgroundColor: colors.primary || Colors.hex_6200ee }]} 
//                         onPress={onSaveContact}
//                    >
//                         {loading ? <ActivityIndicator color={Colors.hex_fff} /> : <Text style={[styles.footerButtonText, {color: Colors.hex_fff}]}>Save Contact</Text>}
//                    </TouchableOpacity>
                   
//                    {comingFrom === 'scanner' && (
//                        <TouchableOpacity 
//                             style={[styles.footerButton, { width: '48%', backgroundColor: Colors.hex_333 }]} 
//                             onPress={onExchangeContact}
//                        >
//                             <Text style={[styles.footerButtonText, {color: Colors.hex_fff}]}>Exchange</Text>
//                        </TouchableOpacity>
//                    )}
//                 </View>
//            ) : (
//              <>
//                 <FooterButton icon="alert-circle-outline" label="Spam" color={Colors.hex_FF9900} type="outline" onPress={() => showMessage("Spam Clicked")} />
//                 <FooterButton icon="close-circle-outline" label="Block" color={Colors.hex_FF4444} type="outline" onPress={() => showMessage("Block Clicked")} />
//                 <FooterButton icon="trash-can-outline" label="Delete" color={Colors.hex_FF4444} type="solid" onPress={() => showMessage("Delete Clicked")} />
//              </>
//            )}
//         </View>

//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// // --- Helper Components ---

// const ActionButton = ({ icon, label, onPress }) => (
//   <TouchableOpacity style={styles.gridButton} onPress={onPress}>
//     <Icon name={icon} size={22} color={Colors.hex_333} />
//     <Text style={styles.gridButtonText}>{label}</Text>
//   </TouchableOpacity>
// );

// const DetailRow = ({ icon, label, value, multiline, rightIcon }) => (
//   <View style={styles.detailRow}>
//     <Icon name={icon} size={22} color={Colors.hex_999} style={{ width: 30 }} />
//     <Text style={styles.detailLabel}>{label}</Text>
//     <View style={styles.detailValueContainer}>
//       <Text style={styles.detailValue} numberOfLines={multiline ? 2 : 1}>
//         {value}
//       </Text>
//     </View>
//     {rightIcon && <Icon name={rightIcon} size={20} color={Colors.hex_333} />}
//   </View>
// );

// const FooterButton = ({ icon, label, color, type, onPress }) => {
//   const isSolid = type === 'solid';
//   return (
//     <TouchableOpacity 
//       onPress={onPress}
//       style={[
//         styles.footerButton, 
//         { 
//           backgroundColor: isSolid ? color : Colors.hex_fff, 
//           borderColor: color,
//           borderWidth: isSolid ? 0 : 1 
//         }
//       ]}
//     >
//       <Icon name={icon} size={20} color={isSolid ? Colors.hex_fff : color} />
//       <Text style={[styles.footerButtonText, { color: isSolid ? Colors.hex_fff : color }]}>{label}</Text>
//     </TouchableOpacity>
//   );
// };

// // --- Styles ---

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.hex_fff,
//   },
//   scrollContent: {
//     paddingBottom: 30,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//   },
//   headerLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   headerTitle: {
//     fontSize: fontSize.font18,
//     fontWeight: 'bold',
//     marginLeft: 15,
//     textDecorationLine: 'underline',
//     textDecorationColor: Colors.hex_6200ee,
//   },
//   profileHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     alignItems: 'flex-start',
//   },
//   avatar: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     borderWidth: 2,
//     borderColor: Colors.hex_f0f0f0,
//   },
//   cameraIconBadge: {
//       position: 'absolute',
//       bottom: 0,
//       right: 0,
//       backgroundColor: Colors.hex_000,
//       borderRadius: 12,
//       padding: 4,
//   },
//   favoriteIcon: {
//     position: 'absolute',
//     right: 70,
//     top: 30,
//     backgroundColor: Colors.hex_fff,
//     padding: 8,
//     borderRadius: 20,
//     elevation: 2,
//   },
//   shareIcon: {
//     position: 'absolute',
//     right: 20,
//     top: 30,
//     backgroundColor: Colors.hex_fff,
//     padding: 8,
//     borderRadius: 20,
//     elevation: 2,
//   },
//   nameSection: {
//     paddingHorizontal: 20,
//     marginTop: 10,
//   },
//   nameText: {
//     fontSize: fontSize.font20,
//     fontWeight: '700',
//     color: Colors.hex_000,
//   },
//   roleText: {
//     fontSize: fontSize.font14,
//     color: Colors.hex_666,
//     marginTop: 2,
//   },
//   section: {
//     paddingHorizontal: 20,
//     marginTop: 25,
//   },
//   sectionLabel: {
//     fontSize: fontSize.font16,
//     color: Colors.hex_888,
//     marginBottom: 10,
//   },
//   statusText: {
//     fontSize: fontSize.font15,
//     color: Colors.hex_333,
//     fontWeight: '500',
//   },
//   actionGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     marginTop: 20,
//   },
//   gridButton: {
//     width: '48%',
//     backgroundColor: Colors.hex_fafafa,
//     paddingVertical: 15,
//     paddingHorizontal: 15,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: Colors.hex_f0f0f0,
//   },
//   gridButtonText: {
//     marginLeft: 10,
//     fontSize: fontSize.font14,
//     color: Colors.hex_444,
//     fontWeight: '500',
//   },
//   phoneRowContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: Colors.hex_fafafa,
//     padding: 12,
//     borderRadius: 12,
//   },
//   phoneRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   phoneText: {
//     fontSize: fontSize.font15,
//     fontWeight: '600',
//     color: Colors.hex_333,
//     marginLeft: 10,
//     marginRight: 10,
//   },
//   copyIcon: {
//     opacity: 0.6,
//     marginLeft: 10,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: Colors.hex_f0f0f0,
//   },
//   detailLabel: {
//     width: 110,
//     fontSize: fontSize.font14,
//     color: Colors.hex_888,
//   },
//   detailValueContainer: {
//     flex: 1,
//     paddingRight: 10,
//   },
//   detailValue: {
//     fontSize: fontSize.font14,
//     color: Colors.hex_222,
//     fontWeight: '500',
//     lineHeight: 20,
//   },
//   footerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     marginTop: 30,
//   },
//   footerButton: {
//     width: '31%',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 15,
//     borderRadius: 12,
//   },
//   footerButtonText: {
//     marginTop: 5,
//     fontSize: fontSize.font13,
//     fontWeight: '500',
//   },
// });

// export default SavedContactProfile;