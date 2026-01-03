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
import {Icons, colors, fontSize, fontType, matrics} from '../../../Theme';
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
import ServicesList from '../../Profile/NewProfile/HomeScreen/ServicesList';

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
  // const swipeListViewRef = useRef<SwipeListViewRef>(null);
  const rowRefs = useRef<{[key: string]: any}>({});

  const [isSwiping, setSwiping] = useState(false);
  const [count, setCount] = useState(1);
  const [openRowKey, setOpenRowKey] = useState<string | null>(null); // Track the currently open row

  const [reminder, setReminder] = useState(null);
  const [error, setError] = useState('');
  const [enrichedFrequentContacts, setEnrichedFrequentContacts] = useState([]);
  const [searchText, setSearchText] = useState('');

  const servicesData = [
    { name: 'Saloon', image: null }, // You can add image URLs here
    { name: 'Car Mechanic', image: null },
    { name: 'Technician', image: null },
    { name: 'Plumber', image: null },
    { name: 'Electrician', image: null },
  ];

  // const [refreshing, setRefreshing] = useState(false); // State to track refresh status

  // const onRefresh = () => {
  //     setRefreshing(true);

  //     // Simulate an API call or data update
  //     setTimeout(() => {
  //       // Refresh data here (e.g., fetch new data from API)
  //       // dispatch(getGlobalTimeline({page: 1,type:"reminder"}))
  //       setRefreshing(false); // End the refreshing animation
  //     }, ); // Simulated delay
  //   };

  // console.log('allCalls', JSON.stringify(allCalls));
  const {CallLogModule} = NativeModules;
  const userData = useSelector((state: any) => state.user.userData);

  useFocusEffect(
    useCallback(() => {
      dispatch(getCallLogs({limit: 250}));

      fetchNearestReminder();
      fetchSIMInfo();
    }, []),
  );
  // --- LOGIC FROM FavoriteView.tsx ---
  // Process frequent contacts to attach names from Local DB whenever frequentContacts changes
  useEffect(() => {
    if (frequentContacts && frequentContacts.length > 0) {
      const processedContacts = frequentContacts.map((contact: any) => {
        // Create a copy to avoid mutating Redux state directly
        let newContact = {...contact}; 
        let numbr = checkAllNumbersInDB(newContact.phoneNumber);
        let data = getContactInLocalDBWithNumber(numbr);

        if (data != null && data.profile != null) {
          newContact.profile = data.profile;
        }
        if (data?.firstName) {
            newContact.firstName = data.firstName;
            newContact.lastName = data.lastName;
            // Map name for the list view logic
            newContact.name = data.firstName + (data.lastName ? ' ' + data.lastName : '');
        }
        return newContact;
      });
      setEnrichedFrequentContacts(processedContacts);
    } else {
        setEnrichedFrequentContacts([]);
    }
  }, [frequentContacts]);

  const fetchNearestReminder = async () => {
    try {
      const response = await axios.get(BASE_URL + 'getNearestReminder', {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'bearer-token': userData?.token,
        },
      });
      // console.log("getNearestReminder",JSON.stringify(response));

      if (
        response.data.status === 'success' &&
        Object.keys(response.data.data).length > 0
      ) {
        setReminder(response.data.data);
      } else {
        setReminder(null); // No reminder data available
      }
    } catch (err) {
      setError('Failed to fetch reminder. Please check your network.');
    } finally {
      // setLoading(false);
    }
  };

  const fetchSIMInfo = async () => {
    try {
      const result: any = await getSIMInfo();
      console.log('result', JSON.stringify(result));

      setSimInfoList(result); // Save in state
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

  const onSwipeLeft = (item: any) => {
    console.log('left');
    if (simInfoList.length > 0) {
      if (Platform.OS === 'android') {
        console.log('num', item.phoneNumber);

        NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
      }
    }
  };

  const {DemoClass} = NativeModules;

  // useEffect(() => {
  //   const eventEmitter = new NativeEventEmitter(DemoClass);

  //   const subscription = eventEmitter.addListener('CALL_STATUS', status => {
  //     console.log('Call Status: ', status);

  //     if (status === 'IDLE') {
  //       // Alert.alert("Call Ended", "You can now make another call.");
  //     }
  //   });

  //   return () => subscription.remove();
  // }, []);

  // Handler for swipe right gesture
  const onCall = (item: any,sim:number) => {
    console.log('right');

    if (Platform.OS === 'android') {
      console.log('num', item.phoneNumber);
      if (sim == 2) {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '1');
      } else {
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
      }
    }
  };

  // console.log("all calls"+JSON.stringify(allCalls));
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
  const navigation: any = useNavigation();

  const [selectedTab, setSelectedTab] = useState('ALL');

  const tabs = [
    {id: 'ALL', title: 'All Calls'},
    {id: 'UNCONNECTED', title: 'Not Connected'},
    {id: 'MISSED', title: 'Missed'},
    {id: 'INCOMING', title: 'Received'},
    {id: 'OUTGOING', title: 'Outgoing'},
    {id: 'UNKNOWN', title: 'Rejected'},
    {id: 'FAVORITES', title: 'Favorites'}, // Added
    {id: 'FREQUENT', title: 'Frequent'},   // Added
  ];

function onPress(item: any, index: number, number: number) {
    // If it's a contact (Fav/Freq), we might not have 'expand' logic or mini status
    // If you want to open their profile:
    if (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT') {
         CheckDetail(item);
    } else {
        // Existing logic for Call Logs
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
    console.log('itemmm', item);
    let numbr = checkAllNumbersInDB(item.phoneNumber);

    let data = getContactInLocalDBWithNumber(numbr);
    // console.log('data', JSON.stringify(data));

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
    // console.log('data', data);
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

  const getNameforContact = (item: any) => {
    // Optimization: If item already has a resolved name (from our logic above), use it
    if(item.name && (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT')) return item.name;
    if(item.firstName && (selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT')) return item.firstName + ' ' + (item.lastName || '');
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    // console.log('numb', numbr);
    // if (!numbr) {
    let data = getContactInLocalDBWithNumber(numbr);

    // console.log('data', JSON.stringify(data));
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

  const leftContent = (
    <View style={styles.leftView}>
      {simInfoList.length > 0}
      <Text style={styles.leftText}>Calling from</Text>
      <Text style={styles.simText}>
        Sim {simInfoList.length > 0 ? simInfoList[0].carrierName : ''}
      </Text>
    </View>
  );

  const rightContent = (
    <View style={[styles.leftView, {alignItems: 'flex-start'}]}>
      <Text style={[styles.leftText, {textAlign: 'left', marginLeft: '5%'}]}>
        Calling from
      </Text>
      <Text style={[styles.simText, {marginLeft: '7%'}]}>
        Sim{' '}
        {simInfoList.length > 1
          ? simInfoList[1].carrierName
          : simInfoList.length > 0
          ? simInfoList[0].carrierName
          : ''}
      </Text>
    </View>
  );

  const renderItem2 = ({item, index}: any) => {
    return (
      <SwipeRow
        ref={ref => {
          if (ref) {
            rowRefs.current[item.timestamp] = ref; // Store the reference of the row
          }
        }}
        rightOpenValue={75} // Set the swipe distance when swiped to the right
      >
        <View style={{backgroundColor: 'white', padding: 20}}>
          <Text style={{color: '#000'}}>{'demo'}</Text>
        </View>
        <View
          style={{backgroundColor: 'red', flex: 1, justifyContent: 'center'}}>
          <Text>Hidden Action</Text>
        </View>
      </SwipeRow>
    );
  };

  const openRow = (item:any,index: number) => {
    console.log("simInfoList",JSON.stringify(simInfoList));
    const rowKey = allCalls[index]?.timestamp || index; // Use timestamp or fallback to index
    const rowRef = rowRefs.current[rowKey];
      // alert('click')
    // if(simInfoList.length > 1){
    //     console.log("1");
        
    // Check if the row is currently open
    if (openRowKey === rowKey) {
      console.log("1");
      // Close the row
      rowRef?.manuallySwipeRow(130); // Close row by setting swipe to 0
      setOpenRowKey("130"); // Reset open row key
    } else {
      console.log("2");
      // Open the row
      rowRef?.manuallySwipeRow(-130); // Open the row (swipe it to the left)
      setOpenRowKey(rowKey); // Set the row as open
    }
  // }else{
  //   console.log("2");
  //   if (Platform.OS === 'android') {
  //     console.log('num', item.phoneNumber);
  //     rowRef?.manuallySwipeRow(0); // Close row by setting swipe to 0
  //     NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
  //   }
  // }
  };

const renderItem = ({item, index}: any) => {
    // --- DETERMINE DATA SOURCE ARRAY FOR BORDER LOGIC ---
    let arr = [];
    if (selectedTab == 'ALL') arr = allCalls;
    else if (selectedTab == 'MISSED') arr = missedCalls;
    else if (selectedTab == 'INCOMING') arr = receivedCalls;
    else if (selectedTab == 'OUTGOING') arr = outgoingCalls;
    else if (selectedTab == 'UNKNOWN') arr = rejectedCalls;
    else if (selectedTab == 'UNCONNECTED') arr = disconnectedCalls;
    else if (selectedTab == 'FAVORITES') arr = favouriteContact;
    else if (selectedTab == 'FREQUENT') arr = enrichedFrequentContacts;

    const isUpperIndex = arr[index - 1]?.isHeader ? true : false;
    const isLowerIndex = arr[index + 1]?.isHeader || index === arr.length - 1 ? true : false;

    // --- HANDLE HEADER ---
    if (item.isHeader) {
      return <Text style={styles.headerTitle}>{item.title}</Text>;
    } 
    
    // --- HANDLE ROW CONTENT ---
    else {
      let time = '';
      let date = '';
      let icon = Icons.call; // Default
      let isContactTab = selectedTab === 'FAVORITES' || selectedTab === 'FREQUENT';

      if (!isContactTab && item.dateTime) {
        // --- LOGIC FOR CALL LOGS ---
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
         
         // Set Icons based on Call Type
         icon = item.type === 'MISSED' ? Icons.missedCall
              : item.type === 'OUTGOING' ? Icons.outgoingCall
              : item.type === 'INCOMING' ? Icons.receivedCall
              : Icons.block;

      } else {
         // --- LOGIC FOR FAVORITES / FREQUENT ---
         // Contacts don't have timestamps usually, so we can hide date or show "Mobile"
         time = ""; 
         // Use a generic user icon or star for these tabs
         icon = Icons.user; // Ensure you have a generic user icon or reuse an existing one like Icons.call
         // If you want to use the profile image if available:
         // Logic handles inside CustomImage or similar if you pass a uri
      }

      // Unique Key for refs
      const uniqueKey = item.timestamp || item.recordID || index.toString();
      return (
        <SwipeRow
          ref={ref => {
            if (ref) {
              rowRefs.current[item.timestamp] = ref; // Store the reference of the row
            }
          }}
          // leftOpenValue={0} // Set the swipe distance when swiped to the left
          // rightOpenValue={75} // Set the swipe distance when swiped to the right
        >
          <View style={styles2.rowBack}>
            <Pressable
              onPress={() => onCall(item,1)}
              style={styles.qrCodeView}>
              <Image source={Icons.call1} style={styles.qrCode} />
            </Pressable>
          { simInfoList.length>1 && 
            <Pressable
             onPress={() => onCall(item,2)}
              style={[styles.qrCodeView, {marginRight: 0}]}>
              <Image source={Icons.call2} style={styles.qrCode} />
            </Pressable>
            }
          </View>
          <View>
            <Pressable
              style={[
                styles.callLogsView,
                isUpperIndex ? styles.upperBoarder : {},
                isLowerIndex ? styles.lowerBoarder : {},
                {
                  backgroundColor: isSwiping ? colors.greenColor : colors.white,
                },
              ]}
              onPress={() => onPress(item, index, item.phoneNumber)}>
              <CustomImage
                source={
                  item.type === 'MISSED'
                    ? Icons.missedCall
                    : item.type === 'OUTGOING'
                    ? Icons.outgoingCall
                    : item.type === 'INCOMING'
                    ? Icons.receivedCall
                    : Icons.block
                }
                style={styles.callsIcon}
                resizeMode="contain"
              />
              <View
                style={{
                  flex: 1,
                  marginLeft: (matrics.screenAverage * 3) / 100,
                }}>
                <Text style={styles.callerName}>
                  {getNameforContact(item)}
                  {/* {item.name === '' || !item.name
                    ? item.phoneNumber
                    : item.name} */}
                  {}
                </Text>
                <View style={{flexDirection: 'row', marginTop: '2%'}}>
                  <Text style={styles.count}>1</Text>
                  <Text style={styles.time}>
                    {time}
                    {'   '}
                  </Text>
                  {date && <Text style={styles.time}>{date}</Text>}
                </View>
              </View>

              <Pressable
                onPress={() => openRow(item,index)}
                style={styles.qrCodeView2}>
                <Image source={Icons.call} style={[styles.qrCode2]} />
              </Pressable>
            </Pressable>

            {item.isExpand && <CallListExpandView item={item} />}
          </View>
        </SwipeRow>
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

    // 🔥 Check if it's Today or Tomorrow
    if (dateObj.isSame(moment(), 'day')) {
      return {date: 'Today', time: dateObj.format('hh:mm A')}; // Example: "Today, 03:57 PM"
    } else if (dateObj.isSame(moment().add(1, 'day'), 'day')) {
      return {date: 'Tomorrow', time: dateObj.format('hh:mm A')}; // Example: "Tomorrow, 03:57 PM"
    }

    return {
      date: dateObj.format('DD-MM-YYYY'), // Format: 18-02-2025
      time: dateObj.format('hh:mm A'), // Format: 03:57 PM
    };
  };

  const {date, time} = getFormattedDateTime(reminder);

  const openScanner = async () => {
    if (hasPermission) {
      navigation.navigate('ScanScreen');
    } else {
      const res = await requestPermission();
      if (res) {
        navigation.navigate('ScanScreen');
      } else {
        Linking.openSettings();
      }
    }
  };

  const HeaderComponent = () => (
    <View>
     
       
      {/* <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginHorizontal: '2%',
          marginVertical: '2%',
          marginTop: (matrics.screenWidth * 5) / 100,
        }}>
        <TouchableOpacity
          style={[styles.scanContact_card]}
          onPress={() => openScanner()}>
          
          <View style={{flexDirection: 'row', paddingRight: '10%'}}>
            <View style={styles.row}>
              <FastImage
                style={styles.qrScan}
                source={Gifs.qrScan}
                resizeMode={FastImage.resizeMode.contain}
              />
              <View style={{flexDirection: 'column'}}>
                <Text style={[styles.scanTitle, {color: colors.baseBlack}]}>
                  Scan QR
                </Text>
                <Text style={[styles.scanTitleMid]}>To Save Contact</Text>
              </View>
            </View>
          </View>

          
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanContact_card]}
          onPress={() => navigation.navigate('ShortProfile', {index: '0'})}>
        
          <View style={{flexDirection: 'row', paddingRight: '10%'}}>
            <View style={styles.row}>
              <FastImage
                style={styles.qrShare}
                source={Gifs.qrshare}
                resizeMode={FastImage.resizeMode.contain}
              />
              <View style={{flexDirection: 'column'}}>
                <Text style={[styles.scanTitle, {color: colors.baseBlack}]}>
                  Share QR
                </Text>
                <Text style={[styles.scanTitleMid]}>To Share Contact</Text>
              </View>
            </View>
          </View>

         

        </TouchableOpacity>
      </View> */}
      <View style={{marginTop: '2%',marginHorizontal: '3%'}}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            navigation.navigate('Timeline', {isfollow: true});
            (global as any).isfollow = 'true';
          }}>
          <FollowUpCard
            service="Car Service from Nat’s Garage"
            // Combining your date and time variables here
            time={`${date} • ${time}`} 
            // Using Redux userData for the name, or fallback to 'User'
            assignedTo={userData?.firstName ? userData.firstName : 'User'} 
            status="Follow Up"
            // image={userData?.profileImage} // Uncomment if you want to pass the user profile image
          />
        </TouchableOpacity>
      </View>
     <View style={{ marginTop: '2%', marginHorizontal: '3%' }}>
   <ServicesList services={servicesData} />
</View>

      {/* <TopHeader /> */}

      {/* <FavoriteView /> */}

      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginHorizontal: '2%',
        }}>
      

        {/* Follow-Ups Section */}
       
      </View>
      <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} />
    </View>
  );
  const [isLoading, setIsLoading] = useState(false);

  const onEndReached = () => {
    // Prevent dispatching while loading more data
    if (!isLoading) {
      setIsLoading(true); // Set loading state to true to prevent multiple requests

      console.log('count before', count);

      // Update the `count` state before dispatching the action
      // Here, the count is incremented and then used in the dispatch
      setCount(prevCount => {
        const newCount = prevCount + 1;
        console.log('count after', newCount); // Log the updated count
        dispatch(getCallLogs({limit: newCount * 400})); // Fetch more call logs based on the updated count
        return newCount;
      });
    }
  };

  const renderHiddenItem = (data: any, rowMap: any) => (
    <View style={styles2.rowBack}>
      {!data.item.isHeader && (
        <>
          <Pressable
            onPress={() => navigation.navigate('SettingScreen')}
            style={styles.qrCodeView}>
            <Image source={Icons.call1} style={styles.qrCode} />
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('SettingScreen')}
            style={[styles.qrCodeView, {marginRight: 0}]}>
            <Image source={Icons.call2} style={styles.qrCode} />
          </Pressable>
        </>
      )}
    </View>
  );

  return (
    <>
      <TopProfileHeader />
      {/* <CallsTab data={tabs} selectedTab={selectedTab} onPress={onChangeTab} /> */}
      {/* <Text style={styles.time}>{allCalls.length}</Text> */}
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
        estimatedItemSize={200}
        keyboardShouldPersistTaps="handled"
        extraData={[allCalls, selectedTab, favouriteContact, enrichedFrequentContacts]}
        onEndReached={onEndReached} // Trigger the fetch when end of list is reached
        onEndReachedThreshold={0.8} // Trigger when 80% of the list is scrolled
        overScrollMode="never"
        renderItem={renderItem}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={
          // Button that will appear at the bottom after all scrolling is done
          <Button
            title={'See More'}
            buttonExtStyle={[styles.saveButton, {paddingHorizontal: '2%'}]}
            titleExtStyle={[styles.saveTitle]}
            onPress={() => navigation.navigate('CallHistoryList')}
          />
        }
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={<HeaderComponent />}
      />

      {/* <SwipeListView
            // ref={swipeListViewRef}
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
                : disconnectedCalls
            }
         
            keyboardShouldPersistTaps="handled"
            extraData={allCalls}
            onEndReached={onEndReached} // Trigger the fetch when end of list is reached
            onEndReachedThreshold={0.8} // Trigger when 80% of the list is scrolled
            overScrollMode="never"
            renderItem={renderItem}
            ListEmptyComponent={listEmptyComponent}
            ListFooterComponent={
              // Button that will appear at the bottom after all scrolling is done
              <Button
              title={'See More'}
              buttonExtStyle={[styles.saveButton,{paddingHorizontal:'2%',
              }]}
              titleExtStyle={[styles.saveTitle,]}
              onPress={() => navigation.navigate("CallHistoryList")}
            />
            }
            keyExtractor={(item:any) => item.timestamp}
            ListHeaderComponent={<HeaderComponent />}
              // renderHiddenItem={renderHiddenItem}
              useNativeDriver={false}
              rightOpenValue={-130}
              leftOpenValue={0}
           
            /> */}
      {/* <Button
        title={'See More'}
        buttonExtStyle={[styles.saveButton,{paddingHorizontal:'2%',
        }]}
        titleExtStyle={[styles.saveTitle,]}
        // onPress={() => onShare()}
      /> */}
    </>
  );
});

export default CallLogList;

const styles = StyleSheet.create({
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
  tabIcon2: {
    width: (matrics.screenAverage * 2.5) / 100,
    height: (matrics.screenAverage * 2.5) / 100,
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

  qrCodeView2: {
    padding: '2%',
    backgroundColor: colors.backColor,
    borderRadius: 15,
    marginRight: '3%',
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrCode: {
    height: (matrics.screenWidth * 8) / 100,
    width: (matrics.screenWidth * 8) / 100,
    // marginHorizontal: matrics.screenWidth * 4 / 100,
  },
  qrCode2: {
    height: (matrics.screenWidth * 4) / 100,
    width: (matrics.screenWidth * 4) / 100,
    // marginHorizontal: matrics.screenWidth * 4 / 100,
  },
  saveButton: {
    width: (matrics.screenAverage * 13) / 100,
    minHeight: (matrics.screenAverage * 4) / 100,

    alignSelf: 'center',
  },

  saveTitle: {
    fontSize: fontSize.font14,
    color: colors.white,
    fontFamily: fontType.NunitoSemiBold,
  },

  rightText: {
    backgroundColor: 'green',
    flex: 1,
    color: 'white',
    textAlign: 'left',
    textAlignVertical: 'center',
    alignContent: 'center',
    verticalAlign: 'middle',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font16,
  },
  leftView: {
    backgroundColor: 'rgba(0, 119, 12, 0.3)', // Set background color with opacity
    flex: 1,
    justifyContent: 'center', // Centers content vertically
    alignItems: 'flex-end', // Aligns content to the right
    paddingRight: '10%', // Adds some right padding to keep the text away from the edge
  },
  leftText: {
    color: 'black',
    textAlign: 'right',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font16,
    fontWeight: '500',
    lineHeight: 24, // Space between lines
  },
  simText: {
    color: 'black',
    textAlign: 'center', // Centers Sim1 text horizontally
    fontFamily: fontType.NunitoRegular,
    fontWeight: '800',
    fontSize: fontSize.font16,
    marginRight: '5%',
  },
  upperBoarder: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  lowerBoarder: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  callsIcon: {
    width: (matrics.screenAverage * 3) / 100,
    height: (matrics.screenAverage * 3) / 100,
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenWidth * 10) / 100 / 2,
    width: (matrics.screenWidth * 6) / 100,
    height: (matrics.screenWidth * 6) / 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: (matrics.screenAverage * 2) / 100,
  },
  callerName: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoSemiBold,
  },
  separator: {
    height: (matrics.screenAverage * 6) / 100,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  headerTitle: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 3) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
  },
  sectionHeader: {
    height: (matrics.screenAverage * 5) / 100,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  sectionFooter: {
    height: (matrics.screenAverage * 5) / 100,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    backgroundColor: colors.callsTabBg,
  },
  time: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'center',
  },
  simcount: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    position: 'absolute',
    top: 4,
    right: 10,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'center',
  },
  count: {
    color: colors.inputBg,
    fontSize: fontSize.font6,
    fontFamily: fontType.NunitoRegular,
    backgroundColor: colors.pureBlack,
    borderRadius: 10,
    paddingHorizontal: (matrics.screenAverage * 1) / 100,
    paddingVertical: (matrics.screenAverage * 0.4) / 100,
    marginRight: (matrics.screenAverage * 1) / 100,
    textAlign: 'center',
  },
  card: {
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: '3%',
    backgroundColor: '#1f1f1f',
    borderRadius: 20,
    paddingVertical: '2%',
    paddingBottom: '3%',
    alignItems: 'center',
  },
  scanContact_card: {
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: '3%',
    backgroundColor: colors.white,
    borderRadius: 17,
    marginVertical: 5,
    paddingVertical: '2%',
    paddingBottom: '3%',
    borderWidth: 0.5,
    borderColor: colors.lightGray,
    alignItems: 'center', // Aligns icon and text properly
  },
  row: {
    flexDirection: 'row', // Ensures icon and text are in the same line
    alignItems: 'center',
  },
  icon: {
    width: 15,
    height: 15,
    marginRight: 5,
  },
  qrScan: {
    width: 20,
    height: 20,
    marginHorizontal: '10%',
  },
  qrShare: {
    width: 25,
    height: 25,
    marginLeft: '8%',
    marginRight: '8%',
  },
  icon2: {
    width: 14,
    height: 14,
  },
  iconwatch: {
    width: 13,
    height: 13,
  },
  cardContent: {
    flex: 1,
    backgroundColor: 'red',
  },
  cardTitle: {
    color: '#fff',
    fontSize: fontSize.font14,
    fontFamily: fontType.Proxima_reg,
    marginBottom: 8,
  },
  scanTitle: {
    color: colors.pureBlack,
    fontSize: fontSize.font16,
    textAlign: 'left',
    fontFamily: fontType.NunitoSemiBold,
    marginTop: '4%',
  },
  scanTitleMid: {
    color: colors.dimBlack,
    fontSize: fontSize.font14,
    textAlign: 'left',
    fontFamily: fontType.NunitoRegular,
    marginBottom: '4%',
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: '20%',
    paddingLeft: '5%',
    fontFamily: fontType.Proxima_reg,
    borderRadius: 20,
    height: (matrics.screenWidth * 4) / 100,
    marginBottom: '2%',
  },
  searchIcon: {
    width: 15,
    height: 15,
    alignSelf: 'center',
    marginRight: 10,
  },
  input: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    fontFamily: fontType.Proxima_reg,
    fontSize: fontSize.font12,
    textAlignVertical: 'center',
    borderRadius: 20,
    height: (matrics.screenWidth * 4) / 100,
  },
  followUpText: {
    color: '#ccc',
    fontSize: 14,
  },
  time2: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  date: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 4,
  },
});

const styles2 = StyleSheet.create({
  cardContent: {
    flex: 1, // Allow content to take up remaining
  },

  row: {
    flexDirection: 'row', // Align "Next at:" and time container horizontally
    justifyContent: 'space-between', // Space between text and time container
    marginLeft: '10%',
  },
  followUpText: {
    color: '#ccc',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font12,
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  time2: {
    color: '#fff',
    marginLeft: '23%',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font12,
    textAlignVertical: 'center',
  },
  date: {
    color: '#fff',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font12,

    marginTop: 4, // Space between "04:16 AM" and "Today"
  },
  rowBack: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: '7%',
  },

  backRightBtn: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: '25%',
  },
  backRightBtnRight: {
    right: 12,

    borderBottomRightRadius: 3,
    borderTopRightRadius: 2,
    borderColor: colors.dimBlack,
    marginTop: '3%',
    marginBottom: '3%',
  },
});
