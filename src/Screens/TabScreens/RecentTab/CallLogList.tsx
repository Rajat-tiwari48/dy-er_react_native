import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  NativeModules,
  TouchableHighlight,
  Alert,
  NativeEventEmitter,
  Image,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Linking,
} from 'react-native';
// 1. IMPORT URL FROM THEME
import {Icons, colors, fontSize, fontType, matrics, url} from '../../../Theme';
import CustomImage from '../../../Component/CustomImage';
import {FlashList} from '@shopify/flash-list';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCallLogs,
  getMiniStatus,
  updateCallLogs,
} from '../../../Redux/Actions/DeviceDataAction';
import CallListExpandView from './CallListExpandView';
import {Button, CallsTab} from '../../../Component';
import {
  checkContactInLocalDBNum,
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
  getlocalDataDetails,
} from '../../../LocalDB/ContactDB';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';

import {PanResponderGestureState} from 'react-native';
import TopView from '../ContactTab/TopView';
import TopHeader from '../ContactTab/TopHeader';
import TopProfileHeader from '../ContactTab/TopProfileHeader';
import FavoriteView from '../ContactTab/FavoriteView';
import {getSIMInfo, normalizePhoneNumber} from '../../../Utils';
import {Gifs} from '../../../Theme/Constants';
import FastImage from 'react-native-fast-image';
import AnimatedSearchBox from '../../../Component/AnimatedSearchBox';
import axios from 'axios';
import {BASE_URL} from '../../../Utils/ApiConfig';
import {useCameraPermission} from 'react-native-vision-camera';
import {SwipeListView, SwipeRow} from 'react-native-swipe-list-view';
import FollowUpCard from '../../Profile/NewProfile/HomeScreen/FollowUpCard';
import LocationNotificationCard from '../../Profile/NewProfile/HomeScreen/LocationNotificationCard';
import { Dimensions, ScrollView } from 'react-native';
import ServicesList from '../../Profile/NewProfile/HomeScreen/ServicesList';
import CallRowAnimated from '../../Profile/NewProfile/components/CallActionSheet';
import Colors from "../../../Theme/Colors";

