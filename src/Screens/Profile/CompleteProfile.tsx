import React, { useEffect, useState } from 'react';
// import MyContactProfile from './MyContactProfile';
import SavedContactProfile from './SavedContactProfile';
import {GLOBAL_VARIABLE} from '../../Navigation/StackNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  updateSwitchProfile,
  updateUserData,
} from '../../Redux/Actions/UserAction';
import {useDispatch} from 'react-redux';
import {updateGroupNames} from '../../Redux/Actions/DeviceDataAction';
import { BackHandler } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import MyContactProfile from './NewProfile/screen2/MyProfileScreen';
// import SavedContactProfile from './NewProfile/profileScreens/SavedContactProfile';

const CompleteProfile = (props: any) => {
  const { comingFrom } = props.route.params;
  const { navigation } = props;

  const dispatch = useDispatch();
  const [dataLoaded, setDataLoaded] = useState(false); // Track when data is loaded

  const getLocalData = async () => {
    console.log('GLOBAL_VARIABLE', GLOBAL_VARIABLE);

    AsyncStorage.getItem('profile', (err, value) => {
      if (!err && value != null) {
        dispatch(updateSwitchProfile(value));
      } else {
        dispatch(updateSwitchProfile('user'));
      }
    });

    AsyncStorage.getItem('groupNames', (err, value: any) => {
      if (!err && value !== null) {
        let arr = JSON.parse(value);
        dispatch(updateGroupNames(arr));
      }
    });

    let userData = await AsyncStorage.getItem('userData');
    if (userData != null) {
      dispatch(updateUserData(JSON.parse(userData)));
    }

    setDataLoaded(true); // Mark data as loaded
  };

  useEffect(() => {
    if (GLOBAL_VARIABLE) {
      getLocalData();
      
      // Back handler logic
      const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
        // Check if GLOBAL_VARIABLE is true and navigate to Home
        if (GLOBAL_VARIABLE) {
         
           navigation.dispatch(
                   CommonActions.reset({
                     index: 0,
                     routes: [{ name: 'BottomTabNavigator' }],
                   }),
                 );
                 
          return true; // Prevent the default back behavior
        }
        return false; // Allow default back behavior if not GLOBAL_VARIABLE
      });

      // Clean up the event listener when the component unmounts
      return () => backHandler.remove();
    }
  }, [GLOBAL_VARIABLE, props.navigation]); // Ensure to re-run the effect if GLOBAL_VARIABLE or navigation changes


// console.log("complete profile comingfrom",comingFrom);
// console.log("complete profile props",props);
  return comingFrom === 'myContact' ? (
    <MyContactProfile {...props} />
  ) : (
    <SavedContactProfile {...props} />
  );
};

export default CompleteProfile;


// import React, {useEffect, useRef, useState} from 'react';
// import {View, Text, Pressable, TextInput, Platform} from 'react-native';
// import {
//   Button,
//   CustomButton,
//   CustomImage,
//   InputField,
//   PopupContainer,
//   ProfileTab,
//   ProfileImage,
//   TabView,
//   TimelineTab,
// } from '../../Component';
// import {Icons, Images, colors, matrics, url} from '../../Theme';
// import styles from './Styles';
// import {useDispatch, useSelector} from 'react-redux';
// import {
//   addFavourite,
//   editProfile,
//   updateLoaderStatus,
//   updateSwitchProfile,
// } from '../../Redux/Actions/UserAction';
// import Contacts from 'react-native-contacts';
// import {getDisplayName, normalizePhoneNumber, showMessage} from '../../Utils';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {
//   addContactToDB,
//   checkContactInLocalDB,
//   checkContactInLocalDBNum,
//   checkContactInLocalDBOldFriend,
//   getContactInLocalDB,
//   updateDBContact,
//   updateDBContactLocal,
// } from '../../LocalDB/ContactDB';
// import {
//   GET_USER_DETAIL_SUCCESS,
//   SET_CONTACTS,
//   UPDATE_PROFILE_NUMBER,
// } from '../../Redux/Constants';
// import ImageCropPicker from 'react-native-image-crop-picker';
// import UpdateProfile from '../../Component/UpdateProfile';
// import UserProfileTab from './UserProfileTabs/UserProfileTab';
// import socket from '../../Utils/socket';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
// import BusinessProfileTab from '../../Component/BusinessProfileTab';

