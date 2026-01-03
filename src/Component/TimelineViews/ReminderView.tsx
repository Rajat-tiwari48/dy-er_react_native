import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Platform,
  NativeModules,
} from 'react-native';
import styles from './Style';
import CustomImage from '../CustomImage';
import {Icons, colors, matrics} from '../../Theme';
import CustomButton from '../CustomButton';
import {convertToTimestamp, formatDate, formatTimestamp, showMessage} from '../../Utils';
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


const ReminderView = (props: any) => {
  const {type, item} = props;
  const dispatch = useDispatch();
  const { AlarmModule } = NativeModules;
  const [remindPop, setRemindPop] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);
  const [isdelete,setDelete] =useState(false)

  // console.log("reminder view= >",JSON.stringify(item));

  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const navigation: any = useNavigation();

    // Get the current time and event time
    const currentDateTime = moment();
    const eventDateTime = moment(item.eventData.time);
  
    // Calculate opacity based on whether the event time has passed
    const eventPassed = eventDateTime.isBefore(currentDateTime);

    console.log("timepassed",eventPassed +"    "+eventDateTime);
    
    const cardOpacity = eventPassed ? 0.4 : 1;

  const DeleteItem = () => {
    let body = {timelineId: item._id};
    // console.log("body : ",body);

    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        console.log('response : ', response);
        setDelete(false)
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
    Alert.alert(
      'Confirmation', // Title
      'Are you sure you want to delete this?', // Message
      [
        {
          text: 'OK',
          onPress: () => DeleteItem(),
        },
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
      ],
      {cancelable: true}, // This allows for the dialog to be dismissed by clicking outside
    );
  };

  const CallNumber = () => {
    if (Platform.OS === 'android') {
      console.log(item.phoneNumber);

      if (item.phoneNumber)
        NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
    }
  };

  const viewDetails = () => {
    // Alert.alert("We are working on it.Contact")
    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline: true,
    });
    // navigation.push("SharedContactProfile", {data: item.eventData, comingFrom: "timeline"})
  };

  const CaneclReminder = () => {
    const name = item?.firstName + ' ' + item?.lastName || '';
    const triggerAtMillis = convertToTimestamp(item.eventData.time);
    AlarmModule.cancelReminder(name, JSON.stringify(item), triggerAtMillis, item.phoneNumber);
  }

  const setReminder = (data: any) => {
    console.log("timee==>", data);
    
    const name = item?.firstName + ' ' + item?.lastName || '';
    const triggerAtMillis = convertToTimestamp(data.eventData.time);
    AlarmModule.setReminder(name, JSON.stringify(data), triggerAtMillis, item.phoneNumber);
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
        timelineId:[item._id],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber:item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };

      console.log('body', JSON.stringify(body));
      socket.emit('ShareContacts', body, confirmSharedR);
    } else {
      const body = {
        type: 'reminder',
        recievers: [],
        eventData: {
          callnote: note,
          time: time,
          phoneNumber:item.phoneNumber,
          firstName: firstName, // Check if name[0] exists
          lastName: lastName, // Check if name[1] exists
        },
        token: userData.token,
      };
      console.log('body', JSON.stringify(body));

      socket.emit('ShareContacts', body, confirmSharedR);
    }
  };
  const confirmSharedR = (response: any) => {
    console.log('res', JSON.stringify(response));

    if (response.status) {
      showMessage(response.message);
      setReminder(response.data)
      dispatch(getProfileTimeline({userId: item.reciever}))
    } else {
      showMessage('Oops!, ' + response.message);
    }
    setRemindPop(false);
    // dispatch(updateLoaderStatus(false));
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
        <Text style={styles.cardTime}>{formatTimestamp(item.createdAt)}</Text>
        <TouchableOpacity
          onPress={() => {
            type === 'global' ? Alert.alert('working on...') : undefined;
          }}
          onLongPress={() => setDelete(true)}
          style={
            type === 'global'
              ? [styles.timelineCardView,]
              : [
                  styles.privateTimeline,
                  {
                    backgroundColor:
                      item.sender === profileDetail?.userId
                        ? colors.color2
                        : colors.color5,
                        
                  },
                ]
          }>
          <View style={{flexDirection: 'row'}}>
            <View style={{alignItems: 'center'}}>
              <CustomImage
                source={Icons.clock}
                style={{height: 50, width: 50}}
                tintColor={colors.lightBlack}
              />
              <Text style={styles.reminderTime}>
                {moment(item.eventData.time).format('hh:mm a')}
              </Text>
              <Text style={styles.reminderDate}>
                {moment(item.eventData.time).format('DD-MM-YYYY')}
              </Text>
            </View>
            <Text style={styles.reminderNote}>{item.eventData.callnote}</Text>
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
                <CustomImage source={Icons.menuVertical} style={styles.menuIcon} />
              </MenuTrigger>
              <MenuOptions customStyles={optionsStyles}>
              <MenuOption onSelect={()=>setRemindPop(true)}>
                  <Text style={styles.menu_text}>Edit</Text>
                </MenuOption>
                <MenuOption onSelect={()=>handleLongPress()}>
                  <Text style={styles.menu_text}>Delete</Text>
                </MenuOption>
                <MenuOption onSelect={() => CaneclReminder()}>
                  <Text style={styles.menu_text}>Cancel</Text>
                </MenuOption>
              </MenuOptions>
            </Menu>
            <View style={{flexDirection: 'row'}}>
              <CustomButton
                style={styles.callTabView}
                onPress={() => CallNumber()}>
                <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
              
              </CustomButton>
              <CustomButton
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
              
              </CustomButton>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <LongPressDeleteAlert
              visible={isdelete}
              onClosed={()=>setDelete(false)}    
              onPress={() => DeleteItem()}
                />
      <ReminderEditModal
        isOpen={remindPop}
        data={item}
        onClosed={() => setRemindPop(false)}
        onPress={(note: any, time: any) => sendReminder(note, time)}
      />
    </MenuProvider>
  );
};


export default ReminderView;
const optionsStyles = {
  optionsContainer: {
    borderRadius: 10,
    padding: 3,
  },
  optionWrapper: {
  
  },
  optionTouchable: {
    underlayColor: 'gold',
    activeOpacity: 70,
  },
  optionText: {
    color: 'brown',
  },
  menu_text:{
    padding: 5,
    color: colors.pureBlack,
  },
};