interface RenderItemProps {
  item: any;
  index: number;
}

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const CallLogList = React.memo((props: any) => {
  const {} = props;
  const dispatch = useDispatch();
  const allCalls = useSelector((state: any) => state.deviceData.allCalls);
  const favouriteContact = useSelector((state: any) => state.deviceData.favouriteContact);
  const frequentContacts = useSelector((state: any) => state.deviceData.frequentContacts);
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const {hasPermission, requestPermission} = useCameraPermission();
  const rowRefs = useRef<{[key: string]: any}>({});

  const [isSwiping, setSwiping] = useState(false);
  const [count, setCount] = useState(1);
  const [openRowKey, setOpenRowKey] = useState<string | null>(null);

  const [reminder, setReminder] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const [error, setError] = useState('');
  const [enrichedFrequentContacts, setEnrichedFrequentContacts] = useState([]);
  const [searchText, setSearchText] = useState('');

  const servicesData = [
    { name: 'Saloon', image: require('../../../Assets/Images/saloon.jpeg') },
    { name: 'Car Mechanic', image: require('../../../Assets/Images/CarMechanic.jpg') },
    { name: 'Technician', image: require('../../../Assets/Images/Technician.jpeg') },
    { name: 'Plumber', image: require('../../../Assets/Images/plumber.jpeg') },
    { name: 'Electrician', image: require('../../../Assets/Images/Electrician.jpeg') },
    { name: 'Development', image: null },
  ];

  const {CallLogModule} = NativeModules;
  const userData = useSelector((state: any) => state.user.userData);

  useFocusEffect(
    useCallback(() => {
      dispatch(getCallLogs({limit: 250}));
      fetchNearestReminder();
      fetchSIMInfo();
    }, []),
  );

  useEffect(() => {
    if (frequentContacts && frequentContacts.length > 0) {
      const processedContacts = frequentContacts.map((contact: any) => {
        let newContact = {...contact};
        let numbr = checkAllNumbersInDB(newContact.phoneNumber);
        let data = getContactInLocalDBWithNumber(numbr);

        if (data != null && data.profile != null) {
          newContact.profile = data.profile;
        }
        if (data?.firstName) {
            newContact.firstName = data.firstName;
            newContact.lastName = data.lastName;
            newContact.name = data.firstName + (data.lastName ? ' ' + data.lastName : '');
        }
        return newContact;
      });
      setEnrichedFrequentContacts(processedContacts);
    } else {
        setEnrichedFrequentContacts([]);
    }
  }, [frequentContacts]);

const onMessageAction = async (item: any) => {
  try {
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    let phoneNumber = numbr || item.phoneNumber;

    // 1. Clean the number
    let numericOnly = phoneNumber.replace(/[^\d]/g, ''); // Remove +, -, spaces
    if (numericOnly.startsWith('0')) numericOnly = numericOnly.substring(1); // Remove leading 0
    if (!numericOnly.startsWith('91') && numericOnly.length === 10) numericOnly = `91${numericOnly}`; // Ensure 91

    // 2. Use the Chat Link (Most Reliable)
    // wa.me works for both Android & iOS and handles unsaved numbers perfectly.
    const whatsappChatUrl = `https://wa.me/${numericOnly}`;

    // OPTIONAL: You can try the call link, but it will fail for unsaved numbers.
    // I recommend commenting this out and strictly using the chat URL.
    // const whatsappCallUrl = `whatsapp://call?phone=${numericOnly}`;

    const canOpen = await Linking.canOpenURL(whatsappChatUrl);

    if (canOpen) {
      await Linking.openURL(whatsappChatUrl);
    } else {
      Alert.alert('Error', 'WhatsApp is not installed');
    }

  } catch (error) {
    console.error('WhatsApp Action Failed:', error);
    Alert.alert('Error', 'Unable to open WhatsApp');
  }
};
  const fetchNearestReminder = async () => {
    try {
      const response = await axios.get(BASE_URL + 'getNearestReminder', {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'bearer-token': userData?.token,
        },
      });
      if (
        response.data.status === 'success' &&
        Object.keys(response.data.data).length > 0
      ) {
        setReminder(response.data.data);
        console.log('REMINDER DATA:', response.data.data);
        console.log('REMINDER TIME:', response.data.data.eventData.time);
        console.log('REminder :', response);
      } else {
        setReminder(null);
      }
    } catch (err) {
      setError('Failed to fetch reminder. Please check your network.');
    }
  };

  const handleToggle = (key: string) => {
    setOpenRowKey(prev => (prev === key ? null : key));
  };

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
      dispatch(getCallLogs({limit: 250}));
    });
    return () => subscription.remove();
  }, []);

  const onCall = (item: any,sim:number) => {
    if (Platform.OS === 'android') {
      if (sim == 2) {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
      } else {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
      }
    }
  };

  const missedCalls = useSelector((state: any) => state.deviceData.missedCalls);
  const receivedCalls = useSelector((state: any) => state.deviceData.receivedCalls);
  const outgoingCalls = useSelector((state: any) => state.deviceData.outgoingCalls);
  const disconnectedCalls = useSelector((state: any) => state.deviceData.disconnectedCalls);
  const rejectedCalls = useSelector((state: any) => state.deviceData.rejectedCalls);
  const navigation: any = useNavigation();

  const [selectedTab, setSelectedTab] = useState('ALL');

  const tabs = [
    {id: 'ALL', title: 'All Calls'},
    {id: 'UNCONNECTED', title: 'Not Connected'},
    {id: 'MISSED', title: 'Missed'},
    {id: 'INCOMING', title: 'Received'},
    {id: 'OUTGOING', title: 'Outgoing'},
    {id: 'UNKNOWN', title: 'Rejected'},
    {id: 'FAVORITES', title: 'Favorites'},
    {id: 'FREQUENT', title: 'Frequent'},
  ];

  function onPress(item: any, index: number, number: number) {
    if (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT') {
         CheckDetail(item);
    } else {
        let payload = {
        item: item,
        index: index,
        type: 'expand',
        selectedTab: selectedTab,
        };
        dispatch(getMiniStatus(number));
        dispatch(updateCallLogs(payload));
    }
  }

  const CheckDetail = async (item: any) => {
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    let data = getContactInLocalDBWithNumber(numbr);

    if (data != undefined) {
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
        alternateNumber: item.phoneNumber,
        availabilityStatus: '',
        bloodGroup: '',
        businessUser: {},
        company: '',
        currentCity: '',
        defaultNumber: item.phoneNumber,
        designation: '',
        emailId: '',
        firstName: item.name,
        groups: '[{"id":1,"name":"Public"}]',
        homeCity: '',
        id: '',
        isAlreadyRegistered: false,
        isBlock: false,
        isBusinessUser: false,
        isFavourite: false,
        isSpam: false,
        lastName: '',
        phoneNumber: item.phoneNumber,
        profile: '',
        recordID: '13757',
        upiId: '',
        userId: '',
        userQr: '',
        userStatus: '',
      };
      navigation.navigate('CompleteProfile', {
        data: ob,
        comingFrom: 'recentscreen',
        timeline: false,
      });
    }
  };

  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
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

  const getNameforContact = (item: any) => {
    if(item.name && (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT')) return item.name;
    if(item.firstName && (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT')) return item.firstName + ' ' + (item.lastName || '');
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    let data = getContactInLocalDBWithNumber(numbr);
    // console.log('DATA FOUND IN DB:', data);
    // console.log('ITEM PHONE NUMBER:', item.phoneNumber);
    // console.log('NUMBR AFTER CHECK:', numbr);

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
      return item.phoneNumber;
    }
  };

  // --- 2. NEW HELPER TO RESOLVE IMAGE ---
  const getProfileImageForContact = (item: any) => {
    // If the list item itself already has a profile link (e.g. favorites/frequent)
    if (item.profile) {
       return { uri: url.ImageURL + item.profile };
    }

    // Otherwise, check local DB using the phone number
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    let data = getContactInLocalDBWithNumber(numbr);

    if (data && data.profile) {
      return { uri: url.ImageURL + data.profile };
    }
    return null; // Return null so child uses dummy
  };

  const renderItem = ({item, index}: any) => {
    let arr = [];
    if (selectedTab == 'ALL') arr = allCalls;
    else if (selectedTab == 'MISSED') arr = missedCalls;
    else if (selectedTab == 'INCOMING') arr = receivedCalls;
    else if (selectedTab == 'OUTGOING') arr = outgoingCalls;
    else if (selectedTab == 'UNKNOWN') arr = rejectedCalls;
    else if (selectedTab == 'UNCONNECTED') arr = disconnectedCalls;
    else if (selectedTab == 'FAVORITES') arr = favouriteContact;
    else if (selectedTab == 'FREQUENT') arr = enrichedFrequentContacts;

    if (item.isHeader) {
      return <Text style={styles.headerTitle}>{item.title}</Text>;
    }
    else {
      let time = '';
      let date = '';
      let icon = Icons.call;
      let isContactTab = selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT';

      if (!isContactTab && item.dateTime) {
         if (item.dateTime.match(/\d{2}-\d{2}-\d{4}/)) {
           const dateTimeFormat = 'MM-DD-YYYY hh:mm A';
           const momentDateTime = moment(item.dateTime, dateTimeFormat, true);
           if (momentDateTime.isValid()) {
             date = momentDateTime.format('D MMMM YYYY');
             time = momentDateTime.format('hh:mm A');
           }
         } else if (item.dateTime.includes('AM') || item.dateTime.includes('PM')) {
           time = item.dateTime;
         }

         icon = item.type === 'MISSED' ? Icons.missedCall
             : item.type === 'OUTGOING' ? Icons.outgoingCall
             : item.type === 'INCOMING' ? Icons.receivedCall
             : Icons.block;

      } else {
         time = "";
         icon = Icons.user;
      }

      const uniqueKey = item.timestamp || item.recordID || index.toString();
      const isOpen = openRowKey === uniqueKey;

      // Get the profile image here
      const profilePic = getProfileImageForContact(item);

      return (
        <View>
          <CallRowAnimated
            item={item}
            isOpen={isOpen}
            onToggle={() => handleToggle(uniqueKey)}
            onRowPress={() => onPress(item, index, item.phoneNumber)}
            onCall={onCall}
            simInfoList={simInfoList}
            onMessage={onMessageAction}
            getNameforContact={getNameforContact}
            callIcon={icon}
            profileImage={profilePic} // <--- PASSING THE IMAGE
          />

          {item.isExpand && <CallListExpandView item={item} />}
        </View>
      );
    }
  };

  const onChangeTab = (text: string) => {
    setSelectedTab(text);
  };
  const listEmptyComponent = () => {
    return (
      <View style={styles.listEmptyView}>
        <Text>No contact to display</Text>
      </View>
    );
  };

  const getFormattedDateTime = (reminder: any) => {
    if (!reminder?.eventData?.time) return {date: '-------', time: '-- / --'};
    const dateObj = moment(reminder.eventData.time);
    if (dateObj.isSame(moment(), 'day')) {
      return {date: 'Today', time: dateObj.format('hh:mm A')};
    } else if (dateObj.isSame(moment().add(1, 'day'), 'day')) {
      return {date: 'Tomorrow', time: dateObj.format('hh:mm A')};
    }
    return {
      date: dateObj.format('DD-MM-YYYY'),
      time: dateObj.format('hh:mm A'),
    };
  };

  const {date, time} = getFormattedDateTime(reminder);

  const HeaderComponent = () => (
    <View>
      <View style={{marginTop: '2%'}}>
      <ScrollView 
        ref={scrollRef}
        horizontal 
        pagingEnabled 
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={Dimensions.get('window').width}
        snapToAlignment="center"
        contentContainerStyle={{ paddingHorizontal: 0 }}
        scrollEventThrottle={16}
        onScroll={(event) => {
            const slideSize = event.nativeEvent.layoutMeasurement.width;
            const index = event.nativeEvent.contentOffset.x / slideSize;
            setActiveIndex(Math.round(index));
        }}
      >

         {/* Card 1: LocationNotificationCard Wrapper */}
        <View style={{ width: Dimensions.get('window').width, paddingHorizontal: '1%' }}>
             <LocationNotificationCard 
                currentCity="Hapur city"
                onNotify={() => console.log('Notify pressed')}
                onIgnore={() => console.log('Ignore pressed')}
                image={userData?.profile ? url.ImageURL + userData.profile : undefined}
             />
        </View>
        {/* Card 2: FollowUpCard Wrapper */}
        <View style={{ width: Dimensions.get('window').width, paddingHorizontal: '1%' }}>
          {reminder ? (
               <TouchableOpacity
               activeOpacity={0.9}
               onPress={() => {
                navigation.navigate('FollowUpsTab');
               }}>
               <FollowUpCard
                 service={reminder?.eventData?.callnote || "Follow Up"}
                 time={`${date} • ${time}`}
                 assignedTo={(() => {
                    try {
                      const phoneNumber = reminder?.eventData?.phoneNumber;
                      if (!phoneNumber) return "User";
                      const numbr = checkAllNumbersInDB(phoneNumber);
                      const data = getContactInLocalDBWithNumber(numbr);
                      if (data?.firstName) return data.firstName + (data.lastName ? ' ' + data.lastName : '');
                      return phoneNumber;
                    } catch (e) { return "User"; }
                 })()}
                 status="Follow Up"
                 image={(() => {
                    try {
                      const phoneNumber = reminder?.eventData?.phoneNumber;
                      if (!phoneNumber) return undefined;
                      const numbr = checkAllNumbersInDB(phoneNumber);
                      const data = getContactInLocalDBWithNumber(numbr);
                      if (data?.profile) return url.ImageURL + data.profile;
                      return undefined;
                    } catch (e) { return undefined; }
                 })()}
                 onPress={() => {
                    navigation.navigate('FollowUpsTab');
                 }}
               />
             </TouchableOpacity>
          ) : (
             <TouchableOpacity
             activeOpacity={0.9}
             onPress={() => {
              navigation.navigate('Timeline', {isfollow: true});
              (global as any).isfollow = 'true';
             }}>
               <FollowUpCard
               service="Car Service from Nat’s Garage"
               time={`Today • 10:00 AM`}
               assignedTo={userData?.firstName ? userData.firstName : 'User'}
               status="Follow Up"
             />
           </TouchableOpacity>
          )}
        </View>

       
      </ScrollView>
      
      {/* Pagination Indicators */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: -10, marginBottom: 10 }}>
          {[0, 1].map((_, i) => (
              <TouchableOpacity
                  key={i}
                  onPress={() => {
                      scrollRef.current?.scrollTo({
                          x: i * Dimensions.get('window').width,
                          animated: true,
                      });
                      setActiveIndex(i);
                  }}
                  style={{
                      width: activeIndex === i ? 20 : 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: activeIndex === i ? Colors.hex_000 : Colors.hex_C4C4C4,
                      marginHorizontal: 4,
                  }}
              />
          ))}
      </View>
      </View>
      <View style={{ marginTop: '2%', marginHorizontal: '3%' }}>
       <ServicesList services={servicesData} />
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginHorizontal: '2%',
        }}>
      </View>
      <Text style={styles.recentcall}>Recent Calls</Text>
      <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
    </View>
  );

  const [isLoading, setIsLoading] = useState(false);

  const onEndReached = () => {
    if (!isLoading) {
      setIsLoading(true);
      setCount(prevCount => {
        const newCount = prevCount + 1;
        dispatch(getCallLogs({limit: newCount * 400}));
        return newCount;
      });
    }
  };

  return (
    <>
      <TopProfileHeader />
      <FlashList
        showsVerticalScrollIndicator={false}
        data={
          selectedTab == 'ALL'
            ? allCalls
            : selectedTab == 'MISSED'
            ? missedCalls
            : selectedTab == 'INCOMING'
            ? receivedCalls
            : selectedTab === 'OUTGOING'
            ? outgoingCalls
            : selectedTab === 'UNKNOWN'
            ? rejectedCalls
            : selectedTab == 'FREQUENT'
            ? enrichedFrequentContacts
            : selectedTab == 'FAVORITES'
            ? favouriteContact
            : disconnectedCalls
        }
        estimatedItemSize={40}
        keyboardShouldPersistTaps="handled"
        extraData={[allCalls, selectedTab, favouriteContact, enrichedFrequentContacts]}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.8}
        overScrollMode="never"
        renderItem={renderItem}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={
          <Button
            title={'See More'}
            buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
            titleExtStyle={[styles.saveTitle]}
            onPress={() => navigation.navigate('CallHistoryList')}
          />
        }
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={HeaderComponent()}
      />
    </>
  );
});

