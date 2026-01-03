import {Alert, NativeModules, Pressable, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';

import CustomImage from '../CustomImage';
import {Icons, Images, colors, matrics, url} from '../../Theme';
import ProfileImage from '../ProfileImage';
import styles from './Style';
import {formatDate, normalizePhoneNumber, showMessage} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {  updateLoaderStatus} from '../../Redux/Actions/UserAction';
import {GET_USER_DETAIL_SUCCESS, SET_CONTACTS} from '../../Redux/Constants';
import {useNavigation} from '@react-navigation/native';
import {BASE_URL, callApi} from '../../Utils/ApiConfig';
import socket from '../../Utils/socket';
import Contacts from 'react-native-contacts';
import {
  addContactToDB,
  checkContactInLocalDB,
  checkContactInLocalDBNum,
  checkContactInLocalDBOldFriend,
  getContactInLocalDBWithNumber,
} from '../../LocalDB/ContactDB';

const RequestPending = (props: any) => {
  const {
    item,
    type = 'global', // global || private
  } = props;

  const dispatch = useDispatch();

  const navigation: any = useNavigation();
  const userData = useSelector((state: any) => state.user.userData);
  const profileDetail = useSelector((state: any) => state.user.profileDetail);

  const [status, setStatus] = useState(item.eventData.status);
  const [isSaved, setSaved] = useState(false);
  const contactData = useSelector((state: any) => state.deviceData.contactData);

  // console.log('item dem', JSON.stringify(item));

  useEffect(() => {
    if (!socket.connected) socket.connect();
  }, []);

  useEffect(() => {

    setSaved(checkNumber())
  }, [isSaved]);

  const allowReq = () => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }
    const body = {
      type: 'contact',
      recievers: [item.reciever],
      timeline_id: item._id,
      status: 'accept',
      token: userData.token,
    };

    socket.emit('updateFriendRequestStatus', body, acceptRes);
  };
  const acceptRes = (response: any) => {
    //
    setStatus('accept');
  };
  const rejectReq = () => {
    const body = {
      timeline_id: item._id,
      status: 'reject',
      token: userData.token,
    };

    socket.emit('updateFriendRequestStatus', body, rejectRes);
  };

  const rejectRes = (response: any) => {
    //
    setStatus('reject');
    //  showMessage("Oops, Socket not connected")
  };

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

      let array:any=[];

      // deleteAllRecords()
      if(item.sender === userData.id){

         array = [
          {
            firstName: item?.eventData.firstName,
            lastName: item?.eventData.lastName,
            phoneNumber: item?.eventData.phoneNumber,
            alternateNumber: item?.eventData.alternateNumber,
            userId: item?.sender,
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
            isBuniness: false,
          },
        ];

      }else{
         array = [
          {
            firstName: item?.firstName,
            lastName: item?.lastName,
            phoneNumber: item?.phoneNumber,
            alternateNumber: item?.alternateNumber,
            userId: item?.reciever,
            profile: item?.profile,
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
            isBuniness: false,
          },
        ];
      }

     
      console.log("array",JSON.stringify(array));
     

 

      // console.log("array",JSON.stringify(array));
      

      // const obj = addContactToDB(array);
      // const sortedArray = [...contactData, obj].sort((a, b) =>
      //   (a.firstName || '').localeCompare(b.firstName || ''),
      // );

      // dispatch({type: SET_CONTACTS, data: sortedArray});
      // dispatch(updateLoaderStatus(false));

      
       updateContact(
            array[0].firstName+" "+array[0].lastName,
            array[0].alternateNumber,
          ).then(response => {
            setSaved(true)
            console.log('response' + response);
         
        
            // navigation.goBack()
      
            showMessage('Contact Created.');
          });

    });
  };

   const updateContact = async (
     
      newDisplayName: string,
      phoneNumbers: any,
    ) => {
      console.log("newDisplayName",newDisplayName);
      
      try {
        const response = await new Promise((resolve, reject) => {
          NativeModules.CallModule.createContact(
            newDisplayName,
            phoneNumbers,
            (successMessage: any) => resolve(successMessage),
            (errorMessage: any) => reject(errorMessage),
          );
        });
        console.log("new Contact added response"+response); // Contact updated successfully
      } catch (error) {
        console.error(error); // Handle the error
      }
    };


  const viewDetails = (id:any) => {
      // console.log("item",JSON.stringify(item));
      
    let body = {"id": id}
    callApi("getUserById", "POST", body)
      .then((response) => 
      { 
        console.log("response getUserById: ",JSON.stringify(response));
                  navigation.navigate('CompleteProfile', {
                    data: response.data,
                    comingFrom: 'oldfriend',
                    timeline: false,
                  });
      })
      .catch((error) => {
        console.log("error : ",error);
        
      })

    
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


  const checkNumber=()=>{

    let numbr = checkAllNumbersInDB(item.phoneNumber);
    // console.log('numb', numbr);
    // if (!numbr) {
    let data = getContactInLocalDBWithNumber(numbr);

    console.log("dataaaa",JSON.stringify(data));
    
    if(data!=undefined){

      return true;
    }else{

      return false;
    }
  }


  return (
    <>
      {/* <Text style={styles.cardTime}>
            {item.sender === userData.id?"requesed by me":"request got"}
          </Text>
          <Text style={styles.cardTime}>
           {status}
          </Text> */}
      {item.sender === userData.id ? (
        <View style={{}}>
          <Text style={styles.cardTime}>
            {formatDate(item.createdAt, 'time')}
          </Text>
          {status === 'pending' ? (
            <View
              style={
                type === 'global'
                  ? styles.timelineCardView
                  : styles.privateTimeline
              }>
              <View style={styles.cardTypeInfo}>
                <CustomImage
                  source={Icons.shareContact}
                  style={styles.msgIcon}
                />
                {type === 'global' ? (
                  <Text style={styles.from}>
                    {'You Send a Connection Request to '}
                    <Text style={styles.cardTypeText}>
                      {item.eventData.firstName} {item?.eventData?.lastName}
                    </Text>
                  </Text>
                ) : (
                  <Text style={styles.cardTypeText}>
                    Contact {formatDate(item.createdAt, 'time')}
                  </Text>
                )}
              </View>

              <Pressable style={styles.contactDetailView} 
                          onPress={()=>viewDetails(item?.eventData?.userId)}>
                <ProfileImage
                  source={{uri: url.ImageURL + item?.eventData?.profile}}
                  profileViewExt={styles.profileViewExt}
                  profileImageExt={styles.profileImageExt}
                />
                <View style={{flex: 1, justifyContent: 'center'}}>
                  <Text style={styles.contactName}>
                    {item?.eventData?.firstName} {item?.eventData?.lastName}
                  </Text>
                  {item?.currentCity && (
                    <Text style={styles.contactCity}>
                      Lives in {item?.currentCity?.cityName}
                    </Text>
                  )}
                </View>
              </Pressable>
              <Text style={[styles.viewSaveButton, {color: colors.gray}]}>
                Pending
              </Text>
            </View>
          ) : (
            <>
              {status === 'accept' ? (
                <View
                  style={
                    type === 'global'
                      ? styles.timelineCardView
                      : styles.privateTimeline
                  }>
                  <View style={styles.cardTypeInfo}>
                    <CustomImage
                      source={Icons.shareContact}
                      style={styles.msgIcon}
                    />
                    {type === 'global' ? (
                      <Text style={styles.cardTypeText}>
                        {item.eventData.firstName} {item.eventData.lastName}{' '}
                        <Text style={styles.from}>
                          accepted your contact request
                        </Text>
                      </Text>
                    ) : (
                      <Text style={styles.cardTypeText}>
                        Contact {formatDate(item.createdAt, 'time')}
                      </Text>
                    )}
                  </View>

                  <Pressable style={styles.contactDetailView}
                          onPress={()=>viewDetails(item.eventData.userId)}>
                    <ProfileImage
                      source={{uri: url.ImageURL + item.eventData.profile}}
                      profileViewExt={styles.profileViewExt}
                      profileImageExt={styles.profileImageExt}
                    />
                    <View style={{flex: 1}}>
                      <Text style={styles.contactName}>
                        {item.eventData.firstName} {item.eventData.lastName}
                      </Text>
                      {item?.currentCity && (
                        <Text style={styles.contactCity}>
                          Lives in {item.currentCity.cityName}
                        </Text>
                      )}
                    </View>
                  </Pressable>
                  {!checkContactInLocalDBOldFriend(item) ? (
                    <Text style={styles.viewSaveButton}>Saved</Text>
                  ) : (
                    <Text style={styles.viewSaveButton} onPress={onSaveContact}>
                      Save Now
                    </Text>
                  )}
                </View>
              ) : (
                <Text style={[styles.viewSaveButton, {color: colors.gray}]}>
                  {item.eventData.status}
                </Text>
              )}
            </>
          )}
        </View>
      ) : (
        <View style={{}}>
          <Text style={styles.cardTime}>
            {formatDate(item.createdAt, 'time')}
          </Text>
          <View
            style={
              type === 'global'
                ? styles.timelineCardView
                : styles.privateTimeline
            }>
            <Pressable style={styles.cardTypeInfo}
                    onPress={()=>viewDetails(item.sender)}>
              <CustomImage 
                  source={Icons.shareContact} 
                  style={styles.msgIcon} />
              {type === 'global' ? (
                <Text style={styles.cardTypeText}>
                  {item.firstName}{' '}{item.lastName}{" "}
                  <Text style={styles.from}>
                    wants to see your contact details
                  </Text>
                </Text>
              ) : (
                <Text style={styles.cardTypeText}>
                  Contact {formatDate(item.createdAt, 'time')}
                </Text>
              )}
            </Pressable>

            {status !== 'reject' && (
              <Pressable style={styles.contactDetailView} onPress={()=>viewDetails(item.sender)}>
                <ProfileImage
                  source={{uri: url.ImageURL + item.profile}}
                  profileViewExt={styles.profileViewExt}
                  profileImageExt={styles.profileImageExt}
                />
                <View style={{flex: 1,marginTop:'3%'}}>
                  <Text style={styles.contactName}>
                    {item.firstName} {item.lastName}
                  </Text>
                  {item?.currentCity && (
                    <Text style={styles.contactCity}>
                      Lives in {item.currentCity.cityName}
                    </Text>
                  )}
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
                <Text style={styles.viewSaveButton} onPress={allowReq}>
                  Allow
                </Text>
                <Text style={styles.viewSaveButton} onPress={rejectReq}>
                  Ignore
                </Text>
              </View>
            ) : (
              <>
                {status === 'accept' ? (
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <CustomImage
                        source={Icons.check}
                        style={styles.allowed_image}
                      />
                      <Text
                        style={[styles.viewSaveButton, {color: colors.gray}]}>
                        Allowed 
                      </Text>
                    </View>

                    {isSaved ? (
                    <Text style={styles.viewSaveButton}>Saved</Text>
                  ) : (
                    <Text style={styles.viewSaveButton} onPress={onSaveContact}>
                      Save Now
                    </Text>
                  )}
                  </View>
                ) : (
                  <Text style={[styles.viewSaveButton, {color: colors.gray}]}>
                    Ignored
                  </Text>
                )}
              </>
            )}
          </View>
        </View>
      )}
    </>
  );
};

export default RequestPending;
