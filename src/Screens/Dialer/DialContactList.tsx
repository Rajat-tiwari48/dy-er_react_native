import {
  Alert,
  Dimensions,
  Linking,
  NativeModules,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {CustomButton, CustomImage, ProfileImage} from '../../Component';
import {Icons, Images, colors, matrics, url} from '../../Theme';
import {FlashList} from '@shopify/flash-list';
import styles from '../../Component/Styles';
import CallNote from '../../Component/CallNote';
import socket from '../../Utils/socket';
import {hasLocationPermission, isEmpty, showMessage} from '../../Utils';
import {useNavigation} from '@react-navigation/native';
import {updateLoaderStatus} from '../../Redux/Actions/UserAction';
import Geolocation from 'react-native-geolocation-service';
import moment from 'moment';

const DialContactList = React.forwardRef((props: any, ref: any) => {
  // console.log("prrops",JSON.stringify(props));
  
  const {focusedIndex, selectContact, checkValue } = props;
  const [modalVisible, setModalVisible] = useState(true);


  const [callnote, setCallNote] = useState({
    isOpen: false,
    selectedContact: null,
  });
  const {selectedContact}:any= callnote;

  const navigation = useNavigation();
  useEffect(() => 
    {    
      if(focusedIndex !=-1){
        setModalVisible(true)
      }
      // console.log("checkValue : ",checkValue);

    },[focusedIndex])


  const dispatch = useDispatch();

  const icons = [
    {
      icon: Icons.call,
      name: 'call',
    },
    {
      icon: Icons.resend,
      name: 'callnote',
    },
    {
      icon: Icons.clock,
      name: 'reminder',
    },
    {
      icon: Icons.location,
      name: 'location',
    },
  ];
  const filteredContacts = useSelector(
    (state: any) => state.deviceData.filteredContacts,
  );
  
  const userData = useSelector((state: any) => state.user.userData);

  const onPress = (icon: any, item: any) => {
    console.log('item : ', item);

    if (icon.name === 'call') {
      if (Platform.OS === 'android') {
        if (item?.phoneNumber.length > 0)
          NativeModules.DemoClass.MakeACall(item?.phoneNumber, '0');
      }
    } else if (icon.name === 'callnote') {
      setCallNote({...callnote, isOpen: true, selectedContact: item});
    } else if (icon.name === 'location') {
      onShareLocation(item);
    } else {
      console.log('in reminder button ');
    }
  };

  const onSendCallNote = (callnote: string,type:string) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (selectedContact.userId) {
      const body = {
        type: 'callnote',
        recievers: [selectedContact.userId],
        eventData: {
          callnote: callnote,
          type:type,
          phoneNumber: selectContact.phoneNumber,
          firstName: selectedContact.firstName,
          lastName: selectContact.lastName,
        },
        token: userData.token,
      };
      socket.emit('ShareContacts', body, confirmShared);
    } else {
      Alert.alert(
        'Important note!',
        selectedContact.firstName +
          ' ' +
          selectedContact.lastName +
          ' ' +
          "doesn't use this app, Are you sure you want to share call note as Text Message?",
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
        ? `sms:${selectedContact.phoneNumber}?body=${text}`
        : `sms:/open?addresses=${selectedContact.phoneNumber}&body=${text}`;

    Linking.openURL(url);
    setCallNote({...callnote, isOpen: false, selectedContact: null});
  };

  const confirmShared = (response: any) => {
    setCallNote({...callnote, isOpen: false, selectedContact: null});
    if (response.status) {
      showMessage(response.message);
    } else {
      showMessage('Oops!, ' + response.message);
    }
    dispatch(updateLoaderStatus(false));
  };

  const onCloseCallNote = () => {
    setCallNote({...callnote, isOpen: false, selectedContact: null});
  };

  const onShareLocation = async data => {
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
              shareLocationNow(result, data);
            },
          },
        ],
      );
    } else {
      showMessage('Oops!, Location Permission Denied.');
    }
  };

  const shareLocationNow = (result: any, selectedContact: any) => {
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }

    if (selectedContact.userId) {
      dispatch(updateLoaderStatus(true));
      Geolocation.getCurrentPosition(
        position => {
          const body = {
            type: 'location',
            recievers: [selectedContact.userId],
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
      showMessage("User not registered.")
    }
  };



  const renderItem = ({item, index}: any) => {
   
    const key = `${item.firstName}_${item.lastName}_${item.phoneNumber}_${index}`;
     
      // console.log("focusedIndex",index == focusedIndex?item:"demo");
      
      const getStatus=(item:any)=>{
        // console.log("<<<<<<item>>>",JSON.stringify(item));
        
        if (!isEmpty(item.availabilityStatus)) {
           
              let date =item.availabilityStatus.time
              const currentDateTime = moment.tz('Asia/Kolkata');
        const inputDateTime = moment.tz(date, 'YYYY-MM-DD HH:mm:ss', 'Asia/Kolkata');
    
              // console.log("current time ",currentDateTime);
              // console.log("coming tiome",inputDateTime);
              const localTime = moment.utc(date).tz('Asia/Kolkata').format('hh:mm A');
              const daysDiff = inputDateTime.diff(currentDateTime, 'days');
  
              let dayIndicator = '';
              if (daysDiff === 0) {
                dayIndicator = 'today';
              } else if (daysDiff === 1) {
                dayIndicator = 'tomorrow';
              }
              
              if (inputDateTime.isAfter(currentDateTime)) {
              
                return item.availabilityStatus.reason +"till " + dayIndicator +localTime
              } else {
                
                return item.userStatus
              }
              
    
          }else{
            return item.userStatus
          }
      }

      

    return (
      <CustomButton
        key={key}
        onPress={() => selectContact(item)}
        style={[styles.carouselContainer,{backgroundColor: index == focusedIndex?colors.color4:undefined,}]}>
        <View style={{width: (matrics.screenAverage * 11) / 100}}>
        
            <ProfileImage
              source={ item.profile
                ? {uri: url.ImageURL + item.profile}
                : Images.dummy1}
              profileViewExt={styles.dialerProfileViewExt}
              profileImageExt={styles.dialerProfileViewExt}
            />
         
        </View>
        {/* <Text
                style={[
                  styles.carouselPhoneNumber,
                  {color:  colors.pureBlack},
                ]}>
                {item.homeCity.cityName}
              </Text> */}
        <View style={{flex: 1,justifyContent:'center'}}>
            <>
            <Text
  style={[
    styles.carouselUsername,
    { color: colors.pureBlack },
  ]}
>
  {item.firstName.trim() === '' && item.lastName.trim() === ''
    ? item.phoneNumber
    : `${item.firstName} ${item.lastName}`}
</Text>
              
              <Text
                style={[
                  styles.carouselPhoneNumber,
                  {color:  colors.pureBlack},
                ]}>
                {getStatus(item)}
              </Text>
             
            </>
        
        </View>
      </CustomButton>
    );
  };

  return (
    <View style={styles1.container}>
     <View style={styles1.listContainer}>
        <FlashList
          ref={ref}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={500}
          data={filteredContacts}
          scrollEnabled={true}
          style={styles1.flashList}
          extraData={focusedIndex}
          renderItem={renderItem}
          scrollEventThrottle={16}
          keyExtractor={(item:any, index) => item.id + index.toString()}
        />
      </View>
      <CallNote
        isOpen={callnote.isOpen}
        onClosed={onCloseCallNote}
        onPress={(note:any,type:any)=>onSendCallNote(note,type)}
        /> 
      {/* {focusedIndex != -1 &&     
    <ContactDetailCard
        item={filteredContacts[focusedIndex]}
        onClose={()=>setModalVisible(false)}
      />
    } */}

    </View>
  );
});

export default DialContactList;

const styles1 = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    marginTop:'5%',
   
   
  },
  listContainer: {
    height: (Dimensions.get('window').height * 26) / 100,
    backgroundColor: 'white', 
    borderRadius: 30, 
    marginHorizontal:'8%',
    paddingTop:'4%',
    marginTop:'10%',
    paddingBottom:'4%',
    overflow: 'hidden', 
  },
  flashList: {
    flex: 1,
  },

  focusedItem: {
    backgroundColor: 'white',
  },
});