export default CallLogList;

const styles = StyleSheet.create({
  recentcall: {fontSize: fontSize.font16, marginHorizontal: '3%', marginTop: '2%', fontFamily: fontType.manrope,marginBottom:'-2%'},
  callLogsView: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.color4,
    marginHorizontal: (matrics.screenAverage * 1.5) / 100,
    padding: '5%',
  },
  listEmptyView: {
    flex: 1,
    marginTop: '50%',
    alignContent: 'center',
    alignItems: 'center',
  },
  qrCodeView: {
    padding: '2%',
    backgroundColor: colors.white,
    borderRadius: 15,
    marginRight: '5%',
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrCode: {
    height: (matrics.screenWidth * 8) / 100,
    width: (matrics.screenWidth * 8) / 100,
  },
  saveButton: {
    width: (matrics.screenAverage * 13) / 100,
    minHeight: (matrics.screenAverage * 4) / 100,
    alignSelf: 'center',
  },
  saveTitle: {
    fontSize: fontSize.font14,
    color: colors.white,
    fontFamily: fontType.manrope_bold,
  },
  leftView: {
    backgroundColor: Colors.rgba_0_119_12_03,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: '10%',
  },
  leftText: {
    color: 'black',
    textAlign: 'right',
    fontFamily: fontType.manrope,
    fontSize: fontSize.font16,
    fontWeight: '500',
    lineHeight: 24,
  },
  simText: {
    color: 'black',
    textAlign: 'center',
    fontFamily: fontType.manrope,
    fontWeight: '800',
    fontSize: fontSize.font16,
    marginRight: '5%',
  },
  headerTitle: {
    color: Colors.hex_292929,
    fontSize: fontSize.font12,
    fontFamily: fontType.manrope,
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 10,
  },
});

const styles2 = StyleSheet.create({
  rowBack: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: '7%',
  },
});

// CallLogList.tsx
// import React, {useCallback, useEffect, useRef, useState, useMemo} from 'react';
// import {
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
//   Platform,
//   NativeModules,
//   TouchableOpacity,
//   Alert,
//   NativeEventEmitter,
//   RefreshControl,
//   Linking,
//   InteractionManager,
// } from 'react-native';
// import {FlashList} from '@shopify/flash-list';
// import {useDispatch, useSelector} from 'react-redux';
// import moment from 'moment';
// import axios from 'axios';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';

// import {Icons, colors, fontSize, fontType, matrics, url} from '../../../Theme';
// import {
//   getCallLogs,
//   getMiniStatus,
//   updateCallLogs,
// } from '../../../Redux/Actions/DeviceDataAction';
// import CallListExpandView from './CallListExpandView';
// import {Button, CallsTab} from '../../../Component';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../../LocalDB/ContactDB';
// import TopProfileHeader from '../ContactTab/TopProfileHeader';
// import {getSIMInfo, normalizePhoneNumber} from '../../../Utils';
// import {Gifs} from '../../../Theme/Constants';
// import {BASE_URL} from '../../../Utils/ApiConfig';
// import {useCameraPermission} from 'react-native-vision-camera';
// import FollowUpCard from '../../Profile/NewProfile/HomeScreen/FollowUpCard';
// import ServicesList from '../../Profile/NewProfile/HomeScreen/ServicesList';
// import CallRowAnimated from '../../Profile/NewProfile/components/CallActionSheet';

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// interface EnrichedCallItem {
//   // original fields
//   phoneNumber: string;
//   dateTime?: string;
//   type?: string;
//   isHeader?: boolean;
//   title?: string;
//   timestamp?: string | number;
//   recordID?: string | number;
//   profile?: string;
//   name?: string;
//   isExpand?: boolean;
//   // enriched fields
//   _displayName: string;
//   _profileImage: any | null;
//   _displayTime: string;
//   _displayDate: string;
//   _callIcon: any;
// }

// const CallLogList = React.memo((props: any) => {
//   const {} = props;
//   const dispatch = useDispatch();
//   const navigation: any = useNavigation();

//   const allCallsRaw = useSelector((state: any) => state.deviceData.allCalls);
//   const favouriteContactRaw = useSelector(
//     (state: any) => state.deviceData.favouriteContact,
//   );
//   const frequentContactsRaw = useSelector(
//     (state: any) => state.deviceData.frequentContacts,
//   );
//   const missedCallsRaw = useSelector(
//     (state: any) => state.deviceData.missedCalls,
//   );
//   const receivedCallsRaw = useSelector(
//     (state: any) => state.deviceData.receivedCalls,
//   );
//   const outgoingCallsRaw = useSelector(
//     (state: any) => state.deviceData.outgoingCalls,
//   );
//   const disconnectedCallsRaw = useSelector(
//     (state: any) => state.deviceData.disconnectedCalls,
//   );
//   const rejectedCallsRaw = useSelector(
//     (state: any) => state.deviceData.rejectedCalls,
//   );
//   const userData = useSelector((state: any) => state.user.userData);

