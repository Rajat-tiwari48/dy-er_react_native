import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Platform,
  NativeModules,
  Image,
} from 'react-native';
import styles from './Style';
import CustomImage from '../CustomImage';
import {Icons, colors, fontSize, matrics} from '../../Theme';
import CustomButton from '../CustomButton';
import {
  convertToTimestamp,
  formatDate,
  formatTimestamp,
  formatTimestamp2,
  getSIMInfo,
  showMessage,
} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {callApi} from '../../Utils/ApiConfig';
import {
  getGlobalTimeline,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import {useNavigation} from '@react-navigation/native';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';
import ReminderModal from '../ReminderModal';
import socket from '../../Utils/socket';
import ReminderEditModal from '../ReminderEditModal';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';
import DeleteAlert from '../PopUp/DeleteAlert';
import CallButton from '../../Screens/Profile/UserProfileTabs/CallButton';
import Colors from "../../Theme/Colors";

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

const ReminderViewNew = (props: any) => {
  const {type, item, localData} = props;
  const dispatch = useDispatch();
  const {AlarmModule} = NativeModules;
  const [remindPop, setRemindPop] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);
  const [isdelete, setDelete] = useState(false);
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  // console.log("reminder view= >",JSON.stringify(item));
  const [callingSim, setCallingSim] = useState(true);

  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const navigation: any = useNavigation();

  // Get the current time and event time
  const currentDateTime = moment();
  const eventDateTime = moment(item.eventData.time);

  // Calculate opacity based on whether the event time has passed
  const eventPassed = eventDateTime.isBefore(currentDateTime);

  // console.log("timepassed",eventPassed +"    "+eventDateTime);

  const cardOpacity = eventPassed ? 0.4 : 1;

  const DeleteItem = () => {
    let body = {timelineId: item._id};
    // console.log("body : ",body);

    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        console.log('response : ', response);
        setDelete(false);
        if (type === 'private') {
          dispatch(getProfileTimeline({userId: item.reciever}));
        } else {
          dispatch(getGlobalTimeline({page: 1}));
        }
      })
      .catch(error => {
        console.log('error : ', error);
      });
  };
  const handleLongPress = () => {
    setDelete(true);
  };

  const onCall = () => {
    console.log('callingSim', callingSim);
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    if (Platform.OS === 'android') {
      NativeModules.DemoClass.MakeACall(phoneNumber, callingSim ? '0' : '1');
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

  const CaneclReminder = () => {
    const name = item?.firstName + ' ' + item?.lastName || '';
    const triggerAtMillis = convertToTimestamp(item.eventData.time);
    AlarmModule.cancelReminder(
      name,
      JSON.stringify(item),
      triggerAtMillis,
      localData.phoneNumber || item.eventData.phoneNumber,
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

      dispatch(getProfileTimeline({userId: item.reciever}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    // dispatch(updateLoaderStatus(false));
  };

  const setReminder = (data: any) => {
    console.log('timee==>', data);

    const name = item?.firstName + ' ' + item?.lastName || '';
    const triggerAtMillis = convertToTimestamp(data.eventData.time);
    AlarmModule.setReminder(
      name,
      JSON.stringify(data),
      triggerAtMillis,
      item.phoneNumber || item.eventData.phoneNumber,
    );
    setRemindPop(false);
  };

  const sendReminder = (note: any, time: any) => {
    console.log('deedeedeed');

    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    const nameParts = item.name ? item.name.split(' ') : []; // Split the name into parts based on space
    const firstName = nameParts[0] || ''; // First part is the first name
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''; // Combine the rest as last name

    if (item.reciever) {
      const body = {
        type: 'reminder',
        recievers: [item.reciever],
        timelineId: item._id,
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };

      console.log('body', JSON.stringify(body));
      socket.emit('editReminder', body, confirmSharedR);
    } else {
      const body = {
        type: 'reminder',
        recievers: [],
        timelineId: item._id,
        eventData: {
          callnote: note,
          time: time,
          phoneNumber: item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      socket.emit('editReminder', body, confirmSharedR);
    }
  };
  const confirmSharedR = (response: any) => {
    console.log('res', JSON.stringify(response));
    setRemindPop(false);

    if (response.status) {
      showMessage(response.message);
      setReminder(response.data);
      dispatch(getProfileTimeline({userId: item.reciever}));
    } else {
      showMessage('Oops!, ' + response.message);
    }
    // dispatch(updateLoaderStatus(false));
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

  const hasEventTimePassed = (item: any) => {
    // Get the current time and event time
    const currentDateTime = moment();
    const eventDateTime = moment(item.eventData.time);

    // Check if the event time has passed
    const eventPassed = eventDateTime.isBefore(currentDateTime);

    // console.log("Event time passed:", eventPassed, "Event Date Time:", eventDateTime.format());

    // Return true if the event has passed, otherwise false
    return eventPassed;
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

  return (
    <MenuProvider>
      <View
        style={{
          alignSelf:
            type === 'private' && item.sender === profileDetail?.userId
              ? 'flex-start'
              : 'flex-end',
        }}>
        {/* <Text style={styles.cardTime}>{formatTimestamp2(item.createdAt)}</Text> */}
        <TouchableOpacity
          onPress={() => {
            type === 'global' ? Alert.alert('working on...') : undefined;
          }}
          onLongPress={() => setDelete(true)}
          style={
            type === 'global'
              ? [styles.timelineCardView]
              : [
                  styles.privateTimeline,
                  {
                    backgroundColor:
                      item.sender === profileDetail?.userId
                        ? Colors.hex_f8f8f8
                        : Colors.hex_fbfbfb,
                    paddingBottom: (matrics.screenAverage * 4) / 100,
                    borderColor: colors.gray,
                    borderWidth: 0.4,
                    width: matrics.screenWidth - 30,
                  },
                ]
          }>
          <View style={{flex: 1}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
                marginLeft: '4%',
                marginBottom: '5%',
                paddingTop: '2%',
              }}>
              <CustomImage
                source={Icons.clockw}
                style={{
                  height: 25,
                  width: 25,
                  opacity: getEventStatus(item).opacity,
                  marginLeft: '2%',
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
                  {opacity: getEventStatus(item).opacity, marginRight: '7%'},
                ]}>
                {getEventStatus(item).displayStatus}
              </Text>
            </View>
            {type === 'private' ? (
              <View
                style={[
                  styles.saveView,
                  {marginRight: '10%', marginTop: 0, marginBottom: '3%'},
                ]}>
                <Image
                  source={Icons.bookmark}
                  style={[styles.icon2, {marginRight: '2%'}]}
                />
                <Text
                  style={[styles.cardTypeText, {fontSize: fontSize.font12}]}>
                  Saved for Yourself
                </Text>
              </View>
            ) : null}
            <Text style={[styles.reminderText, {}]}>
              {item.eventData.callnote}
            </Text>

            <View style={styles.reminderContainer}>
              <Text style={styles.reminderText2}>
                Follow-up set on{' '}
                <Text style={styles.dateText}>
                  {' '}
                  {moment(item.createdAt).format('DD-MM-YYYY')}
                </Text>{' '}
                at{' '}
                <Text style={styles.dateText}>
                  {moment(item.createdAt).format('hh:mm a')}
                </Text>
              </Text>
            </View>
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
                <MenuOption onSelect={() => setRemindPop(true)}>
                  <Text style={styles.menu_text}>Edit</Text>
                </MenuOption>
                <MenuOption onSelect={() => handleLongPress()}>
                  <Text style={styles.menu_text}>Delete</Text>
                </MenuOption>
                <MenuOption onSelect={() => CaneclReminder()}>
                  <Text style={styles.menu_text}>Cancel</Text>
                </MenuOption>
              </MenuOptions>
            </Menu>
            <View style={{flexDirection: 'row', marginRight: '7%'}}>
              {/* <CustomButton
                style={styles.callTabView}
                onPress={() => CallNumber()}>
                <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
              
              </CustomButton> */}

              <CallButton
                onCall={onCall}
                simInfo={simInfoList}
                callingSim={callingSim}
                onChangeSim={onChangeSim}
              />
              {/* <CustomButton
                style={[
                  styles.callTabView,
                  {marginLeft: (matrics.screenAverage * 2) / 100},
                ]}
                onPress={() => viewDetails()}>
                <CustomImage
                  source={Icons.resend}
                  style={styles.tabIcon}
                  tintColor={colors.white}
                />
              
              </CustomButton> */}
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <LongPressDeleteAlert
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => DeleteItem()}
      />
      <ReminderEditModal
        isOpen={remindPop}
        data={item}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
      <DeleteAlert
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => DeleteItem()}
      />
    </MenuProvider>
  );
};

export default ReminderViewNew;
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
