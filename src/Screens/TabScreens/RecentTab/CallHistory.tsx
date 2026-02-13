import React, {useEffect, useState} from 'react';
import {
  NativeModules,
  PermissionsAndroid,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Alert,
  Image,
} from 'react-native';
import {
  Icons,
  Images,
  colors,
  fontSize,
  fontType,
  matrics,
  url,
} from '../../../Theme';
import CustomImage from '../../../Component/CustomImage';
import {FlashList} from '@shopify/flash-list';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCallLogs,
  resetCallHistory,
} from '../../../Redux/Actions/DeviceDataAction';
import AppHeader from '../../../Component/AppHeader';
import {useNavigation} from '@react-navigation/native';
import {isEmpty, normalizePhoneNumber, showMessage} from '../../../Utils';
import {EmptyListView, Loader, ProfileImage} from '../../../Component';
import {
  checkContactInLocalDBNum,
  getContactInLocalDBWithNumber,
} from '../../../LocalDB/ContactDB';
import moment from 'moment';
import NumberTab from '../../../Component/NumberTab';
import DeleteCallHistoryPopup from '../../../Component/PopUp/DeleteCallHistoryPopup';
import Colors from "../../../Theme/Colors";

interface RenderItemProps {
  item: any;
  index: number;
}

const CallHistory = React.memo((props: any) => {
  const navigation: any = useNavigation();
  const {route} = props;
  const {data} = route.params;
  const {CallLogModule} = NativeModules;
  const dispatch = useDispatch();

  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [profileData, setProfile] = useState<any>({});
  const [mergedCallHistory, setMergedCallHistory] = useState([]);
  const [alternateArray,setAlterNateArray] =useState([])

  // console.log('dattaaaa=> call ', JSON.stringify(selectedItems));
  const [selectedTab, setSelectedTab] = useState('');

  const callHistory = useSelector((state: any) => state.deviceData.callHistory);
  const loading = useSelector(
    (state: any) => state.deviceData.callHistoryLoading,
  );
  // console.log("callHistory",JSON.stringify(callHistory));
    const [isdelete, setDelete] = useState(false);

  useEffect(() => {
    dispatch(getCallLogs(data));

    // Extract all possible numbers (phoneNumber + alternateNumbers)
    let allNumbers: any = [];
    if (data?.filter?.phoneNumbers) {
      allNumbers = [...data.filter.phoneNumbers];
    }

    let matchedNumber = checkAllNumbersInDB(data.filter.phoneNumbers);
    let profileData = getContactInLocalDBWithNumber(matchedNumber);

    setProfile(profileData);

    if (profileData) {
      let alternateNumbers = [];

      // Ensure alternateNumber is parsed correctly (if it's a stringified array)
      if (typeof profileData.alternateNumber === "string") {
        try {
          alternateNumbers = JSON.parse(profileData.alternateNumber);
        } catch (error) {
          console.error("Error parsing alternateNumber:", error);
        }
      } else if (Array.isArray(profileData.alternateNumber)) {
        alternateNumbers = profileData.alternateNumber;
      }

      // Remove duplicates from the array using Set
      const uniqueAlternateNumbers:any = [...new Set(alternateNumbers)];

      console.log("Unique alternate numbers", JSON.stringify(uniqueAlternateNumbers));

      // Set the first unique number as the selected tab (or do any other logic with unique numbers)
      setSelectedTab(uniqueAlternateNumbers[0]);
      setAlterNateArray(uniqueAlternateNumbers);
    }

    return () => {
      dispatch(resetCallHistory());
    };
  }, []);

  useEffect(() => {
    requestPermissions();
  }, []);

  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    console.log('nor num', normalizedNumber);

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

  const requestPermissions = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 23) {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.WRITE_CALL_LOG,
          PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        ]);

        if (
          granted['android.permission.WRITE_CALL_LOG'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.READ_CALL_LOG'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.READ_CONTACTS'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('Permissions granted');
        } else {
          console.log('Permissions denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const toggleSelectItem = (item: any) => {
    setSelectedItems((prevSelectedItems: any) => {
      const isSelected = prevSelectedItems.some(
        (selectedItem: any) => selectedItem.timestamp === item.timestamp,
      );
      if (isSelected) {
        return prevSelectedItems.filter(
          (selectedItem: any) => selectedItem.timestamp !== item.timestamp,
        );
      } else {
        return [...prevSelectedItems, item];
      }
    });
  };

  const deleteMultipleCallLogEntries = async () => {
    try {
      const numbers = selectedItems.map((item: any) => item.phoneNumber);
      const timestamps = selectedItems.map((item: any) => item.timestamp);
      const result = await CallLogModule.deleteCallHistoryByNumbersAndTimes(
        numbers,
        timestamps,
      );
      console.log(result.message);
      setDelete(false)
      showMessage(result.message);
      dispatch(getCallLogs(data));
    } catch (error: any) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    // console.log("data",JSON.stringify(selectedItems));
  }, [selectedItems]);

  const renderItem = ({item, index}: RenderItemProps) => {
    // console.log(item);

    const arr = callHistory;
    const isUpperIndex = arr[index - 1]?.isHeader ? true : false;
    const isLowerIndex =
      arr[index + 1]?.isHeader || index === arr.length - 1 ? true : false;

    const isSelected = selectedItems.some(
      (selectedItem: any) => selectedItem.timestamp === item.timestamp,
    );

    if (item.isHeader) {
      return <Text style={styles.headerTitle}>{item.title}</Text>;
    } else {
      return (
        <>
          <Pressable
            style={[
              styles.callLogsView,
              isUpperIndex ? styles.upperBoarder : {},
              isLowerIndex ? styles.lowerBoarder : {},
            ]}
            onPress={() => {
              toggleSelectItem(item);
            }}>
            <View
              style={[
                styles.selectedView,
                isSelected ? styles.selectedViewActive : {},
              ]}>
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
              <View style={{flex: 1}}>
                <Text style={styles.callerName}>{item.phoneNumber}</Text>
                <View style={styles.commonView}>
                  <Text style={styles.callerText}>
                    {'•  '}
                    {getStatus(item)}
                  </Text>
                  <Text style={styles.callerText}>
                    {'•  '}
                    {timeDuration(item)}
                  </Text>
                </View>
              </View>
              <View style={styles.commonView1}>
                <Text style={styles.time}>{item.dateTime}</Text>
                <Text style={styles.count}>1</Text>
              </View>
            </View>
          </Pressable>
        </>
      );
    }
  };

  function timeDuration(data: any) {
    let duration = data.duration;

    if (getStatus(data) === 'Missed call') {
      return '0s';
    } else {
      if (duration < 60) {
        return `${duration}s`;
      } else {
        const minutes = Math.floor(duration / 60);
        const remainingSeconds = duration % 60;
        return `${minutes}m ${remainingSeconds}s`;
      }
    }
  }

  function getStatus(item: any) {
    const {type, duration} = item;

    if (type === 'MISSED') return 'Missed call';
    else if (type === 'INCOMING') return 'Incomming call';
    else if (type === 'OUTGOING' && item.duration !== 0) return 'Outgoing call';
    else if (type === 'OUTGOING' && item.duration === 0) return 'Not Connected';
    else return 'Rejected call';
  }

  const onPressBack = () => {
    navigation.goBack();
  };

  const onPressRight = () => {
    if (selectedItems.length > 0) {
      setDelete(true)
      // Alert.alert(
      //   'Delete?',
      //   'Do you want to delete the selected call log entries?',
      //   [
      //     {
      //       text: 'Cancel',
      //       onPress: () => '',
      //       style: 'cancel',
      //     },
      //     {text: 'YES', onPress: deleteMultipleCallLogEntries},
      //   ],
      // );
    }
  };

  const DeleteAll = () => {
    setSelectedItems((prevSelectedItems: any) => {
        // Filter out headers from the callHistory
        const nonHeaderItems = callHistory.filter((item: any) => !item.isHeader);

        // Check if the number of selected items equals the number of non-header items
        const allSelected = prevSelectedItems.length === nonHeaderItems.length;

        if (allSelected) {
            // If all non-header items are selected, deselect all
            return [];
        } else {
            // If not all non-header items are selected, select all non-header items
            return nonHeaderItems;
        }
    });
};

  const profilePic = (item: any) => {
    // Define a helper function to safely get a nested property
    const safeGet = (obj: any, path: string[]) =>
      path.reduce(
        (acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined),
        obj,
      );

    // Check if the item has a profile picture
    const profile = safeGet(item, ['profile']);
    const businessUserProfile = safeGet(item, ['businessUser', 'profile']);
    const fromBusinessUser = safeGet(item, ['fromBusinessUser']);

    if (profile && profile.length > 0) {
      // Further check if the profile should be taken from the business user
      if (fromBusinessUser && businessUserProfile) {
        return {uri: url.ImageURL + businessUserProfile};
      } else {
        return {uri: url.ImageURL + profile};
      }
    } else {
      // If no profile, return a placeholder image
      return Images.dummy1;
    }
  };

  const getStatustext = (item: any) => {
    // console.log("<<<<<<item>>>",JSON.stringify(item));
    // Further check if the profile should be taken from the business user
    if (
      item.fromBusinessUser &&
      item.businessUser &&
      item.businessUser.profile
    ) {
      return item.businessUser.category;
    } else {
      if (!isEmpty(item.availabilityStatus)) {
        if (item.availabilityStatus.reason) {
          let date = item.availabilityStatus.time;
          const currentDateTime = moment.tz('Asia/Kolkata');
          const inputDateTime = moment.tz(date, 'YYYY-MM-DD HH:mm:ss', 'Asia/Kolkata');

          // console.log("current time ",currentDateTime);
          // console.log("coming tiome",inputDateTime);
          const localTime = moment
            .utc(date)
            .format('hh:mm A');

          if (inputDateTime.isAfter(currentDateTime)) {
            return item.availabilityStatus.reason + 'till ' + localTime;
          } else {
            return item.userStatus;
          }
        } else {
          return item.userStatus;
        }
      } else {
        return item.userStatus;
      }
    }
  };
  const onChangeTab = (phone_number: string) => {
    // setSelectedTab(text);
    console.log("phone_number ",phone_number);
    const payload = {
      limit: -1,
      type: 'history',
      filter: {phoneNumbers: phone_number},
    };
    setSelectedTab(phone_number)
    dispatch(getCallLogs(payload));

  };

  return (
    <View style={{flex: 1}}>
      <StatusBar backgroundColor={colors.backColor} barStyle={'dark-content'} />
      <AppHeader
        title={'Call History'}
        // rightIcon={selectedItems.length > 0 ? Icons.delete : ''}
        // onPressRight={onPressRight}
        onPressBack={onPressBack}
      />

      <View style={styles.contactCard}>
        <Pressable
          onPress={() =>
            // Alert.alert("dddd")
            {}
          }>
          <ProfileImage
            source={profilePic(profileData)} // Directly use the profilePic function return value
          />
        </Pressable>
        {profileData && profileData.firstName ? (
          <View style={styles.centerView2}>
            <Text style={styles.contactName}>
              {profileData.firstName || ''} {profileData.lastName || ''}
            </Text>

            <Text style={styles.myStatusText}>
              {getStatustext(profileData)}
            </Text>
          </View>
        ):
        <View style={styles.centerView2}>
        <Text style={styles.contactName}>
          {data.filter.phoneNumbers}
        </Text>
      </View>

        }
      </View>
      {alternateArray.length>0 &&
      <NumberTab data={alternateArray} selectedTab={selectedTab} onPress={onChangeTab} />
      }
    {callHistory.length>0 && 
      <View style={styles.deleteView}>
        <Text style={[styles.selectall_text]} onPress={() => DeleteAll()}>
        {selectedItems.length === callHistory.filter((item: any) => !item.isHeader).length ? "Deselect All" : "Select All"}
        </Text>
        {selectedItems.length > 0 && (
        <Pressable onPress={() => onPressRight()}>
          <Image source={Icons.delete} style={styles.rightIcon} />
        </Pressable>
        )}
      </View>
       }

      {!loading ? (
        callHistory.length > 0 ? (
          <FlashList
            showsVerticalScrollIndicator={false}
            data={callHistory}
            estimatedItemSize={200}
            extraData={selectedItems}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
          />
        ) : (
          <EmptyListView title="No Data Found" />
        )
      ) : (
        <Loader />
      )}
      <DeleteCallHistoryPopup 
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => deleteMultipleCallLogEntries()}
      />

    </View>
  );
});