//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const {hasPermission, requestPermission} = useCameraPermission();
//   const rowRefs = useRef<{[key: string]: any}>({});

//   const [openRowKey, setOpenRowKey] = useState<string | null>(null);
//   const [reminder, setReminder] = useState<any>(null);
//   const [error, setError] = useState('');
//   const [enrichedFrequentContacts, setEnrichedFrequentContacts] = useState<
//     EnrichedCallItem[]
//   >([]);
//   const [selectedTab, setSelectedTab] = useState<'ALL' | string>('ALL');
//   const [isLoading, setIsLoading] = useState(false);
//   const [count, setCount] = useState(1);

//   const servicesData = [
//     {name: 'Saloon', image: null},
//     {name: 'Car Mechanic', image: null},
//     {name: 'Technician', image: null},
//     {name: 'Plumber', image: null},
//     {name: 'Electrician', image: null},
//   ];

//   const {CallLogModule} = NativeModules;

//   /* =========================
//      INIT EFFECTS
//   ========================== */

//   useFocusEffect(
//     useCallback(() => {
//       dispatch(getCallLogs({limit: 250}));
//       fetchNearestReminder();
//       fetchSIMInfo();
//     }, [dispatch]),
//   );

//   useEffect(() => {
//     const eventEmitter = new NativeEventEmitter(CallLogModule);
//     const subscription = eventEmitter.addListener('onNewCallLog', () => {
//       dispatch(getCallLogs({limit: 250}));
//     });
//     return () => subscription.remove();
//   }, [CallLogModule, dispatch]);

//   /* =========================
//      HELPERS
//   ========================== */

//   const checkAllNumbersInDB = useCallback((data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);
//     if (checkContactInLocalDBNum(normalizedNumber)) {
//       return normalizedNumber;
//     }
//     if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//       return `+91${normalizedNumber}`;
//     }
//     if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//       return `0${normalizedNumber}`;
//     }
//     return null;
//   }, []);

//   const enrichItem = useCallback(
//     (item: any): EnrichedCallItem => {
//       if (item.isHeader) {
//         return {
//           ...item,
//           _displayName: item.title || '',
//           _profileImage: null,
//           _displayTime: '',
//           _displayDate: '',
//           _callIcon: Icons.call,
//         };
//       }

//       const normalized = normalizePhoneNumber(item.phoneNumber);
//       const storedNumber = checkAllNumbersInDB(normalized);
//       const data = storedNumber
//         ? getContactInLocalDBWithNumber(storedNumber)
//         : null;

//       const displayName =
//         data?.firstName && data.firstName.length > 0
//           ? `${data.firstName}${data.lastName ? ' ' + data.lastName : ''}`
//           : item.name || item.phoneNumber;

//       const profileImage = data?.profile
//         ? {uri: url.ImageURL + data.profile}
//         : item.profile
//         ? {uri: url.ImageURL + item.profile}
//         : null;

//       let time = '';
//       let date = '';
//       let icon = Icons.call;

//       if (item.dateTime) {
//         if (item.dateTime.match(/\d{2}-\d{2}-\d{4}/)) {
//           const dateTimeFormat = 'MM-DD-YYYY hh:mm A';
//           const m = moment(item.dateTime, dateTimeFormat, true);
//           if (m.isValid()) {
//             date = m.format('D MMMM YYYY');
//             time = m.format('hh:mm A');
//           }
//         } else if (
//           item.dateTime.includes('AM') ||
//           item.dateTime.includes('PM')
//         ) {
//           time = item.dateTime;
//         }

//         icon =
//           item.type === 'MISSED'
//             ? Icons.missedCall
//             : item.type === 'OUTGOING'
//             ? Icons.outgoingCall
//             : item.type === 'INCOMING'
//             ? Icons.receivedCall
//             : Icons.block;
//       }

//       return {
//         ...item,
//         _displayName: displayName,
//         _profileImage: profileImage,
//         _displayTime: time,
//         _displayDate: date,
//         _callIcon: icon,
//       };
//     },
//     [checkAllNumbersInDB],
//   );

//   // Enrich frequent contacts (their data shape is slightly different)
//   useEffect(() => {
//     if (frequentContactsRaw && frequentContactsRaw.length > 0) {
//       const processedContacts = frequentContactsRaw.map((contact: any) => {
//         const base = enrichItem(contact);
//         const normalized = checkAllNumbersInDB(contact.phoneNumber);
//         const data = normalized
//           ? getContactInLocalDBWithNumber(normalized)
//           : null;

//         const updatedProfile =
//           data?.profile != null
//             ? {uri: url.ImageURL + data.profile}
//             : base._profileImage;

//         const updatedName =
//           data?.firstName != null
//             ? `${data.firstName}${data.lastName ? ' ' + data.lastName : ''}`
//             : base._displayName;

//         return {
//           ...base,
//           profile: data?.profile || base.profile,
//           firstName: data?.firstName || contact.firstName,
//           lastName: data?.lastName || contact.lastName,
//           name: updatedName,
//           _displayName: updatedName,
//           _profileImage: updatedProfile,
//         };
//       });
//       setEnrichedFrequentContacts(processedContacts);
//     } else {
//       setEnrichedFrequentContacts([]);
//     }
//   }, [frequentContactsRaw, enrichItem, checkAllNumbersInDB]);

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

//   const handleToggle = useCallback((key: string) => {
//     setOpenRowKey(prev => (prev === key ? null : key));
//   }, []);

//   const onCall = useCallback((item: any, sim: number) => {
//     if (Platform.OS === 'android') {
//       NativeModules.DemoClass.MakeACall(
//         item.phoneNumber,
//         sim === 2 ? '1' : '0',
//       );
//     }
//   }, []);

//   const onMessageAction = useCallback(async (item: any) => {
//     try {
//       let phoneNumber = item.phoneNumber;

//       let numericOnly = phoneNumber.replace(/[^\d]/g, '');
//       if (numericOnly.startsWith('0')) numericOnly = numericOnly.substring(1);
//       if (!numericOnly.startsWith('91') && numericOnly.length === 10) {
//         numericOnly = `91${numericOnly}`;
//       }

//       const whatsappChatUrl = `https://wa.me/${numericOnly}`;
//       const canOpen = await Linking.canOpenURL(whatsappChatUrl);

//       if (canOpen) {
//         await Linking.openURL(whatsappChatUrl);
//       } else {
//         Alert.alert('Error', 'WhatsApp is not installed');
//       }
//     } catch (error) {
//       console.error('WhatsApp Action Failed:', error);
//       Alert.alert('Error', 'Unable to open WhatsApp');
//     }
//   }, []);

//   const onChangeTab = useCallback((text: string) => {
//     setSelectedTab(text);
//   }, []);

//   const listEmptyComponent = () => {
//     return (
//       <View style={styles.listEmptyView}>
//         <Text>No contact to display</Text>
//       </View>
//     );
//   };

//   const getFormattedDateTime = (reminder: any) => {
//     if (!reminder?.eventData?.time) {
//       return {date: '-------', time: '-- / --'};
//     }
//     const dateObj = moment(reminder.eventData.time);
//     if (dateObj.isSame(moment(), 'day')) {
//       return {date: 'Today', time: dateObj.format('hh:mm A')};
//     } else if (dateObj.isSame(moment().add(1, 'day'), 'day')) {
//       return {date: 'Tomorrow', time: dateObj.format('hh:mm A')};
//     }
//     return {
//       date: dateObj.format('DD-MM-YYYY'),
//       time: dateObj.format('hh:mm A'),
//     };
//   };

