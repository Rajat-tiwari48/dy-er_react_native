import {Alert, NativeModules, Platform, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';

import CustomImage from '../CustomImage';
import {Icons, Images, colors, matrics, url} from '../../Theme';
import ProfileImage from '../ProfileImage';
import styles from './Style';
import {formatDate, formatTimestamp, showMessage} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {updateLoaderStatus,} from '../../Redux/Actions/UserAction';
import {GET_USER_DETAIL_SUCCESS, SET_CONTACTS} from '../../Redux/Constants';
import {useNavigation} from '@react-navigation/native';
import {BASE_URL} from '../../Utils/ApiConfig';
import socket from '../../Utils/socket';
import Contacts from 'react-native-contacts';
import {addContactToDB, checkContactInLocalDB, checkContactInLocalDBOldFriend} from '../../LocalDB/ContactDB';

const ContactExchange = (props: any) => {
  const {
    item,
    type = 'global', // global || private
  } = props;

  
  const dispatch = useDispatch();

  const navigation: any = useNavigation();
  const userData = useSelector((state: any) => state.user.userData);
  const profileDetail = useSelector((state: any)=> state.user.profileDetail)

  const [status, setStatus] = useState(item.eventData.status);
  const [isSaved, setSaved] = useState(true);
  const contactData = useSelector((state: any) => state.deviceData.contactData);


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
    // 
    setStatus('called');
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

  const CallFunction =(number:any)=>{
    if (Platform.OS === "android") {
        NativeModules.DemoClass.MakeACall(item.phoneNumber,"0");
    }
    allowReq()
  }

  const onSaveContact = () => {
    dispatch(updateLoaderStatus(true));
    var newPerson = {
      phoneNumbers: [
        {
          label: 'mobile',
          number: item?.eventData.phoneNumber,
        },
      ],
      familyName: item?.eventData.lastName,
      givenName: item?.eventData.firstName,
    };

    Contacts.addContact(newPerson).then(contact => {
      // 
      showMessage('Contact Saved.');
      setSaved(true);

      // deleteAllRecords()

      let array = [
        {
          firstName: item?.eventData.firstName,
          lastName: item?.eventData.lastName,
          phoneNumber: item?.eventData.phoneNumber,
          alternateNumber: item?.eventData.alternateNumber,
          userId: item?.reciever,
          profile: item?.eventData.profile,
          userStatus: '',
          currentCity: '',
          isAlreadyRegistered: true,
          homeCity: '',
          designation: '',
          company: '',
          emailId: '',
          upiId: '',
          bloodGroup: '',
          userQr: '',
          recordID: '',
          isFavourite: false,
          isBuniness:false
        },
      ];

      const obj = addContactToDB(array);
      const sortedArray = [...contactData, obj].sort((a, b) =>
        (a.firstName || '').localeCompare(b.firstName || ''),
      );

      dispatch({type: SET_CONTACTS, data: sortedArray});
      dispatch(updateLoaderStatus(false));
    });
  };

  return (
    <>     
        <View style={{}}>
         <Text style={styles.cardTime}>
         {formatTimestamp(item.createdAt)}
          </Text>
          <View
            style={
              type === 'global'
                ? styles.timelineCardView
                : styles.privateTimeline
            }>
            <View style={styles.cardTypeInfo}>
              <CustomImage source={Icons.exchange} style={styles.msgIcon} />
              {type === 'global' ? (
                <Text style={styles.cardTypeText}>
                 {item.senderName}{" "}{item.lastName}{" "}
                  <Text style={styles.from}>
                    {" Exchange a contact with you."}
                  </Text>
                </Text>
              ) : (
                <Text style={styles.cardTypeText}>
                  Contact {formatDate(item.createdAt, 'time')}
                </Text>
              )}
            </View>

           
              <View style={[styles.contactDetailView,{paddingVertical:0}]}>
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
              </View>
           
          
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginHorizontal: '8%',
                 
                }}>
                <Text style={styles.viewSaveButton} onPress={CallFunction}>
                  Save
                </Text>
                <Text style={styles.viewSaveButton} onPress={rejectReq}>
                  Ignore
                </Text>
              </View>
            {/* ) : (
              <>
                {status === 'ignore' && (
                  <Text
                  style={[styles.viewSaveButton, {color: colors.gray}]}
                  >
                  Ignored
                </Text>
                )}
              </>
            )} */}
          </View>
        </View>
     
    </>
  );
};

export default ContactExchange;