export default CallHistory;

const styles = StyleSheet.create({
  callLogsView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: (matrics.screenAverage * 2.5) / 100,
    marginVertical:'1.5%'
  },
  profileText: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    paddingTop: Platform.OS === 'android' ? 0 : '35%',
    textAlign: 'center',
    textAlignVertical: 'center',
    alignContent: 'center',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: Colors.hex_8CA06E,
  },
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.manrope_extrabold,
  },
  centerView: {
    flex: 1,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
  },
  rightIcon: {
    height: 20,
    width: 20,
    marginHorizontal: 10,
  },
  deleteView: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: '5%',
    marginRight: '4%',
  },
  profileTextWithStatus: {
    color: colors.white,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope_extrabold,
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
    textAlign: 'center',
    alignItems: 'center',
    textAlignVertical: 'center',
    backgroundColor: Colors.hex_8CA06E,
  },
  selectedView: {
    borderRadius: 20,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: '5%',
    backgroundColor: Colors.hex_F5F7F6,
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
    width: (matrics.screenAverage * 3.5) / 100,
    height: (matrics.screenAverage * 3.5) / 100,
  },
  callerName: {
    flex: 1,
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoExtraBold,
    marginLeft: (matrics.screenAverage * 4) / 100,
  },
  headerTitle: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
  },
  time: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
  },
  commonView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 2,
  },
  commonView1: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.6,
    justifyContent: 'flex-end',
  },
  callerText: {
    color: colors.gray,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoMedium,
  },
  count: {
    color: colors.inputBg,
    fontSize: fontSize.font6,
    fontFamily: fontType.NunitoRegular,
    backgroundColor: colors.pureBlack,
    borderRadius: Platform.OS === 'android' ? 10 : 5,
    overflow: 'hidden',
    paddingHorizontal: (matrics.screenAverage * 1) / 100,
    paddingVertical: (matrics.screenAverage * 0.4) / 100,
    textAlign: 'center',
    textAlignVertical: 'center',
    marginLeft: 5,
  },
  selectedViewActive: {
    backgroundColor: Colors.hex_E3D2C0, // Active color for selected item
  },
  contactCard: {
    flexDirection: 'row',
    paddingTop: '2%',
    paddingBottom: '2%',
    backgroundColor: colors.white,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
    marginBottom: (matrics.screenWidth * 2) / 100,
  },
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImage: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },
  centerView2: {
    flex: 1,
  },
  myNameText: {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    marginBottom: (matrics.screenWidth * 0.8) / 100,
  },
  myStatusText: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
  },
  selectall_text: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    marginRight: '8%',
    fontFamily: fontType.NunitoRegular,
  },
});