//   const {date, time} = getFormattedDateTime(reminder);

//   const tabs = useMemo(
//     () => [
//       {id: 'ALL', title: 'All Calls'},
//       {id: 'UNCONNECTED', title: 'Not Connected'},
//       {id: 'MISSED', title: 'Missed'},
//       {id: 'INCOMING', title: 'Received'},
//       {id: 'OUTGOING', title: 'Outgoing'},
//       {id: 'UNKNOWN', title: 'Rejected'},
//       {id: 'FAVORITES', title: 'Favorites'},
//       {id: 'FREQUENT', title: 'Frequent'},
//     ],
//     [],
//   );

//   /* =========================
//      ENRICH ALL LISTS
//   ========================== */

//   const processedAllCalls = useMemo(
//     () => (allCallsRaw || []).map(enrichItem),
//     [allCallsRaw, enrichItem],
//   );
//   const processedMissedCalls = useMemo(
//     () => (missedCallsRaw || []).map(enrichItem),
//     [missedCallsRaw, enrichItem],
//   );
//   const processedReceivedCalls = useMemo(
//     () => (receivedCallsRaw || []).map(enrichItem),
//     [receivedCallsRaw, enrichItem],
//   );
//   const processedOutgoingCalls = useMemo(
//     () => (outgoingCallsRaw || []).map(enrichItem),
//     [outgoingCallsRaw, enrichItem],
//   );
//   const processedRejectedCalls = useMemo(
//     () => (rejectedCallsRaw || []).map(enrichItem),
//     [rejectedCallsRaw, enrichItem],
//   );
//   const processedDisconnectedCalls = useMemo(
//     () => (disconnectedCallsRaw || []).map(enrichItem),
//     [disconnectedCallsRaw, enrichItem],
//   );
//   const processedFavouriteContact = useMemo(
//     () => (favouriteContactRaw || []).map(enrichItem),
//     [favouriteContactRaw, enrichItem],
//   );

//   const listData: EnrichedCallItem[] = useMemo(() => {
//     switch (selectedTab) {
//       case 'ALL':
//         return processedAllCalls;
//       case 'MISSED':
//         return processedMissedCalls;
//       case 'INCOMING':
//         return processedReceivedCalls;
//       case 'OUTGOING':
//         return processedOutgoingCalls;
//       case 'UNKNOWN':
//         return processedRejectedCalls;
//       case 'UNCONNECTED':
//         return processedDisconnectedCalls;
//       case 'FAVORITES':
//         return processedFavouriteContact;
//       case 'FREQUENT':
//         return enrichedFrequentContacts;
//       default:
//         return processedAllCalls;
//     }
//   }, [
//     selectedTab,
//     processedAllCalls,
//     processedMissedCalls,
//     processedReceivedCalls,
//     processedOutgoingCalls,
//     processedRejectedCalls,
//     processedDisconnectedCalls,
//     processedFavouriteContact,
//     enrichedFrequentContacts,
//   ]);

//   /* =========================
//      ROW HANDLERS
//   ========================== */

//   const getNameforContact = useCallback((item: EnrichedCallItem) => {
//     return item._displayName || item.phoneNumber;
//   }, []);

//   const onPressRow = useCallback(
//     (item: any, index: number, number: number) => {
//       if (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT') {
//         // Keep this as is, but avoid heavy logic inside immediately
//         // If heavy, wrap in InteractionManager
//         InteractionManager.runAfterInteractions(() => {
//           let numbr = checkAllNumbersInDB(item.phoneNumber);
//           let data = numbr ? getContactInLocalDBWithNumber(numbr) : null;

//           if (data != undefined) {
//             if (data.profileType == 2) {
//               navigation.navigate('BusinessProfile', {
//                 data: data,
//                 comingFrom: 'savedContact',
//                 keyboard: '',
//                 timeline: false,
//               });
//             } else {
//               navigation.navigate('CompleteProfile', {
//                 data: data,
//                 comingFrom: 'savedContact',
//                 timeline: false,
//               });
//             }
//           } else {
//             let ob = {
//               alternateNumber: item.phoneNumber,
//               availabilityStatus: '',
//               bloodGroup: '',
//               businessUser: {},
//               company: '',
//               currentCity: '',
//               defaultNumber: item.phoneNumber,
//               designation: '',
//               emailId: '',
//               firstName: item.name,
//               groups: '[{"id":1,"name":"Public"}]',
//               homeCity: '',
//               id: '',
//               isAlreadyRegistered: false,
//               isBlock: false,
//               isBusinessUser: false,
//               isFavourite: false,
//               isSpam: false,
//               lastName: '',
//               phoneNumber: item.phoneNumber,
//               profile: '',
//               recordID: '13757',
//               upiId: '',
//               userId: '',
//               userQr: '',
//               userStatus: '',
//             };
//             navigation.navigate('CompleteProfile', {
//               data: ob,
//               comingFrom: 'recentscreen',
//               timeline: false,
//             });
//           }
//         });
//       } else {
//         const payload = {
//           item: item,
//           index: index,
//           type: 'expand',
//           selectedTab: selectedTab,
//         };
//         dispatch(getMiniStatus(number));
//         InteractionManager.runAfterInteractions(() => {
//           dispatch(updateCallLogs(payload));
//         });
//       }
//     },
//     [selectedTab, navigation, dispatch, checkAllNumbersInDB],
//   );

//   /* =========================
//      FLASHLIST RENDER ITEM
//   ========================== */

//   const renderItem = useCallback(
//     ({item, index}: {item: EnrichedCallItem; index: number}) => {
//       if (item.isHeader) {
//         return <Text style={styles.headerTitle}>{item.title}</Text>;
//       }

//       const uniqueKey =
//         item.timestamp?.toString() ||
//         item.recordID?.toString() ||
//         `${item.phoneNumber}-${index}`;
//       const isOpen = openRowKey === uniqueKey;

//       const isContactTab =
//         selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT';

//       const displayTime = item._displayTime || item.dateTime || '';

//       return (
//         <View>
//           <CallRowAnimated
//             item={item}
//             isOpen={isOpen}
//             onToggle={() => handleToggle(uniqueKey)}
//             onRowPress={() =>
//               onPressRow(item, index, parseFloat(item.phoneNumber) || 0)
//             }
//             onCall={onCall}
//             simInfoList={simInfoList}
//             onMessage={onMessageAction}
//             getNameforContact={getNameforContact}
//             callIcon={isContactTab ? Icons.contactt : item._callIcon}
//             profileImage={item._profileImage}
//           />
//           {item.isExpand && <CallListExpandView item={item} />}
//         </View>
//       );
//     },
//     [
//       openRowKey,
//       handleToggle,
//       onPressRow,
//       onCall,
//       simInfoList,
//       onMessageAction,
//       getNameforContact,
//       selectedTab,
//     ],
//   );

//   /* =========================
//      HEADER
//   ========================== */

//   const HeaderComponent = useCallback(
//     () => (
//       <View>
//         <View style={{marginTop: '2%', marginHorizontal: '3%'}}>
//           <TouchableOpacity
//             activeOpacity={0.9}
//             onPress={() => {
//               navigation.navigate('Timeline', {isfollow: true});
//               (global as any).isfollow = 'true';
//             }}>
//             <FollowUpCard
//               service="Car Service from Nat’s Garage"
//               time={`${date} • ${time}`}
//               assignedTo={userData?.firstName ? userData.firstName : 'User'}
//               status="Follow Up"
//             />
//           </TouchableOpacity>
//         </View>
//         <View style={{marginTop: '2%', marginHorizontal: '3%'}}>
//           <ServicesList services={servicesData} />
//         </View>
//         <View
//           style={{
//             flex: 1,
//             flexDirection: 'row',
//             marginHorizontal: '2%',
//           }}
//         />
//         <Text style={styles.recentcall}>Recent Calls</Text>
//         <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
//       </View>
//     ),
//     [navigation, date, time, userData, tabs, selectedTab, onChangeTab],
//   );

