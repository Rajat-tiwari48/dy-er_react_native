import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  BackHandler,
  ActivityIndicator,
  Pressable,
  Image,
  Platform,
  NativeModules,
  Linking,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../Theme';
import mainStyle from '../Theme/Styles';
import styles from './Styles';
import CustomImage from './CustomImage';
import Button from './Button';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from './CustomButton';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  bloodGroups,
  checkEmail,
  convertToTimestamp,
  getSIMInfo,
  hasLocationPermission,
  showMessage,
} from '../Utils';
import {getProfileTimeline, updateLoaderStatus} from '../Redux/Actions/UserAction';
import socket from '../Utils/socket';
import CompleteGooglePlace from './CompleteGooglePlace';
import CallNote from './CallNote';
import Geolocation from 'react-native-geolocation-service';
import {useNavigation} from '@react-navigation/native';
import CallButton from '../Screens/Profile/UserProfileTabs/CallButton';
import ReminderModal from './ReminderModal';
import Colors from "../Theme/Colors";

interface city {
  cityName: string;
  longitude: string | number;
  latitude: string | number;
}
interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const BusinessProfileTab = (props: any) => {
  const {localData, editable, keyboard, onSave, comingFrom} = props;
  console.log('local data==>', JSON.stringify(localData));
  const navigation :any = useNavigation();
  const [select, setSelect] = useState(false);
  const [profileData, setProfileData] = useState(localData.businessUser);
  // console.log('profileData data==>', JSON.stringify(profileData));
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const [callingSim, setCallingSim] = useState(true);


  const {AlarmModule} = NativeModules;



  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const isProfileDetailLoading = useSelector(
    (state: any) => state.user.isProfileDetailLoading,
  );
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);

  const [currentCity, setCurrentCity] = useState(
    localData.businessUser.location,
  );
  const [website, setWebsite] = useState(localData.businessUser.website);
  const [email, setEmail] = useState(localData?.businessUser.officeEmailId);
  const [upi, setUpi] = useState(localData?.businessUser.upiId);
  const [phoneNumber, setPhoneNumber] = useState(
    localData?.businessUser.officeContactNumber,
  );
  const [speciality, setSpeciality] = useState(
    localData?.businessUser.description,
  );
    const [dialNumber, setdialNumber] = useState(localData?.businessUser.officeContactNumber);
  
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [officeAddress, setOfficeAddress] = useState(
    localData?.businessUser.officeAddress,
  );
  const [ifscCode, setIfscCode] = useState(localData?.ifscCode);
  const [accountNumber, setAccountNumber] = useState(
    localData?.businessUser.accountNumber,
  );

  const [GSTIN, setGSTIN] = useState(localData?.businessUser.gstIn);
  const [remindPop, setRemindPop] = useState(false);

  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);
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

  useEffect(() => {
    setProfileData(profileDetail);
  }, [profileDetail]);

  const onCopyText = (text: string) => {
    Clipboard.setString(text);
    // showMessage('Text Copied to Clipboard');
  };

  const changeProfileData = (field: string, value: any) => {
    let obj = {
      ...profileData,
      [field]: value,
    };

    setProfileData(obj);
  };

  const changeCity = (type: string) => {
    console.log('currentCity?.address', comingFrom);
    // openLocationInMaps(currentCity)
    if (comingFrom === 'MyBusinessProfile' && editable) {
      setCityType(type);
      setCityModal(true);
    } else {
      openLocationInMaps(currentCity);
    }
  };

  const openLocationInMaps = (currentCity: any) => {
    const latitude = currentCity.coordinates[1];
    const longitude = currentCity.coordinates[0];
    const label = currentCity.address;
    // const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}&query_place_id=${label}`;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      label,
    )}&query_place_id=${latitude},${longitude}`;

    Linking.openURL(url).catch(err =>
      console.error('Error opening Google Maps', err),
    );
  };

  const confirmShared = (response: any) => {
    setSelect(false);
    if (response.status) {
      showMessage(response.message);
    } else {
      showMessage('Oops!, ' + response.message);
    }

    dispatch(updateLoaderStatus(false));
  };

  const onSelectCity = (details: any) => {
    console.log('google', JSON.stringify(details));
    setCityModal(false);
    if (cityType === 'current') {
      let obj = {
        address: details.formatted_address,
        coordinates: [
          details.geometry.location.lng,
          details.geometry.location.lat,
        ],
      };
      changeProfileData('currentCity', obj);
      setCurrentCity(obj);
    } else {
      let obj = {
        cityName: details.formatted_address,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('homeCity', obj);
    }
  };

  const onSaveChanges = () => {
    if (!editable) return;

    let data = {
      officeEmailId: email,
      upiId: upi,
      officeContactNumber: phoneNumber,
      accountNumber: accountNumber,
      speciality: speciality,
      officeAddress: officeAddress,
      ifscCode: ifscCode,
      website: website,
      gstIn: GSTIN,
      location: currentCity,
    };

    console.log('profileData==>>', JSON.stringify(profileData));
    console.log('dataa==>>', data);
    if (!checkEmail(email)) {
      showMessage('Check your Email ');
    } else {
      onSave(data);
    }

    // Alert.alert("work in progress")
  };

  const confirmInsights = (response: any) => {
    console.log('res for call insights', JSON.stringify(response));
  };

  const CallNumber = () => {
    console.log(' keyboard={keyboard}', keyboard);

    const body = {
      type: 'call',
      receiverId: localData.businessUser._id,
      token: userData.token,
      keyboard: localData.businessUser.category,
    };
    console.log('body call', JSON.stringify(body));

    socket.emit('updateInsights', body, confirmInsights);

    if (Platform.OS === 'android') {
      NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
    }

    // if (Platform.OS === "android") {
    //   if (phoneNumber.length > 0) NativeModules.DemoClass.MakeACall(phoneNumber, "0");
    // }
  };

  const onShareLocation = async () => {
    const result = await hasLocationPermission();
    if (result) {
      Alert.alert(
        'Confirmation message',
        'Do you want to share your current location?',
        [
          {
            text: 'Cancel',
            onPress: () => {},
          },
          {
            text: 'Yes',
            onPress: () => {
              shareLocationNow(result);
            },
          },
        ],
      );
    } else {
      showMessage('Oops!, Location Permission Denied.');
    }
  };

  const isTextDefined = (text: any) => {
    return (
      text !== undefined &&
      text !== null &&
      text !== 'undefined' &&
      text.length > 0
    );
  };

  const onSendCallNote = (callnote: string, type: string) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      const body = {
        type: 'callnote',
        recievers: [localData.businessUser.userId],
        eventData: {
          callnote: callnote,
          type: type,
        },
        token: userData.token,
      };

      socket.emit('ShareContacts', body, confirmShared);
    } else {
      Alert.alert(
        'Important note!',
        localData.firstName +
          ' ' +
          localData.lastName +
          ' ' +
          "doesn't use this app, Are you want to share call note as Text Message?",
        [
          {
            text: 'No',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => sendAsSms(callnote),
            style: 'cancel',
          },
        ],
      );
      // showMessage("User not registered on this app")
    }
  };

  const sendAsSms = (callnote: string) => {
    const text = callnote;
    const url =
      Platform.OS === 'android'
        ? `sms:${localData.phoneNumber}?body=${text}`
        : `sms:/open?addresses=${localData.phoneNumber}&body=${text}`;
    Linking.openURL(url);
    setSelect(false);
  };

  const shareLocationNow = (result: any) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      dispatch(updateLoaderStatus(true));
      Geolocation.getCurrentPosition(
        position => {
          const body = {
            type: 'location',
            recievers: [localData.businessUser.userId],
            eventData: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            token: userData.token,
          };

          socket.emit('ShareContacts', body, confirmShared);
        },
        error => {
          showMessage('Oops!, ' + error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    } else {
      showMessage('User not registered.');
    }
  };

  const sendReminder = (note: any, time: any) => {
    console.log('deedeedeed');
    console.log('');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (localData.businessUser.userId) {
      const body = {
        type: 'reminder',
        recievers: [localData.businessUser.userId],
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
      dispatch(getProfileTimeline({userId: localData.businessUser.userId}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    dispatch(updateLoaderStatus(false));
  };

  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const name = localData?.firstName + ' ' + localData?.lastName;
    const triggerAtMillis =  convertToTimestamp(data.eventData.time); // 1 minute from now
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      dialNumber,
    );
    setRemindPop(false);
  };


  return (
    <>
      <ScrollView
        style={mainStyle.screenContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={[styles.bioDetailContainer, styles.desDetail]}>
          <Text
            style={[ styles.specialityText,]}>
            {speciality.trim()}{' '}
          </Text>
          {localData.averageRating > 0 &&

          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:'2%',marginHorizontal:'5%'}}>
          <Pressable style={[styles.ratingContainer,{}]} 
                           onPress={() => navigation.navigate('ReviewsDetailScreen', { data:localData })}>
                  <Text style={[styles.rating,{paddingVertical:'2%',}]}>
                  {localData.averageRating.toFixed(1)}{" ★"}
                  </Text>
                  <Text style={styles.reviews}>({localData.ratingsCount})</Text>
                </Pressable>
              {localData.businessUser.distance && 
                <Pressable style={[styles.ratingContainer,{marginLeft:'5%'}]} >
                  <Text style={[styles.rating,{paddingVertical:'2%', backgroundColor:colors.color2,color:colors.pureBlack}]}>
                  {((localData.businessUser.distance / 1000).toFixed(2))}{' km away'}
                  </Text>
                 
                </Pressable>
                }
          </View>
             }
        </View>
        
        <View style={styles.mobileNumberView}>
          <View style={styles.mobileNumberSubView}>
            <CustomImage
              source={Icons.callIcon}
              style={[
                styles.callIcon,
                {width: (matrics.screenAverage * 3) / 100},
              ]}
              tintColor={colors.pureBlack} 
            />
            <TextInput
              style={styles.mobileText}
              editable={editable}
              onChangeText={text => {
                changeProfileData('phoneNumber', text), setPhoneNumber(text);
              }}
              value={phoneNumber}
            />
          </View>

          {/* <View style={styles.mobileNumberSubView}>
            <CustomImage
              source={Icons.email}
              style={[
                styles.callIcon,
                {width: (matrics.screenAverage * 3) / 100},
              ]}
            />
            <TextInput
              style={styles.mobileText}
              editable={editable}
              onChangeText={text => {
                changeProfileData('email', text), setEmail(text);
              }}
              value={isTextDefined(email) ? email : ''}
            />
          </View> */}
        </View>

        {comingFrom !== 'MyBusinessProfile' && (
          <View style={styles.callOptionTabView}>
            <CallButton
              onCall={CallNumber}
              simInfo={simInfoList}
              callingSim={callingSim}
              onChangeSim={onChangeSim}
            />
            {/* <Pressable style={styles.callTabView}
              onPress={() => CallNumber()}
            >
              <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
              <Text style={styles.callCount}></Text>
              <Text style={styles.tabLabel}>Call</Text>
            </Pressable> */}
            <Pressable
              style={styles.callTabView}
              onPress={() => setSelect(true)}>
              <CustomImage
                source={Icons.resend}
                style={styles.tabIcon}
                tintColor={colors.white}
              />
              <Text style={styles.tabLabel}>Call Note</Text>
            </Pressable>
            <Pressable style={styles.callTabView} onPress={() => setRemindPop(true)}>
                <CustomImage source={Icons.clock} style={styles.tabIcon} />
                <Text style={styles.tabLabel}>Remind me</Text>
              </Pressable>

            <Pressable
              style={styles.callTabView}
              onPress={() => onShareLocation()}>
              <CustomImage
                source={Icons.location}
                style={styles.locationIcon}
              />
              <Text style={styles.tabLabel}>Location</Text>
            </Pressable>
          </View>
        )}

        {localData?.profile ? (
          <>
            {/* Bio Details  */}
            <Text style={styles.bioDetailTitle}>Address</Text>
            <View style={[styles.bioDetailContainer,{marginBottom:'5%',paddingLeft:'7%'}]}>
                <TextInput
                  style={styles.mobileText}
                  editable={editable}
                  onChangeText={text => {
                    setOfficeAddress(text);
                  }}
                  multiline={true}
                  value={officeAddress}
                />
            
              </View>

              <Text style={[styles.bioDetailTitle,{marginTop:"2%"}]}>Location</Text>
            <View style={[styles.bioDetailContainer,{marginBottom:'5%',paddingLeft:'7%'}]}>
             <Text
                  style={[
                    styles.mobileText,
                    {
                      marginHorizontal: '3%',
                      color: Colors.hex_35628f,
                      marginVertical: '5%',
                      textDecorationLine: 'underline',
                    },
                  ]}
                  onPress={() => changeCity('current')}>
                  {currentCity?.address}
                </Text>
            
              </View>

              <Text style={[styles.bioDetailTitle,{marginTop:"2%"}]}>UPI Id</Text>
            <View style={[styles.bioDetailContainer,{marginBottom:'5%',alignItems:'center',paddingHorizontal:'7%',flexDirection:'row'}]}>
                <TextInput
                  style={styles.mobileText}
                  editable={editable}
                  onChangeText={text => {
                    changeProfileData('upiId', text), setUpi(text);
                  }}
                  value={isTextDefined(upi) ? upi : '--------------------------'}
                />
            {/* {isTextDefined(upi) &&  */}
            <CustomButton
                style={[styles.copyIconView,]}
                onPress={() => onCopyText(profileData.upiId)}>
                <CustomImage
                  source={Icons.copyText}
                  style={styles.copyIcon}
                />
              </CustomButton>
            {/* } */}
              </View>

          <Text style={[styles.bioDetailTitle,{marginTop:"2%"}]}>E-mail</Text>
          <View style={[styles.bioDetailContainer,{marginBottom:'5%',alignItems:'center',paddingHorizontal:'7%',flexDirection:'row'}]}>
          <TextInput
                  style={styles.mobileText}
                  editable={editable}
                  onChangeText={text => {
                    setEmail(text);
                  }}
                  value={isTextDefined(email) ? email : ''}
                />
            
               {isTextDefined(email) && 
               <CustomButton
                style={[styles.copyIconView,]}
                onPress={() => onCopyText(profileData.upiId)}>
                <CustomImage
                  source={Icons.copyText}
                  style={styles.copyIcon}
                />
              </CustomButton>
             } 
              
              </View>

            <Text style={[styles.bioDetailTitle,{marginTop:"2%"}]}>Website</Text>
            <View style={[styles.bioDetailContainer,{marginBottom:'5%',paddingLeft:'7%'}]}>
                <TextInput
                  style={styles.mobileText}
                  editable={editable}
                  onChangeText={text => {
                    setWebsite(text);
                  }}
                  value={isTextDefined(website) ? website : '--------------------------'}
                />
            
              </View>    

              <Text style={[styles.bioDetailTitle,{marginTop:"2%"}]}>GSTIN</Text>
            <View style={[styles.bioDetailContainer,{marginBottom:'5%',paddingLeft:'7%'}]}>
                <TextInput
                  style={styles.mobileText}
                  editable={editable}
                  onChangeText={text => {
                    changeProfileData('gstIn', text), setGSTIN(text);
                  }}
                  value={isTextDefined(GSTIN) ? GSTIN : '--------------------------'}
                />
            
              </View>  

          </>
        ) : (
          <View
            style={[
              mainStyle.container,
              mainStyle.screenContainer,
              {height: (matrics.screenHeight * 20) / 100},
            ]}>
            {isProfileDetailLoading && (
              <ActivityIndicator size={'large'} color={colors.baseBlack} />
            )}
          </View>
        )}

        {comingFrom === 'myContact' && editable && (
          <View style={{flex: 1, justifyContent: 'flex-end'}}>
            <Button
              title={'Save Changes'}
              buttonExtStyle={styles.callHistoryBtn}
              titleExtStyle={styles.callHistoryLabel}
              onPress={onSaveChanges}
            />
          </View>
        )}

        {editable && (
          <>
            <View style={{flex: 1, justifyContent: 'flex-end'}}>
              <Button
                title={'Save Changes'}
                buttonExtStyle={styles.callHistoryBtn}
                titleExtStyle={styles.callHistoryLabel}
                onPress={onSaveChanges}
              />
            </View>
          </>
        )}
      </ScrollView>

      <ReminderModal
        isOpen={remindPop}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <CompleteGooglePlace
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
      <CallNote
        isOpen={select}
        onClosed={() => setSelect(false)}
        onPress={(note: any, type: any) => onSendCallNote(note, type)}
      />
    </>
  );
};

export default BusinessProfileTab;