// const CompleteProfile = (props: any) => {
//   const {navigation} = props;
//   const {data, comingFrom, timeline} = props.route.params;
//   const dispatch = useDispatch();
//   const [data2, setData2] = useState(data);
//   const profileDetail = useSelector((state: any) => state.user.profileDetail);
//   const [activeIndex,setActiveIndex]=useState(0)
//   const contactData = useSelector((state: any) => state.deviceData.contactData);
//   const [isEditable, setEditable] = useState(false);
//   const [isSaved, setSaved] = useState(true);
//   const [username, setUsername] = useState(
//     data?.firstName + ' ' + data?.lastName,
//   );
//   const [designation, setDesignation] = useState(data?.designation);
//   const [company, setCompany] = useState(data?.company);
//   const [isOpen, setOpen] = useState(false);
//   const [profile, setProfile] = useState(url.ImageURL + data?.profile);
//   const userData = useSelector((state: any) => state.user.userData);

//   // const [isFavourite, setFavourite] = useState(data.isFavourite)

//   const usernameRef: any = useRef(null);

//   const tabsBussinesUser = ['Update', 'Profile'];
//   const tabsUser = ['Profile', 'Timeline'];
//   const tabsBusUser = ['Profile', 'BusinessProfile', 'Timeline'];
//   // console.log("timeline==>",timeline);
//   // If you need to re-stringify the array
//   const jsonString = JSON.stringify(data);
//   console.log(comingFrom, jsonString);

//   useEffect(() => {

//     setUsername(getDisplayName(data2))

//     if (!socket.connected) socket.connect();
//     dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});

//     if (comingFrom === 'myContact') {
//       setSaved(true);
//     } else {
//       console.log(checkAllNumbersInDB(data));

//       if (checkAllNumbersInDB(data)) {
//         setSaved(true);
//       } else {
//         setSaved(false);
//       }

//     }
//   }, []);

//   const checkAllNumbersInDB = (data:any) => {

//     for (const number of data.alternateNumber) {
//       const normalizedNumber = normalizePhoneNumber(number);
//       console.log("nor num",normalizedNumber);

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

//   // const requestPermissions = () => {
//   //   if (Platform.OS === 'ios') {
//   //     PushNotification.requestPermissions()
//   //       .then((response:any) => {
//   //         console.log('iOS Notification Permission:', response);
//   //       })
//   //       .catch((error:any) => {
//   //         console.error('iOS Notification Permission Error:', error);
//   //       });
//   //   } else {
//   //     PushNotification.requestPermissions()
//   //       .then((response:any) => {
//   //         console.log('Android Notification Permission:', response);
//   //       })
//   //       .catch((error:any) => {
//   //         console.error('Android Notification Permission Error:', error);
//   //       });
//   //   }
//   // };

//   useEffect(() => {
//     if (isEditable) usernameRef.current.focus();
//   }, [isEditable]);

//   const onClickEdit = () => {
//     setEditable(prevState => !prevState);
//   };

//   const onExchangeContact = () => {
//     if (!socket.connected) {
//       socket.connect();
//       showMessage('Oops, Socket not connected');
//       return;
//     }

//     const body = {
//       recievers: profileDetail._id,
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
//     console.log('console', JSON.stringify(body));

//     onSaveContact();

//     socket.emit('createExchangeContact', body, confirmShared);
//   };

//   const confirmShared = (response: any) => {
//     console.log('response at: ', JSON.stringify(response));
//     // dispatch(updateLoaderStatus(false))
//   };

//   const onSaveContact = () => {
//     dispatch(updateLoaderStatus(true));
//     var newPerson = {
//       phoneNumbers: [
//         {
//           label: 'mobile',
//           number: profileDetail?.phoneNumber,
//         },
//       ],
//       familyName: profileDetail?.lastName,
//       givenName: profileDetail?.firstName,
//     };