//   /* =========================
//      PAGINATION
//   ========================== */

//   const onEndReached = () => {
//     if (!isLoading) {
//       setIsLoading(true);
//       setCount(prevCount => {
//         const newCount = prevCount + 1;
//         // Ideally: implement real pagination in your API/redux and append
//         dispatch(getCallLogs({limit: newCount * 400}));
//         return newCount;
//       });
//       setTimeout(() => setIsLoading(false), 500);
//     }
//   };

//   return (
//     <>
//       <TopProfileHeader />
//       <FlashList
//         showsVerticalScrollIndicator={false}
//         data={listData}
//         contentContainerStyle={{paddingBottom: 70}}
//         estimatedItemSize={80}
//         keyboardShouldPersistTaps="handled"
//         overScrollMode="never"
//         renderItem={renderItem}
//         ListEmptyComponent={listEmptyComponent}
//         ListFooterComponent={
//           <View style={{paddingBottom: 20, alignItems: 'center'}}>
//             <Button
//               title={'See More'}
//               buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
//               titleExtStyle={[styles.saveTitle]}
//               onPress={() => navigation.navigate('CallHistoryList')}
//             />
//           </View>
//         }
//         keyExtractor={(item: any, index) =>
//           item.timestamp?.toString() ||
//           item.recordID?.toString() ||
//           `${item.phoneNumber}-${index}`
//         }
//         ListHeaderComponent={<HeaderComponent />}
//         onEndReached={onEndReached}
//         onEndReachedThreshold={0.5}
//         extraData={openRowKey}
//       />
//     </>
//   );
// });

// export default CallLogList;

// const styles = StyleSheet.create({
//   recentcall: {
//     fontSize: fontSize.font16,
//     marginHorizontal: '3%',
//     marginTop: '2%',
//     fontFamily: fontType.manrope,
//     marginBottom: '-2%',
//   },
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
//   qrCode: {
//     height: (matrics.screenWidth * 8) / 100,
//     width: (matrics.screenWidth * 8) / 100,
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
//   leftView: {
//     backgroundColor: Colors.rgba_0_119_12_03,
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'flex-end',
//     paddingRight: '10%',
//   },
//   leftText: {
//     color: 'black',
//     textAlign: 'right',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font16,
//     fontWeight: '500',
//     lineHeight: 24,
//   },
//   simText: {
//     color: 'black',
//     textAlign: 'center',
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: '800',
//     fontSize: fontSize.font16,
//     marginRight: '5%',
//   },
//   headerTitle: {
//     color: Colors.hex_292929,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.manrope,
//     marginLeft: 20,
//     marginTop: 10,
//     marginBottom: 10,
//   },
// });

// // styles2 for SwipeList if still used elsewhere
// export const styles2 = StyleSheet.create({
//   rowBack: {
//     alignItems: 'center',
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginRight: '7%',
//   },
// });

// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
//   useMemo,
// } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   Platform,
//   NativeModules,
//   TouchableOpacity,
//   Alert,
//   NativeEventEmitter,
//   Linking,
//   InteractionManager,
// } from 'react-native';
// import {FlashList} from '@shopify/flash-list';
// import {useDispatch, useSelector} from 'react-redux';
// import moment from 'moment';
// import axios from 'axios';
// import {useFocusEffect, useNavigation} from '@react-navigation/native';

// import {
//   Icons,
//   colors,
//   fontSize,
//   fontType,
//   matrics,
//   url,
// } from '../../../Theme';
// import {
//   getCallLogs,
//   getMiniStatus,
//   updateCallLogs,
// } from '../../../Redux/Actions/DeviceDataAction';
// import {Button, CallsTab} from '../../../Component';
// import {
//   checkContactInLocalDBNum,
//   getContactInLocalDBWithNumber,
// } from '../../../LocalDB/ContactDB';
// import TopProfileHeader from '../ContactTab/TopProfileHeader';
// import {getSIMInfo, normalizePhoneNumber} from '../../../Utils';
// import {BASE_URL} from '../../../Utils/ApiConfig';
// import {useCameraPermission} from 'react-native-vision-camera';
// import FollowUpCard from '../../Profile/NewProfile/HomeScreen/FollowUpCard';
// import ServicesList from '../../Profile/NewProfile/HomeScreen/ServicesList';
// import CallLogItem from './CallLogItem'; // The new optimized item component

// interface SIMInfo {
//   carrierName: string;
//   simSlotIndex: number;
// }

// interface EnrichedCallItem {
//   phoneNumber: string;
//   dateTime?: string;
//   type?: string;
//   isHeader?: boolean;
//   title?: string;
//   timestamp?: string | number;
//   recordID?: string | number;
//   profile?: string;
//   name?: string;
//   isExpand?: boolean;
//   _displayName: string;
//   _profileImage: any | null;
//   _displayTime: string;
//   _displayDate: string;
//   _callIcon: any;
// }

// const CallLogList = React.memo((props: any) => {
//   const dispatch = useDispatch();
//   const navigation: any = useNavigation();

//   // --- REDUX SELECTORS ---
//   const allCallsRaw = useSelector((state: any) => state.deviceData.allCalls);
//   const favouriteContactRaw = useSelector(
//     (state: any) => state.deviceData.favouriteContact,
//   );
//   const frequentContactsRaw = useSelector(
//     (state: any) => state.deviceData.frequentContacts,
//   );
//   const missedCallsRaw = useSelector(
//     (state: any) => state.deviceData.missedCalls,
//   );
//   const receivedCallsRaw = useSelector(
//     (state: any) => state.deviceData.receivedCalls,
//   );
//   const outgoingCallsRaw = useSelector(
//     (state: any) => state.deviceData.outgoingCalls,
//   );
//   const disconnectedCallsRaw = useSelector(
//     (state: any) => state.deviceData.disconnectedCalls,
//   );
//   const rejectedCallsRaw = useSelector(
//     (state: any) => state.deviceData.rejectedCalls,
//   );
//   const userData = useSelector((state: any) => state.user.userData);

//   // --- LOCAL STATE ---
//   const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
//   const {hasPermission, requestPermission} = useCameraPermission();
//   const [openRowKey, setOpenRowKey] = useState<string | null>(null);
//   const [reminder, setReminder] = useState<any>(null);
//   const [enrichedFrequentContacts, setEnrichedFrequentContacts] = useState<
//     EnrichedCallItem[]
//   >([]);
//   const [selectedTab, setSelectedTab] = useState<'ALL' | string>('ALL');
//   const [isLoading, setIsLoading] = useState(false);
//   const [count, setCount] = useState(1);

//   const {CallLogModule} = NativeModules;

//   // --- CONSTANT DATA ---
//   const servicesData = useMemo(
//     () => [
//       {name: 'Saloon', image: null},
//       {name: 'Car Mechanic', image: null},
//       {name: 'Technician', image: null},
//       {name: 'Plumber', image: null},
//       {name: 'Electrician', image: null},
//     ],
//     [],
//   );

//   const tabs = useMemo(
//     () => [
//       {id: 'ALL', title: 'All Calls'},
//       {id: 'UNCONNECTED', title: 'Not Connected'},
//       {id: 'MISSED', title: 'Missed'},
//       {id: 'INCOMING', title: 'Received'},
//       {id: 'OUTGOING', title: 'Outgoing'},
//       {id: 'UNKNOWN', title: 'Rejected'},
//       {id: 'FAVORITES', title: 'Favorites'},
//       {id: 'FREQUENT', title: 'Frequent'},
//     ],
//     [],
//   );

//   /* =========================
//       INIT EFFECTS
//   ========================== */

