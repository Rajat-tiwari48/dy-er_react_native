import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  BackHandler,
  ActivityIndicator,
  Pressable,
  Platform,
  NativeModules,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  Switch,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../Theme';
import mainStyle from '../Theme/Styles';
import styles from './Styles';
import CustomImage from './CustomImage';
import Button from './Button';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from './CustomButton';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  bloodGroups,
  isEmpty,
  showMessage,
} from '../Utils';
import GooglePlaces from './GooglePlaces';
import BottomSheet from './BottomSheet';
import {updateAvailabilityStatus, updateUserStatus} from '../Redux/Actions/UserAction';
import InputField from './InputField';
import socket from '../Utils/socket';
import DatePicker from 'react-native-date-picker';
import PropTypes from 'prop-types';
import Picker from './Picker';
import moment from 'moment';
import 'moment-timezone';
import Colors from "../Theme/Colors";


const UpdateProfile = (props: any) => {
  const {localData, editable, onSave, comingFrom} = props;
  // console.log("loal data update data",localData);
  
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const userData = useSelector((state: any) => state.user.userData);
  const [avlStatus,setAvlStatus]= useState(false)
  const [miniStatusT,setminStatusT]= useState(false)

  const dispatch = useDispatch();
  const [profileData, setProfileData] = useState(localData);
  const [status, setStatus] = useState('In Meeting  ');
  const [miniStatus, setMiniStatus] = useState(localData.userStatus);

  const [phoneNumber, setPhoneNumber] = useState(localData?.phoneNumber);

  // const [data, setData] = React.useState(["In Meeting","In Office","Out of Station","Busy","Not Avaliable"]);
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [bloodGroup, setBloodGroup] = useState(localData?.bloodGroup);
  const [showBloodModal, setBloodModal] = useState(false);
  const [date, setDate] = useState(new Date());
  const carouselRef = useRef(null);
  const data = [
    {
      id: 1,
      city: 'In Meeting',
    },
    {
      id: 2,
      city: 'In Office',
    },
    {
      id: 3,
      city: 'Out of Station',
    },
    {
      id: 4,
      city: 'Busy',
    },
    {
      id: 5,
      city: 'Not Avaliable',
    },
  ];


  const now = new Date();

  // Set the minimum date as the current time
  const minimumDate = new Date();
  minimumDate.setSeconds(0); // Reset seconds to avoid conflicts
  minimumDate.setMilliseconds(0);

  // Set the maximum date as exactly 24 hours ahead
  const maximumDate = new Date(now);
  maximumDate.setDate(now.getDate() + 1); // Move to next day
  maximumDate.setHours(now.getHours(), now.getMinutes(), 0, 0); // Keep same time for stability


  const getStatus=(item:any)=>{
    // console.log("<<<<<<item>>>",JSON.stringify(item));
    
    if (!isEmpty(item.availabilityStatus)) {
      let date = item.availabilityStatus.time;
      const currentDateTime = moment().tz('Asia/Kolkata');
      const inputDateTime = moment.tz(date, 'YYYY-MM-DD HH:mm:ss', 'Asia/Kolkata');
  
      // console.log("Current time: ", currentDateTime.format('YYYY-MM-DD HH:mm:ss'));
      // console.log("Input time: ", inputDateTime.format('YYYY-MM-DD HH:mm:ss'));
      const localTime = inputDateTime.format('hh:mm A');
  
      if (inputDateTime.isAfter(currentDateTime)) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
    
  }

  useEffect(() => {

    console.log("status",JSON.stringify(localData));
    
      if(getStatus(localData)){

        setStatus(localData.availabilityStatus.reason)
        setDate(new Date(localData.availabilityStatus.time))
        setAvlStatus(true)
      }else{
        setAvlStatus(false)
      }

    if (!socket.connected) socket.connect();
  }, []);

  useEffect(() => {
  
    setProfileData(profileDetail);
  }, [profileDetail]);



  const changeProfileData = (field: string, value: any) => {
    let obj = {
      ...profileData,
      [field]: value,
    };

    setProfileData(obj);
  };

  const changeCity = (type: string) => {
    if (editable) {
      setCityType(type);
      setCityModal(true);
    }
  };

  const onSelectCity = (data: any, details: any) => {
    //
    //
    setCityModal(false);
    if (cityType === 'current') {
      let obj = {
        cityName: details.name,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('currentCity', obj);
    } else {
      let obj = {
        cityName: details.name,
        longitude: details.geometry.location.lng,
        latitude: details.geometry.location.lat,
      };
      changeProfileData('homeCity', obj);
    }
  };

  const onSelectBlood = (item: any) => {
    setBloodModal(false);
    changeProfileData('bloodGroup', item.name);
  };



  const onSaveChanges = () => {
    if (!editable) return;

    let data = {
      emailId: profileData.emailId,
      upiId: profileData.upiId,
      phoneNumber: profileData.phoneNumber,
      alternateNumber: profileData.alternateNumber,
      currentCity: profileData.currentCity,
      homeCity: profileData.homeCity,
      bloodGroup: profileData.bloodGroup,
    };

    onSave(data);
  };

  const CallNumber = () => {
    if (Platform.OS === 'android') {
      if (phoneNumber.length > 0)
        NativeModules.DemoClass.MakeACall(phoneNumber, '0');
    }
  };

  const AddMiniStatus = () => {
    // const formattedDate = moment(date).format('MMMM Do YYYY, h:mm:ss a'); // Format the date as needed
    // console.log('date', formattedDate);

    if (miniStatus.length == 0) {
      showMessage('Enter Something');
    } else {
      Keyboard.dismiss()
      const body = {
        statusType: 'about',
        status: miniStatus,
        token: userData.token,
      };
      socket.emit('updateStatus', body, confirmMinAbout);
      // Alert.alert(socket.connected+"")
    }
  };

  const MakeDefultStatus = () => {

      const body = {
        statusType: 'about',
        status: "Hey! I'm using Telephone Application.",
        token: userData.token,
      };
      socket.emit('updateStatus', body, confirmDefultStatus);
      // Alert.alert(socket.connected+"")
   
  };

  const confirmavAilabilityAboutDefult =(res:any)=>{
    console.log("res=======<>",res);
    dispatch(updateAvailabilityStatus({}));
    setAvlStatus(!avlStatus)
    showMessage(res.message);
  }


  const confirmDefultStatus = (response: any) => {
    console.log("res=======<>",response);
    dispatch(updateUserStatus("Hey! I'm using Telephone Application."));
    setMiniStatus("Hey! I'm using Telephone Application.")
    showMessage('Status updated successfully');
    // Alert.alert(response)
  };

  const confirmMinAbout = (response: any) => {
    console.log("res=======<>",response);
    dispatch(updateUserStatus(miniStatus));

    showMessage('Status updated successfully');
    // Alert.alert(response)
  };

  const confirmavAilabilityAbout =(res:any)=>{
    console.log("res=======<>",res);
    dispatch(updateAvailabilityStatus({
      time: getDateOfStatus(),
      reason: status,
    }));
    setAvlStatus(true)
    showMessage('Status updated successfully');
  }

  const getDateOfStatus=()=>{
    console.log('date', date);
    const currentTime = moment();
    const selectedTime = moment(date);

    // Check if the selected time is before the current time
    if (selectedTime.isBefore(currentTime)) {
      // Add one day to the selected time
      selectedTime.add(1, 'day');
    }

    // Set the selected time to IST
    const istMoment = selectedTime.tz('Asia/Kolkata');
    const formatted = istMoment.format('YYYY-MM-DD HH:mm:ss');
    return formatted;
  }

  

  const sendAvailability =()=>{
   
    console.log('formatted', getDateOfStatus());

      const body = {
        statusType:"availabilityStatus",
        time:getDateOfStatus(),
        available:false,
        reason: status,
        token: userData.token,
      };
      console.log("body",body);
      
      socket.emit('updateStatus', body, confirmavAilabilityAbout);
  
}




const checkDefultAvl =()=>{
  if(avlStatus){

 
  const body = {
    statusType:"availabilityStatus",
    time:getDateOfStatus(),
    available:true,
    reason: status,
    token: userData.token,
  };
  console.log("body",body);
  
  socket.emit('updateStatus', body, confirmavAilabilityAboutDefult);
}else{
  setAvlStatus(!avlStatus)
}
}

  return (
    <>
      <ScrollView
        style={mainStyle.screenContainer}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}>
         {/* ===== AVAILABILITY ===== */}
<View style={ui.availabilityWrapper}>
  {/* Header */}
  <View style={ui.availabilityHeader}>
    <Text style={ui.availabilityTitle}>Availability</Text>

    <Switch
      trackColor={{ false: Colors.hex_D6D6D6, true: Colors.hex_4abc96 }}
      thumbColor={Colors.hex_fff}
      ios_backgroundColor={Colors.hex_D6D6D6}
      value={avlStatus}
      onValueChange={checkDefultAvl}
    />
  </View>

  {/* Card */}
  <View
    style={[
      ui.availabilityCard,
      { opacity: avlStatus ? 1 : 0.4 },
    ]}
    pointerEvents={avlStatus ? 'auto' : 'none'}
  >
    <View style={ui.availabilityRow}>
      <Text style={ui.imText}>I’m</Text>

      {/* STATUS PICKER */}
      <View style={ui.statusPill}>
        <Picker
          data={data}
          selectText="city"
          defaultValue={status}
          selectedItem={(item: any) => setStatus(item.city)}
        />
      </View>

      <Text style={ui.imText}>till</Text>

      {/* TIME PICKER */}
      <View style={ui.timePill}>
        <DatePicker
          date={date}
          onDateChange={setDate}
          mode="time"
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          is24hourSource="locale"
        />
      </View>
    </View>
  </View>
</View>

        <View style={[styles.groupContainer, {marginTop: 0,opacity:avlStatus?1:0.1}]}>
       
        <View style={{ flexDirection: 'row',alignItems:'center'}}>
          <Text style={[stylesS.im_text]}>I'm </Text>
          <View style={stylesS.container}>
            <Picker
              data={data}
              selectText={'city'}
              defaultValue={status}
              selectedItem={(item: any) => {
                setStatus(item.city);
              }}
            />
          </View>
          <Text
            style={[stylesS.im_text, {marginLeft: '3%', marginRight: '5%'}]}>
            till
          </Text>
          <DatePicker
            date={date}
            onDateChange={setDate}
            mode="time"
            minimumDate={minimumDate} // Fixes rollback issue
            maximumDate={maximumDate} // Ensures only the next 24 hours
            is24hourSource="locale"
            style={[
              styles.datePicker,
              Platform.OS === 'android' && styles.androidDatePicker,
            ]}
          />
          </View>
          <Pressable style={[styles.saveButton]} onPress={()=>sendAvailability()}>
          <Text style={styles.saveTitle}>{'Update'}</Text>
        </Pressable>
        </View>
      
        {/* Bio Details  */}
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>       
        <Text style={styles.bioLabel}>{"What's Happening Today?"}</Text>
        <Text style={stylesS.defult_text} onPress={()=>MakeDefultStatus()}>{"Reset"}</Text>
        </View>

        <View style={[stylesS.doYouKnow]}>
          <Text style={[stylesS.bioDetailValue3, {}]}>
            Just before calling you, let your friends see the most dynamic
            update about what's happening. We call it The Mini Status!
          </Text>
          <View style={{flexDirection: 'row'}}>
            <InputField
              label=""
              mainExtStyle={{
                width: (matrics.screenWidth * 70) / 100,
                marginLeft: '5%',
              }}
              value={miniStatus}
              placeholder="e.g Going to party tonight."
              onChangeText={(text: any) => setMiniStatus(text)}
            />

            <View
              style={{flex: 1, alignItems: 'center', marginHorizontal: '5%'}}>
              <CustomButton
                style={{marginTop: (matrics.screenAverage * 2) / 100}}
                pointerEvents="auto"
                onPress={AddMiniStatus}>
                <CustomImage source={Icons.send} style={stylesS.sendIcon} />
              </CustomButton>
            </View>
          </View>
        </View>

        <BottomSheet
          isOpen={showBloodModal}
          data={bloodGroups}
          onSelect={onSelectBlood}
          onClosed={() => setBloodModal(false)}
          showSearchBar={false}
        />
      </ScrollView>

      <GooglePlaces
        isOpen={showCityModal}
        onClosed={() => setCityModal(false)}
        onPress={onSelectCity}
      />
    </>
  );
};

UpdateProfile.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      bgColor: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default UpdateProfile;

const stylesS = StyleSheet.create({
  button: {
    width: (matrics.screenHeight * 6) / 100,
    height: (matrics.screenHeight * 2.7) / 100,
    borderRadius: (matrics.screenHeight * 5) / 100,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderWidth: 2,
    borderColor: Colors.lightBlack,
  },
  container2: {
    alignSelf: 'flex-end',
    marginRight: '10%',
    marginBottom: (matrics.screenAverage * 3) / 100,
    marginTop: (matrics.screenAverage * 3) / 100,
  },
  activeButton: {
    alignItems: 'flex-end',
  },
  dot: {
    width: (matrics.screenHeight * 2) / 100,
    height: (matrics.screenHeight * 1.9) / 100,
    borderRadius: (matrics.screenHeight * 5) / 100,
    backgroundColor: Colors.lightBlack,
    margin: 2,
  },
  activeDot: {
    backgroundColor: 'black',
  },
  bioDetailContainer: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
  Container1: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingBottom: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 4) / 100,
    width: (matrics.screenWidth * 18) / 100,
    justifyContent: 'center',
  },
  Container2: {
    backgroundColor: colors.color4,
    paddingVertical: (matrics.screenAverage * 1) / 100,
    borderTopLeftRadius: (matrics.screenWidth * 4) / 100,
    borderTopRightRadius: (matrics.screenWidth * 4) / 100,
    borderBottomLeftRadius: (matrics.screenWidth * 2) / 100,
    borderBottomRightRadius: (matrics.screenWidth * 2) / 100,
    alignItems: 'center',
  },
  Container3: {
    backgroundColor: colors.color4,
    paddingVertical: (matrics.screenAverage * 1) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    marginLeft: '3%',
    borderRadius: (matrics.screenWidth * 4) / 100,
    alignItems: 'center',
    height: (matrics.screenAverage * 6) / 100,
  },
  doYouKnow: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 4) / 100,
    paddingBottom: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 4) / 100,
    justifyContent: 'center',
  },
  promoteIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
  },
  reach: {
    height: (matrics.screenAverage * 2) / 100,
    width: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    alignSelf: 'center',
    marginTop: '4%',
    marginBottom: '1%',
  },
  im_text: {
    color: colors.lightBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
  },
  defult_text:{
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontWeight:'900',
    fontFamily: fontType.NunitoBold,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
    marginRight:'10%'
  },
  timeBox: {
    color: colors.white,
    fontSize: fontSize.font18,
    padding: '1.5%',
    fontFamily: fontType.NunitoRegular,
    marginTop: (matrics.screenWidth * 2) / 100,
    marginLeft: (matrics.screenWidth * 6) / 100,
    backgroundColor: colors.pureBlack,
    alignSelf: 'center',
  },
  meetingText: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    padding: '1%',
    fontFamily: fontType.NunitoRegular,
    alignSelf: 'center',
  },
  sendIcon: {
    height: (matrics.screenAverage * 5) / 100,
    width: (matrics.screenAverage * 5) / 100,
    alignContent: 'center',
    // backgroundColor: "red"
    // aspectRatio: 1/1
  },
  money: {
    height: (matrics.screenAverage * 10) / 100,
    width: (matrics.screenAverage * 10) / 100,
    position: 'absolute',
    left: (matrics.screenAverage * 5) / 100,
    top: -(matrics.screenAverage * 3) / 100,
  },
  reach2: {
    height: (matrics.screenAverage * 1.5) / 100,
    width: (matrics.screenAverage * 1.5) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    alignSelf: 'center',
    marginTop: '4%',
    marginBottom: '1%',
  },
  bioDetailValue: {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    padding: 0,
  },
  bioDetailValue2: {
    color: colors.baseBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    padding: 0,
  },
  bioDetailValue3: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'justify',
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
  },
  container: {
    width: '30%',
    marginTop: '25%',
  },
  itemContainer: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 5,
  },
  itemLabel: {
    fontSize: fontSize.font24,
    color: Colors.hex_fff,
  },
});
