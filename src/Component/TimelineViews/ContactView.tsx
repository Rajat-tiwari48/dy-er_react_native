import {Alert, Image, Text, TouchableOpacity, View} from 'react-native';
import CustomImage from '../CustomImage';
import {colors, fontSize, Icons, Images, matrics} from '../../Theme';
import ProfileImage from '../ProfileImage';
import styles from './Style';
import {formatDate, formatTimestamp} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {callApi} from '../../Utils/ApiConfig';
import {
  getGlobalTimeline,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import { getContactInLocalDB } from '../../LocalDB/ContactDB';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';
import { useState } from 'react';

const ContactView = (props: any) => {
  const {
    item,
    type = 'global', // global || private
    localData
  } = props;

  const navigation: any = useNavigation();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const currentCity = item.eventData.currentCity;
  const dispatch = useDispatch();
  const [isdelete,setDelete] =useState(false)
  const userData = useSelector((state: any) => state.user.userData);

  // console.log("item contactview",item);

  // const viewDetails = () => {

  //   // Alert.alert("We are working on it.Contact")
  //   navigation.navigate('CompleteProfile', {
  //     data: item,
  //     comingFrom: 'savedContact',
  //     timeline:true
  //   });
    
  // };

  const viewDetails = async (item: any) => {
    console.log('itemmm', item);
    const phoneNumber = item.phoneNumber || item.eventData?.phoneNumber;

    let data = getContactInLocalDB(phoneNumber);
    console.log('data', JSON.stringify(data));

    if (data != undefined) {
      // navigation.navigate('CompleteProfile', {
      //   data: data,
      //   comingFrom: 'savedContact',
      //   timeline: false,
      // });

      if(data.profileType == 2){

        navigation.navigate('BusinessProfile', {
          data: data,
          comingFrom: 'savedContact',
          keyboard:'',
          timeline:false
        });
      } else {
        navigation.replace('CompleteProfile', {
            data: data,
            comingFrom: 'savedContact',
            timeline:false
          });
       }
    } else {
      let ob = {
        alternateNumber: phoneNumber,
        availabilityStatus: '',
        bloodGroup: '',
        businessUser: {},
        company: '',
        currentCity: '',
        defaultNumber: phoneNumber,
        designation: '',
        emailId: '',
        firstName: item.name?.trim() ? item.name : phoneNumber,
        groups: '[{"id":1,"name":"Public"}]',
        homeCity: '',
        id: '',
        isAlreadyRegistered: false,
        isBlock: false,
        isBusinessUser: false,
        isFavourite: false,
        isSpam: false,
        lastName: '',
        phoneNumber: phoneNumber,
        profile: '',
        recordID: '13757',
        upiId: '',
        userId: '',
        userQr: '',
        userStatus: '',
      };
      navigation.replace('CompleteProfile', {
        data: ob,
        comingFrom: 'savedContact',
        timeline: false,
      });
    }
    console.log('data', data);
  };


  const viewDetails2 = () => {
    // Alert.alert("We are working on it.Contact")

    let data=getContactInLocalDB(item.eventData)
    console.log("eventData",item.eventData);
    console.log("data",JSON.stringify(data));
    
    
    navigation.push('CompleteProfile', {
      key: Date.now().toString(),
      data: data === undefined ? item.eventData : data,
      comingFrom: 'savedContact',
      timeline: false,
    });
  
  };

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


  return (
    <View
      style={{
        alignSelf:
          type === 'private' && item.sender === profileDetail?.userId
            ? 'flex-start'
            : 'flex-end',
      }}>
      {type === 'global' && (
        <Text style={styles.cardTime}>{formatTimestamp(item.createdAt)}</Text>
      )}
      <View style={
         [ type === 'global' ? styles.timelineCardView : styles.privateTimeline,
          {backgroundColor:item.sender === profileDetail?.userId?colors.color2:colors.baseBlack,
          paddingBottom:item.sender === profileDetail?.userId?0:"2%"
          }]}>
         
      <TouchableOpacity
        onPress={() => {
          viewDetails(item)
        }}
        onLongPress={() => setDelete(true)}
       >
        <View style={styles.cardTypeInfo}>
          <CustomImage source={Icons.shareContact} 
                        style={styles.msgIcon} 
                        tintColor={item.sender === profileDetail?.userId?colors.baseBlack:"#cdcccb"} />
          {type === 'global' ? (
            <Text style={styles.cardTypeText}>
              Contact <Text style={[styles.from]}>from</Text> {item.firstName}{" "}{item.lastName}
            </Text>
          ) : (
            <Text style={[styles.cardTypeText,
            {marginVertical:'3%',color:item.sender === profileDetail?.userId?colors.baseBlack:"#cdcccb"}]}>
              Contact{' '}
              <Text style={[styles.from,{color:item.sender === profileDetail?.userId?colors.baseBlack:"#cdcccb"}]}>
                {item.sender === profileDetail?.userId
                  ? 'Received'
                  : 'Sent'}
              </Text>{' '}
              {/* <Text style={[styles.cardTypeText,{ fontSize:fontSize.font11,}]}> {formatDate(item.createdAt, 'time')}</Text> */}

           
            </Text>
          )}
        </View>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.contactDetailView,{ 
          backgroundColor: item.sender === profileDetail?.userId?colors.pureBlack:colors.pureBlack}]} 
        onPress={() => {
          viewDetails(item)
        }}>
          <ProfileImage
            source={Images.dummy1}
            profileViewExt={styles.profileViewExt}
            profileImageExt={styles.profileImageExt}
          />
          <View style={{flex: 1}}>
            <Text style={[styles.contactName,{color:"#cdcccb"}]}>
              {item.eventData.firstName} {item.eventData.lastName}
            </Text>
            {currentCity &&
              typeof currentCity === 'object' &&
              currentCity.cityName && (
                <Text style={[styles.contactCity,{color:"#cdcccb"}]}>
                  Lives in {currentCity.cityName}
                </Text>
              )}
            <Text
              style={[
                styles.contactName,
                {marginBottom: (matrics.screenAverage * 2) / 100,
                  marginTop: (matrics.screenAverage * 1) / 100,
                  color:"#cdcccb"
                },
              ]}>
              {item.eventData.phoneNumber}
            </Text>
          </View>
        </TouchableOpacity>

        {(type === 'global' || item.sender === profileDetail?.userId) && (
          <Text style={styles.viewSaveButton} onPress={()=>viewDetails(item)}>
            View Details  
          </Text>
        )}

<View style={{flexDirection: 'row', flex: 1, alignSelf: 'flex-end',marginRight:'3%'}}>
          <View style={[styles.cardTypeInfo,
            {marginTop:item.sender === userData?.id ?'2%':0}]}>
            {type === 'global' ? (
              <Text style={styles.cardTypeText}>
                {item.firstName} {item.lastName}
              </Text>
            ) : (
              <Text
                style={[
                  styles.timetext,
                  {
                    textAlign: item.sender === userData?.id ? 'left' : 'right',
                    color:
                      item.sender === userData?.id
                        ? colors.lightWhite
                        : "#8d8b8b",
                        marginRight: item.sender === userData?.id? "1%":"6%"
                  },
                ]}>
                {formatDate(item.createdAt, 'time')}
              </Text>
            )}
          </View>
          {type === 'private' ? (
            item.sender === userData?.id && item.eventData?.type === 'save' ? (
              <View style={styles.saveView}>
                <Image source={Icons.bookmark} style={styles.icon2} />
                <Text style={styles.cardTypeText}>Saved for Yourself</Text>
              </View>
            ) : item.sender === userData?.id ? (
              <Image
                source={item.seen ? Icons.doubletick : Icons.tick}
                style={[styles.icon2,{marginTop:'4%'}]}
                tintColor={colors.lightWhite}
              />
            ) : null
          ) : null}
        </View>
     
      </View>
          <LongPressDeleteAlert
              visible={isdelete}
              onClosed={()=>setDelete(false)}    
              onPress={() => DeleteItem()}
                />
    </View>
  );
};

export default ContactView;