//   useFocusEffect(
//     useCallback(() => {
//       // Defer heavy API calls until after screen transition/interactions
//       InteractionManager.runAfterInteractions(() => {
//         dispatch(getCallLogs({limit: 250}));
//         fetchNearestReminder();
//         fetchSIMInfo();
//       });
//     }, [dispatch]),
//   );

//   useEffect(() => {
//     const eventEmitter = new NativeEventEmitter(CallLogModule);
//     const subscription = eventEmitter.addListener('onNewCallLog', () => {
//       dispatch(getCallLogs({limit: 250}));
//     });
//     return () => subscription.remove();
//   }, [CallLogModule, dispatch]);

//   /* =========================
//       HELPERS
//   ========================== */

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
//       // console.error(err)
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

//   const checkAllNumbersInDB = useCallback((data: any) => {
//     const normalizedNumber = normalizePhoneNumber(data);
//     if (checkContactInLocalDBNum(normalizedNumber)) {
//       return normalizedNumber;
//     }
//     if (checkContactInLocalDBNum(`+91${normalizedNumber}`)) {
//       return `+91${normalizedNumber}`;
//     }
//     if (checkContactInLocalDBNum(`0${normalizedNumber}`)) {
//       return `0${normalizedNumber}`;
//     }
//     return null;
//   }, []);

//   // Optimized enrichment: avoid heavy logic if not needed
//   const enrichItem = useCallback(
//     (item: any): EnrichedCallItem => {
//       if (item.isHeader) {
//         return {
//           ...item,
//           _displayName: item.title || '',
//           _profileImage: null,
//           _displayTime: '',
//           _displayDate: '',
//           _callIcon: Icons.call,
//         };
//       }

//       // Fast normalize
//       const normalized = normalizePhoneNumber(item.phoneNumber);
//       // DB check
//       const storedNumber = checkAllNumbersInDB(normalized);
//       const data = storedNumber
//         ? getContactInLocalDBWithNumber(storedNumber)
//         : null;

//       const displayName =
//         data?.firstName && data.firstName.length > 0
//           ? `${data.firstName}${data.lastName ? ' ' + data.lastName : ''}`
//           : item.name || item.phoneNumber;

//       const profileImage = data?.profile
//         ? {uri: url.ImageURL + data.profile}
//         : item.profile
//         ? {uri: url.ImageURL + item.profile}
//         : null;

//       let time = '';
//       let date = '';
//       let icon = Icons.call;

//       if (item.dateTime) {
//         // Fast date parsing check
//         if (item.dateTime.length > 10 && item.dateTime.includes('-')) {
//           const dateTimeFormat = 'MM-DD-YYYY hh:mm A';
//           const m = moment(item.dateTime, dateTimeFormat, true);
//           if (m.isValid()) {
//             date = m.format('D MMMM YYYY');
//             time = m.format('hh:mm A');
//           }
//         } else {
//           time = item.dateTime;
//         }

//         icon =
//           item.type === 'MISSED'
//             ? Icons.missedCall
//             : item.type === 'OUTGOING'
//             ? Icons.outgoingCall
//             : item.type === 'INCOMING'
//             ? Icons.receivedCall
//             : Icons.block;
//       }

//       return {
//         ...item,
//         _displayName: displayName,
//         _profileImage: profileImage,
//         _displayTime: time,
//         _displayDate: date,
//         _callIcon: icon,
//       };
//     },
//     [checkAllNumbersInDB],
//   );

//   // Enrich frequent contacts
//   useEffect(() => {
//     if (frequentContactsRaw && frequentContactsRaw.length > 0) {
//       const processedContacts = frequentContactsRaw.map((contact: any) => {
//         const base = enrichItem(contact);
//         const normalized = checkAllNumbersInDB(contact.phoneNumber);
//         const data = normalized
//           ? getContactInLocalDBWithNumber(normalized)
//           : null;

//         const updatedProfile =
//           data?.profile != null
//             ? {uri: url.ImageURL + data.profile}
//             : base._profileImage;

//         const updatedName =
//           data?.firstName != null
//             ? `${data.firstName}${data.lastName ? ' ' + data.lastName : ''}`
//             : base._displayName;

//         return {
//           ...base,
//           profile: data?.profile || base.profile,
//           firstName: data?.firstName || contact.firstName,
//           lastName: data?.lastName || contact.lastName,
//           name: updatedName,
//           _displayName: updatedName,
//           _profileImage: updatedProfile,
//         };
//       });
//       setEnrichedFrequentContacts(processedContacts);
//     } else {
//       setEnrichedFrequentContacts([]);
//     }
//   }, [frequentContactsRaw, enrichItem, checkAllNumbersInDB]);

//   /* =========================
//       HANDLERS
//   ========================== */

//   const handleToggle = useCallback((key: string) => {
//     setOpenRowKey(prev => (prev === key ? null : key));
//   }, []);

//   const onCall = useCallback((item: any, sim: number) => {
//     if (Platform.OS === 'android') {
//       NativeModules.DemoClass.MakeACall(
//         item.phoneNumber,
//         sim === 2 ? '1' : '0',
//       );
//     }
//   }, []);

//   const onMessageAction = useCallback(async (item: any) => {
//     try {
//       let phoneNumber = item.phoneNumber;
//       let numericOnly = phoneNumber.replace(/[^\d]/g, '');
//       if (numericOnly.startsWith('0'))
//         numericOnly = numericOnly.substring(1);
//       if (!numericOnly.startsWith('91') && numericOnly.length === 10) {
//         numericOnly = `91${numericOnly}`;
//       }
//       const whatsappChatUrl = `https://wa.me/${numericOnly}`;
//       const canOpen = await Linking.canOpenURL(whatsappChatUrl);
//       if (canOpen) {
//         await Linking.openURL(whatsappChatUrl);
//       } else {
//         Alert.alert('Error', 'WhatsApp is not installed');
//       }
//     } catch (error) {
//       console.error('WhatsApp Action Failed:', error);
//       Alert.alert('Error', 'Unable to open WhatsApp');
//     }
//   }, []);

//   const onChangeTab = useCallback((text: string) => {
//     // requestAnimationFrame ensures UI responds to tap before heavy list switch
//     requestAnimationFrame(() => {
//       setSelectedTab(text);
//     });
//   }, []);

//   const getFormattedDateTime = (reminder: any) => {
//     if (!reminder?.eventData?.time) {
//       return {date: '-------', time: '-- / --'};
//     }
//     const dateObj = moment(reminder.eventData.time);
//     if (dateObj.isSame(moment(), 'day')) {
//       return {date: 'Today', time: dateObj.format('hh:mm A')};
//     } else if (dateObj.isSame(moment().add(1, 'day'), 'day')) {
//       return {date: 'Tomorrow', time: dateObj.format('hh:mm A')};
//     }
//     return {
//       date: dateObj.format('DD-MM-YYYY'),
//       time: dateObj.format('hh:mm A'),
//     };
//   };

//   const {date, time} = getFormattedDateTime(reminder);

//   // ===== OPTIMIZED TAP HANDLER =====
//   const onPressRow = useCallback(
//     (item: any, index: number) => {
//       const isFavOrFrequent =
//         selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT';

//       if (isFavOrFrequent) {
//         // Navigation Logic: Defer slightly to allow ripple animation
//         requestAnimationFrame(() => {
//           let numbr = checkAllNumbersInDB(item.phoneNumber);
//           let data = numbr ? getContactInLocalDBWithNumber(numbr) : null;