//     Contacts.addContact(newPerson).then(contact => {
//       //
//       showMessage('Contact Saved.');
//       setSaved(true);

//       // deleteAllRecords()

//       let array = [
//         {
//           firstName: profileDetail?.firstName,
//           lastName: profileDetail?.lastName,
//           phoneNumber: profileDetail?.phoneNumber,
//           alternateNumber: profileDetail?.alternateNumber,
//           userId: profileDetail?._id,
//           profile: profileDetail?.profile,
//           userStatus: '',
//           currentCity: profileDetail?.currentCity,
//           isAlreadyRegistered: true,
//           homeCity: profileDetail?.homeCity,
//           designation: profileDetail?.designation,
//           company: profileDetail?.company,
//           emailId: profileDetail?.emailId,
//           upiId: profileDetail?.upiId,
//           bloodGroup: profileDetail?.bloodGroup,
//           userQr: profileDetail?.userQr,
//           recordID: contact.recordID,
//           isFavourite: false,
//           isBuniness: false,
//         },
//       ];

//       console.log('objjjj', array);
//       setData2(array[0]);

//       const obj = addContactToDB(array);

//       const sortedArray = [...contactData, obj].sort((a, b) =>
//         (a.firstName || '').localeCompare(b.firstName || ''),
//       );
//       dispatch({type: SET_CONTACTS, data: sortedArray});
//       dispatch(updateLoaderStatus(false));
//     });
//   };

//   const openGallery = () => {
//     // Alert.alert("Working")
//     if (!isEditable) return;

//     ImageCropPicker.openPicker({
//       mediaType: 'photo',
//       cropping: true,
//       freeStyleCropEnabled: true,
//       // height: 500,
//       // width: 500
//     }).then(image => {
//       //
//       setProfile(image.path);
//     });
//   };

//   const onSaveChanges = (data: any) => {
//     console.log(JSON.stringify(data));

//     if (comingFrom !== 'myContact') {
//       const name = username.split(' ');
//       console.log('data2?.phoneNumber', data2?.phoneNumber);

//       Contacts.getContactsByPhoneNumber(data?.alternateNumber[0]).then(
//         contacts => {
//           console.log('number res', JSON.stringify(contacts));
//           console.log('profileDetail?.alternateNumber', data?.alternateNumber);

//           let obj = contacts[0];
//           obj.givenName = username;
//           obj.displayName = username;
//           obj.phoneNumbers = data?.alternateNumber.map((phoneNumber: any) => ({
//             label: 'mobile',
//             number: phoneNumber,
//           }));

//           console.log('newPerson', obj);
//           console.log('data : ', data);

//           Contacts.updateContact(obj).then(contact1 => {
//             console.log('contact', JSON.stringify(contact1));

//             console.log('data2 before', data2);
//             let myData = {...data2};
//             myData.firstName = name[0];
//             myData.lastName = name[1] ? name[1] : '';
//             myData.alternateNumber = JSON.stringify(data?.alternateNumber);

//             console.log('data2', data2);
//             console.log('mydata', myData);

//             // setData2(myData);
//             // setEditable(false);
//             // dispatch({type: UPDATE_PROFILE_NUMBER, data: myData});
//             showMessage('Contact Updated');
//           });
//         },
//       );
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
//     socket.emit('ShareContacts', body, confirmSingleShared);
//     data2.connection = 'pending';
//     setData2(data2);
//     // item.connection = "pending"
//     // const modifiedObject = { ...data, connection: 'pending' }; // Change 'value' to the new value
//     // onDataChange(modifiedObject,index)
//   };
//   const confirmSingleShared = (response: any) => {
//     //
//     // setIsasked(true);
//     showMessage('Connection Request send successfully');

//     // dispatch(updateProfileTimeline(response.data))
//   };

