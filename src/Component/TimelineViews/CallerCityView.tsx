import {
  Alert,
  NativeModules,
  Platform,
  Pressable,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';

import CustomImage from '../CustomImage';
import {Icons, colors, url} from '../../Theme';
import ProfileImage from '../ProfileImage';
import styles from './Style';
import {formatDate, formatTimestamp, showMessage} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {BASE_URL, callApi} from '../../Utils/ApiConfig';
import socket from '../../Utils/socket';


const CallerCityView = (props: any) => {
  const {
    item,
    type = 'global', // global || private
  } = props;


  const navigation: any = useNavigation();
  const userData = useSelector((state: any) => state.user.userData);

  const [status, setStatus] = useState(item.eventData.status);

  console.log('CallerCityView', JSON.stringify(item));

  const allowReq = () => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }
    const body = {
      type: 'contact',
      recievers: [item.reciever],
      timeline_id: item._id,
      status: 'called',
      token: userData.token,
    };

    socket.emit('updateFriendRequestStatus', body, acceptRes);
  };
  const acceptRes = (response: any) => {
    setStatus('called');
  };

  const viewDetails = (id: any) => {
    // console.log('item', JSON.stringify(item));

    let body = {id: id};
    callApi('getUserById', 'POST', body)
      .then(response => {
        console.log('response getUserById: ', JSON.stringify(response));
        if (response.data.profileType == 2) {
          navigation.navigate('BusinessProfile', {
            data: response.data,
            comingFrom: 'oldfriend',
            keyboard:'',
            timeline: false,
          });
        } else {
          navigation.navigate('CompleteProfile', {
            data: response.data,
            comingFrom: 'oldfriend',
            timeline: false,
          });
        }
      })
      .catch(error => {
        console.log('error : ', error);
      });
  };

  const rejectReq = () => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }
    const body = {
      timeline_id: item._id,
      status: 'ignore',
      token: userData.token,
    };

    socket.emit('updateFriendRequestStatus', body, rejectRes);
  };

  const rejectRes = (response: any) => {
    //
    setStatus('ignore');
    //  showMessage("Oops, Socket not connected")
  };

  const CallFunction = (number: any) => {
    console.log("numner",number);
    console.log("phoneNumber",item.phoneNumber);

    if (Platform.OS === 'android') {
      NativeModules.DemoClass.MakeACall(item.phoneNumber, '0');
    }
    allowReq();
  };


  return (
    <>
      <View style={{}}>
        <Text style={styles.cardTime}>{formatTimestamp(item.createdAt)}</Text>
        <View
          style={
            type === 'global' ? styles.timelineCardView : styles.privateTimeline
          }>
          <View style={styles.cardTypeInfo}>
            <CustomImage source={Icons.shareContact} style={styles.msgIcon} />
            {type === 'global' ? (
              <Text style={styles.cardTypeText}>
                {item.senderName} {item.lastName}{' '}
                <Text style={styles.from}>
                  is in {"'" + item.eventData.cityname + "'"}
                  {' now.'}
                </Text>
              </Text>
            ) : (
              <Text style={styles.cardTypeText}>
                Contact {formatDate(item.createdAt, 'time')}
              </Text>
            )}
          </View>

          {status !== 'ignore' && (
            <Pressable
              style={[styles.contactDetailView, {paddingVertical: 0}]}
              onPress={() => viewDetails(item.sender)}>
              <ProfileImage
                source={{uri: url.ImageURL + item.profile}}
                profileViewExt={styles.profileViewExt}
                profileImageExt={styles.profileImageExt}
              />
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Text style={styles.contactName}>
                  {item.senderName} {item.lastName}
                </Text>
                <Text style={styles.contactCity}>
                  Lives in {item.currentCity.cityName}
                </Text>
              </View>
            </Pressable>
          )}
          {status === 'pending' ? (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginHorizontal: '8%',
              }}>
              <Text style={styles.viewSaveButton} onPress={CallFunction}>
                Call
              </Text>
              <Text style={styles.viewSaveButton} onPress={rejectReq}>
                Ignore
              </Text>
            </View>
          ) : (
            <>
              {status === 'ignore' && (
                <Text style={[styles.viewSaveButton, {color: colors.gray}]}>
                  Ignored
                </Text>
              )}
            </>
          )}
        </View>
      </View>
    </>
  );
};

export default CallerCityView;