//           if (data != undefined) {
//             if (data.profileType == 2) {
//               navigation.navigate('BusinessProfile', {
//                 data: data,
//                 comingFrom: 'savedContact',
//                 keyboard: '',
//                 timeline: false,
//               });
//             } else {
//               navigation.navigate('CompleteProfile', {
//                 data: data,
//                 comingFrom: 'savedContact',
//                 timeline: false,
//               });
//             }
//           } else {
//             let ob = {
//               alternateNumber: item.phoneNumber,
//               // ... fill defaults ...
//               defaultNumber: item.phoneNumber,
//               firstName: item.name,
//               phoneNumber: item.phoneNumber,
//               // ...
//             };
//             navigation.navigate('CompleteProfile', {
//               data: ob,
//               comingFrom: 'recentscreen',
//               timeline: false,
//             });
//           }
//         });
//       } else {
//         // Expand Logic: Update UI immediately, fetch status in background
//         const number = parseFloat(item.phoneNumber) || 0;
//         const payload = {
//           item: item,
//           index: index,
//           type: 'expand',
//           selectedTab: selectedTab,
//         };

//         // 1. Update Redux/UI Immediately
//         dispatch(updateCallLogs(payload));

//         // 2. Fetch Status in background (don't block UI)
//         InteractionManager.runAfterInteractions(() => {
//           dispatch(getMiniStatus(number));
//         });
//       }
//     },
//     [selectedTab, navigation, dispatch, checkAllNumbersInDB],
//   );

//   /* =========================
//       DATA LISTS MEMO
//   ========================== */

//   const processedAllCalls = useMemo(
//     () => (allCallsRaw || []).map(enrichItem),
//     [allCallsRaw, enrichItem],
//   );
//   const processedMissedCalls = useMemo(
//     () => (missedCallsRaw || []).map(enrichItem),
//     [missedCallsRaw, enrichItem],
//   );
//   const processedReceivedCalls = useMemo(
//     () => (receivedCallsRaw || []).map(enrichItem),
//     [receivedCallsRaw, enrichItem],
//   );
//   const processedOutgoingCalls = useMemo(
//     () => (outgoingCallsRaw || []).map(enrichItem),
//     [outgoingCallsRaw, enrichItem],
//   );
//   const processedRejectedCalls = useMemo(
//     () => (rejectedCallsRaw || []).map(enrichItem),
//     [rejectedCallsRaw, enrichItem],
//   );
//   const processedDisconnectedCalls = useMemo(
//     () => (disconnectedCallsRaw || []).map(enrichItem),
//     [disconnectedCallsRaw, enrichItem],
//   );
//   const processedFavouriteContact = useMemo(
//     () => (favouriteContactRaw || []).map(enrichItem),
//     [favouriteContactRaw, enrichItem],
//   );

//   const listData: EnrichedCallItem[] = useMemo(() => {
//     switch (selectedTab) {
//       case 'ALL':
//         return processedAllCalls;
//       case 'MISSED':
//         return processedMissedCalls;
//       case 'INCOMING':
//         return processedReceivedCalls;
//       case 'OUTGOING':
//         return processedOutgoingCalls;
//       case 'UNKNOWN':
//         return processedRejectedCalls;
//       case 'UNCONNECTED':
//         return processedDisconnectedCalls;
//       case 'FAVORITES':
//         return processedFavouriteContact;
//       case 'FREQUENT':
//         return enrichedFrequentContacts;
//       default:
//         return processedAllCalls;
//     }
//   }, [
//     selectedTab,
//     processedAllCalls,
//     processedMissedCalls,
//     processedReceivedCalls,
//     processedOutgoingCalls,
//     processedRejectedCalls,
//     processedDisconnectedCalls,
//     processedFavouriteContact,
//     enrichedFrequentContacts,
//   ]);

//   /* =========================
//       COMPONENTS & RENDER
//   ========================== */

//   const listEmptyComponent = () => {
//     return (
//       <View style={styles.listEmptyView}>
//         <Text>No contact to display</Text>
//       </View>
//     );
//   };

//   const HeaderComponent = useCallback(
//     () => (
//       <View>
//         <View style={{marginTop: '2%', marginHorizontal: '3%'}}>
//           <TouchableOpacity
//             activeOpacity={0.9}
//             onPress={() => {
//               navigation.navigate('Timeline', {isfollow: true});
//               (global as any).isfollow = 'true';
//             }}>
//             <FollowUpCard
//               service="Car Service from Nat’s Garage"
//               time={`${date} • ${time}`}
//               assignedTo={userData?.firstName ? userData.firstName : 'User'}
//               status="Follow Up"
//             />
//           </TouchableOpacity>
//         </View>
//         <View style={{marginTop: '2%', marginHorizontal: '3%'}}>
//           <ServicesList services={servicesData} />
//         </View>
//         <View
//           style={{
//             flex: 1,
//             flexDirection: 'row',
//             marginHorizontal: '2%',
//           }}
//         />
//         <Text style={styles.recentcall}>Recent Calls</Text>
//         <CallsTab
//           data={tabs}
//           selectedTab={selectedTab}
//           onPress={onChangeTab}
//         />
//       </View>
//     ),
//     [navigation, date, time, userData, tabs, selectedTab, onChangeTab],
//   );

//   const onEndReached = () => {
//     if (!isLoading) {
//       setIsLoading(true);
//       setCount(prevCount => {
//         const newCount = prevCount + 1;
//         dispatch(getCallLogs({limit: newCount * 400}));
//         return newCount;
//       });
//       setTimeout(() => setIsLoading(false), 500);
//     }
//   };

//   // --- RENDER ITEM USING NEW COMPONENT ---
//   const renderItem = useCallback(
//     ({item, index}: {item: EnrichedCallItem; index: number}) => {
//       return (
//         <CallLogItem
//           item={item}
//           index={index}
//           openRowKey={openRowKey}
//           onToggle={handleToggle}
//           onPressRow={onPressRow}
//           onCall={onCall}
//           onMessage={onMessageAction}
//           simInfoList={simInfoList}
//           getNameforContact={itm => itm._displayName || itm.phoneNumber}
//           isContactTab={selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT'}
//         />
//       );
//     },
//     [
//       openRowKey,
//       handleToggle,
//       onPressRow,
//       onCall,
//       onMessageAction,
//       simInfoList,
//       selectedTab,
//     ],
//   );

//   return (
//     <>
//       <TopProfileHeader />
//       <FlashList
//         showsVerticalScrollIndicator={false}
//         data={listData}
//         contentContainerStyle={{paddingBottom: 70}}
        
//         // --- PERFORMANCE OPTIMIZATIONS ---
//         estimatedItemSize={72} 
//         drawDistance={matrics.screenHeight * 2} // Render ahead to avoid white screens
//         removeClippedSubviews={true} // Unmount views that are off screen
        
//         keyboardShouldPersistTaps="handled"
//         overScrollMode="never"
//         renderItem={renderItem}
//         ListEmptyComponent={listEmptyComponent}
//         ListFooterComponent={
//           <View style={{paddingBottom: 20, alignItems: 'center'}}>
//             <Button
//               title={'See More'}
//               buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
//               titleExtStyle={[styles.saveTitle]}
//               onPress={() => navigation.navigate('CallHistoryList')}
//             />
//           </View>
//         }
//         keyExtractor={(item: any, index) =>
//           item.recordID
//             ? item.recordID.toString()
//             : `${item.phoneNumber}-${index}-${item.timestamp}`
//         }
//         ListHeaderComponent={<HeaderComponent />}
//         onEndReached={onEndReached}
//         onEndReachedThreshold={0.5}
//         extraData={openRowKey}
//       />
//     </>
//   );
// });

// export default CallLogList;

// const styles = StyleSheet.create({
//   recentcall: {
//     fontSize: fontSize.font16,
//     marginHorizontal: '3%',
//     marginTop: '2%',
//     fontFamily: fontType.manrope,
//     marginBottom: '-2%',
//   },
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
//   headerTitle: {
//     color: Colors.hex_292929,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.manrope,
//     marginLeft: 20,
//     marginTop: 10,
//     marginBottom: 10,
//   },
// });