//   const handleTabChange = (index:any) => {
//     console.log("index profile",index);
//     setActiveIndex(index)
//     if(data.profileType === 3){
//       if(index == 1){
//         setUsername(data.businessUser.buisnessname)
//         setDesignation('')
//         setCompany(data.businessUser.category)
//         setProfile(url.ImageURL + data?.businessUser.profile)
//       }else{
//         setUsername( data?.firstName + ' ' + data?.lastName,)
//         setProfile(url.ImageURL + data?.profile)
//         setDesignation(data?.designation)
//         setCompany(data?.company)
//       }
//     }
//     // setTabIndex(index);
//     // Add any additional logic you want to execute when the tab changes
//   };

//   return (
//     <SafeAreaView style={{flex: 1}}>
//       <View style={{flex: 1, backgroundColor: colors.inputBg}}>
//         <View style={{backgroundColor: colors.color2, alignItems: 'flex-end'}}>
//           <View style={styles.contactCard}>
//             <CustomButton
//               // onPress={openGallery}
//               onPress={() =>
//                 !isEditable
//                   ? navigation.navigate('ImageViewer', {data: profile})
//                   : openGallery()
//               }>
//               <ProfileImage source={profile ? {uri: profile} : Images.dummy1} />
//             </CustomButton>

//             <Pressable
//               style={styles.centerView}
//               // onPress={() => navigation.navigate('ShortProfile')}
//             >
//               <TextInput
//                 ref={usernameRef}
//                 style={styles.nameText}
//                 editable={isEditable}
//                 onChangeText={text => setUsername(text)}
//                 value={username}
//               />
//               {(designation || company) && (
//                 <Text
//                   style={styles.designation1}
//                   onPress={() => (isEditable ? setOpen(true) : {})}>
//                   {designation} in {company}
//                 </Text>
//               )}
//             </Pressable>

//             <View
//               style={[
//                 styles.editOptionView,
//                 {marginRight: comingFrom === 'myContact' ? '5%' : 0},
//               ]}>
//                 {comingFrom!="oldfriend" &&  isSaved &&
//                 <>
//                   {!isEditable && (
//                 <CustomButton onPress={onClickEdit}>
//                   <CustomImage source={Icons.edit} style={styles.editIcon} />
//                 </CustomButton>
//               )}
//                   </>
//                 }

//             </View>
//             {comingFrom !== 'myContact' ? (
//               <>
//                 {!isSaved ? (
//                   <>
//                     {comingFrom !== 'oldfriend' ? (
//                       <>
//                         <Button
//                           title={'+ Save'}
//                           buttonExtStyle={[
//                             styles.saveButton,
//                             {marginRight: (matrics.screenAverage * 1) / 100},
//                           ]}
//                           titleExtStyle={styles.saveTitle}
//                           onPress={onSaveContact}
//                         />
//                         {comingFrom == 'scanner' && (
//                           <Button
//                             title="Exchange"
//                             buttonExtStyle={[
//                               styles.saveButton,
//                               {marginRight: (matrics.screenAverage * 1) / 100},
//                             ]}
//                             titleExtStyle={styles.saveTitle}
//                             onPress={onExchangeContact}
//                           />
//                         )}
//                       </>
//                     ) : (
//                       <>
//                         {data2.connection !== 'start' ? (
//                           <CustomButton
//                             style={{flexDirection: 'row', marginRight: '2%'}}>
//                             <CustomImage
//                               source={Icons.check}
//                               tintColor={colors.pureBlack}
//                               style={styles.resendIcon}
//                             />
//                             <Text style={styles.addtocontact}>
//                               {'Connection Request Sent'}
//                             </Text>
//                           </CustomButton>
//                         ) : (
//                           <CustomButton
//                             style={{flexDirection: 'row', marginRight: '5%'}}
//                             onPress={() => AskToContact()}>
//                             <CustomImage
//                               source={Icons.attach}
//                               style={styles.resendIcon}
//                             />
//                             <Text style={styles.addtocontact}>
//                               {'Ask To Connect'}
//                             </Text>
//                           </CustomButton>
//                         )}
//                       </>
//                     )}
//                   </>
//                 ) : (
//                   <View style={styles.editOptionView}>
//                     <CustomButton onPress={addToFavourite}>
//                       <CustomImage
//                         source={
//                           profileDetail?.isFavourite
//                             ? Icons.blackHeart
//                             : Icons.greyHeart
//                         }
//                         style={styles.editIcon}
//                       />
//                     </CustomButton>
//                     <CustomButton onPress={shareContact}>
//                       <CustomImage
//                         source={Icons.share}
//                         style={styles.editIcon}
//                       />
//                     </CustomButton>
//                   </View>
//                 )}
//               </>
//             ) : null}
//           </View>
//           {comingFrom === 'myContact' && (
//             <>
//               {!data.isBusinessUser ? (
//                 <Button
//                   title="Upgrade to Business"
//                   buttonExtStyle={styles.businessButton}
//                   titleExtStyle={styles.saveTitle}
//                   onPress={() => navigation.navigate('Welcome')}
//                 />
//               ) : (
//                 <Button
//                   title="Switch To Business Profile"
//                   buttonExtStyle={[
//                     styles.businessButton,
//                     {width: (matrics.screenAverage * 27) / 100},
//                   ]}
//                   titleExtStyle={styles.saveTitle}
//                   onPress={() => {
//                     // AsyncStorage.setItem("profile","business")
//                     dispatch(updateSwitchProfile('business'));
//                     navigation.replace('MyBusinessProfile', {
//                       data: data,
//                       comingFrom: 'profile',
//                     });
//                   }}
//                 />
//               )}
//             </>
//           )}
//         </View>

//         {comingFrom === 'myContact' ? (
//           <TabView tabNames={tabsBussinesUser} tabIndex={0} onTabChange={handleTabChange}>
//             <UpdateProfile
//               localData={data2}
//               editable={isEditable}
//               isSaved={isSaved}
//               onSave={onSaveChanges}
//               comingFrom={comingFrom}
//             />

//             <UserProfileTab
//               localData={data2}
//               editable={isEditable}
//               onSave={onSaveChanges}
//               isSaved={isSaved}
//               comingFrom={comingFrom}
//             />
//           </TabView>
//         ) : (
//           <>
//             {data2.profileType === 3 ? (
//               <TabView tabNames={tabsBusUser} tabIndex={timeline ? 1 : 0} onTabChange={handleTabChange}>
//                 <UserProfileTab
//                   localData={data2}
//                   editable={isEditable}
//                   isSaved={isSaved}
//                   onSave={onSaveChanges}
//                   comingFrom={comingFrom}
//                 />

//                 <BusinessProfileTab
//                   localData={data}
//                   editable={isEditable}
//                   isSaved={isSaved}
//                   onSave={onSaveChanges}
//                   comingFrom={comingFrom}
//                 />

//                 <TimelineTab localData={data2} comingFrom="CompleteProfile" />
//               </TabView>
//             ) : (
//               <TabView tabNames={tabsUser} tabIndex={timeline ? 1 : 0}>
//                 <UserProfileTab
//                   localData={data2}
//                   isSaved={isSaved}
//                   editable={isEditable}
//                   onSave={onSaveChanges}
//                   comingFrom={comingFrom}
//                 />

//                 <TimelineTab localData={data2} comingFrom="CompleteProfile" />
//               </TabView>
//             )}
//           </>
//         )}
//       </View>
//       <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
//         <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//           <Text style={styles.updateDetail}>Update Details</Text>
//           <InputField
//             // ref={desRef}
//             label="Designation"
//             placeholder="e.g. Teacher"
//             onChangeText={(text: any) => setDesignation(text)}
//             value={designation}
//             // onSubmitEditing={()=>companyRef.current.focus()}
//             // returnKeyType="next"
//           />
//           <InputField
//             // ref={companyRef}
//             label="Company/Organization"
//             placeholder="e.g. Govt School, Pabra"
//             value={company}
//             onChangeText={(text: any) => setCompany(text)}
//           />
//           <Button
//             title="Done"
//             buttonExtStyle={styles.doneButton}
//             onPress={() => setOpen(false)}
//           />
//         </View>
//       </PopupContainer>
//     </SafeAreaView>
//   );
// };

// export default CompleteProfile;
