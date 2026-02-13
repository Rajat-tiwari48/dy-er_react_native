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
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../../../../Theme';
import mainStyle from '../../../../Theme/Styles';
import styles from '../../../../Component/Styles';
import CustomImage from '../../../../Component/CustomImage';
import Button from '../../../../Component/Button';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from '../../../../Component/CustomButton';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  bloodGroups,
  isEmpty,
  showMessage,
} from '../../../../Utils';
import GooglePlaces from '../../../../Component/GooglePlaces';
import BottomSheet from '../../../../Component/BottomSheet';
import {updateAvailabilityStatus, updateUserStatus} from '../../../../Redux/Actions/UserAction';
import InputField from '../../../../Component/InputField';
import socket from '../../../../Utils/socket';
import DatePicker from 'react-native-date-picker';
import PropTypes from 'prop-types';
import Picker from '../../../../Component/Picker';
import moment from 'moment';
import 'moment-timezone';

import EmailIcon from '../../../../Assets/icn/EmailIcon.svg'
import EditEmailIcon from '../../../../Assets/icn/EditMailIcon.svg'
import BloodGroup from '../../../../Assets/icn/BloodGroupIcon.svg'
import HomeCity from '../../../../Assets/icn/HomeIcon.svg'
import LivesIcon from '../../../../Assets/icn/LivesIcon.svg'
import UPIcon from '../../../../Assets/icn/UpiIcon.svg'
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg';
import PersonalDetails from '../profileComponents/PersonalDetails';
import PhoneList from '../profileComponents/PhoneList';
import CompleteGooglePlace from '../../../../Component/CompleteGooglePlace';
import Availability from '../profileComponents/Availability';
import Colors from "../../../../Theme/Colors";



//util function to convert string to array
export const toArray = (value) => {
  try {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") return JSON.parse(value);
    return [];
  } catch {
    return [];
  }
};


const UpdateProfile = (props: any) => {
  const {localData, editable,  onChange } = props;
  // console.log("loal data update data",localData);
  
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const userData = useSelector((state: any) => state.user.userData);
  const [avlStatus,setAvlStatus]= useState(false)
  const [miniStatusT,setminStatusT]= useState(false)

  const dispatch = useDispatch();
const [profileData, setProfileData] = useState(() => ({
  emailId: localData?.emailId || '',
  upiId: localData?.upiId || '',
  phoneNumber: localData?.phoneNumber || '',
alternateNumber: toArray(localData?.alternateNumber).filter(n=>n?.trim()),


  currentCity: localData?.currentCity || '',
  homeCity: localData?.homeCity || '',
  bloodGroup: localData?.bloodGroup || '',
}));

console.log("localData", localData);
console.log("alternateNumber type", typeof localData?.alternateNumber, localData?.alternateNumber);



  const [status, setStatus] = useState('In Meeting  ');
const [miniStatus, setMiniStatus] = useState(localData?.userStatus || "");


const [phoneNumber, setPhoneNumber] = useState(localData?.phoneNumber || "");

  // const [data, setData] = React.useState(["In Meeting","In Office","Out of Station","Busy","Not Avaliable"]);
  const [cityType, setCityType] = useState('current');
  const [showCityModal, setCityModal] = useState(false);
  const [openBloodDropdown, setOpenBloodDropdown] = useState(false);

const [bloodGroup, setBloodGroup] = useState(localData?.bloodGroup || "");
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
  useEffect(()=>{
  onChange?.(profileData)
},[profileData])



  const now = new Date();
  useEffect(() => {
  if (editable) {
    onChange?.(profileData);
  }
}, [profileData]);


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

// Fix: Listen to profileDetail changes so the UI updates immediately after saving
  useEffect(() => {
    // 1. Prefer Redux data (profileDetail) because it has the latest changes.
    // 2. Fallback to localData (props) only if Redux is empty.
    const sourceData = !isEmpty(profileDetail) ? profileDetail : localData;

    console.log("Checking Status for:", JSON.stringify(sourceData));

    if (getStatus(sourceData)) {
      // If a valid status exists
      setStatus(sourceData.availabilityStatus.reason);
      setDate(new Date(sourceData.availabilityStatus.time));
      setAvlStatus(true);
    } else {
      // If no valid status
      setAvlStatus(false);
    }

    if (!socket.connected) socket.connect();
    
    // 🔥 DEPENDENCY ARRAY: Re-run this whenever Redux updates
  }, [profileDetail, localData]);

useEffect(() => {
  if(profileDetail){
    setProfileData({
      emailId: profileDetail.emailId,
      upiId: profileDetail.upiId,
      phoneNumber: profileDetail.phoneNumber,
      alternateNumber: toArray(localData?.alternateNumber).filter(n=>n?.trim()),

      currentCity: profileDetail.currentCity,
      homeCity: profileDetail.homeCity,
      bloodGroup: profileDetail.bloodGroup,
    });
  }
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
    const onCopyText = (text: string) => {
      Clipboard.setString(text);
      // showMessage('Text Copied to Clipboard');
    };

  const onSelectCity = (details) => {
  setCityModal(false);

  let obj = {
    cityName: details.formatted_address || details.name, 
    longitude: details.geometry.location.lng,
    latitude: details.geometry.location.lat,
  };

  if (cityType === 'current') {
      changeProfileData('currentCity', obj);
  } else {
      changeProfileData('homeCity', obj);
  }
};


  const onSelectBlood = (item: any) => {
    setBloodModal(false);
    changeProfileData('bloodGroup', item.name);
  };



  // const onSaveChanges = () => {
  //   if (!editable) return;

  //   let data = {
  //     emailId: profileData.emailId,
  //     upiId: profileData.upiId,
  //     phoneNumber: profileData.phoneNumber,
  //     alternateNumber: profileData.alternateNumber,
  //     currentCity: profileData.currentCity,
  //     homeCity: profileData.homeCity,
  //     bloodGroup: profileData.bloodGroup,
  //   };

  //   onSave(data);
  // };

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
      statusType: "availabilityStatus",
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
  
     socket.emit('updateStatus', body, (res: any) => {
      dispatch(updateAvailabilityStatus({}));
      setAvlStatus(false);
      showMessage('Availability removed');
    });
}else{
  setAvlStatus(!avlStatus)
}
}
const statusOptionStrings = data.map(item => item.city);
// 🟢 PREVENT DUPLICATE NUMBERS & SHOW ONLY IF ALTERNATES EXIST
const primaryNumber = profileData?.phoneNumber || "";
let alternateNumbers = toArray(profileData?.alternateNumber)
  ?.map(n => n?.trim())
  .filter(n => n && n !== primaryNumber);  // remove duplicates & same as primary

// Remove duplicates inside alternate array
alternateNumbers = [...new Set(alternateNumbers)];


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{ flex: 1 }}>
      {/* <ScrollView
        style={mainStyle.screenContainer}
        keyboardShouldPersistTaps='always'
        showsVerticalScrollIndicator={false}
         nestedScrollEnabled={true}
        > */}
        <View style={mainStyle.screenContainer}>
           
{/* ===== WHAT'S HAPPENING TODAY TITLE ===== */}
<Text style={ui.outsideTitle}>What's Happening Today?</Text>

<View style={ui.card}>

  {/*  INFO TEXT WITH ICON ON LEFT  */}
  <View style={ui.infoRow}>
    <InfoIcon width={18} height={18} />
    <Text style={ui.infoText}>
      Just before calling you, let your friends see the most dynamic updates
      about what's happening. We call it 'The Mini Status!'
    </Text>
  </View>

<InputField
              label=""
              mainExtStyle={{
                width: "95%",
                marginLeft: 10,
                marginRight: 10,
                marginTop: 1,
              }}
              value={miniStatus}
              placeholder="Call for all electronics repairing. Available 24 x 7 in Hisar"
              onChangeText={(text: any) => setMiniStatus(text)}
            />

  <View style={ui.buttonRow}>
    <TouchableOpacity style={ui.resetBtn} onPress={MakeDefultStatus}>
      <Text style={ui.resetText}>Reset</Text>
    </TouchableOpacity>

    <TouchableOpacity style={ui.submitBtn} onPress={AddMiniStatus}>
      <Text style={ui.submitText}>Submit</Text>
    </TouchableOpacity>
  </View>
</View>



{/* ===== AVAILABILITY ===== */}
<Availability
            title="Availability"
            available={avlStatus}                 // Your existing state
            statusOptions={statusOptionStrings}   // ["In Meeting", "In Office", ...]
            selectedStatus={status}               // Your existing state
            date={date}                           // Your existing Date state
            
            // 1. Toggle Switch
            onAvailabilityChange={() => checkDefultAvl()} 
            
            // 2. Status Drum changed
            onStatusChange={(newStatus) => setStatus(newStatus)}
            
            // 3. Time Drum changed (Updates your Date state)
            onDateChange={(newDate) => setDate(newDate)}
            
            // 4. Update Button Pressed
            onSave={() => sendAvailability()}
          />
<PhoneList
  phones={[
    { id: 'primary', number: primaryNumber },
    ...alternateNumbers.map((n,i)=>({id:`alt-${i}`, number:n}))
  ]}
  showFavourite={false}
  editable={editable}
  onCopy={(item)=>onCopyText(item.number)}
  onChange={(updatedPhones)=>{
    const uniquePhones = [...new Set(updatedPhones.map(p=>p.number?.trim()).filter(n=>n))];

    const primary = uniquePhones[0] || '';
    const alternates = uniquePhones.slice(1); // only additional phones stored as alternate

    setProfileData(prev=>({
      ...prev,
      phoneNumber: primary,
      alternateNumber: alternates,   // 🔥 only store when more than one number
    }));
  }}
/>




<PersonalDetails
  title="Personal Details"
  editable={editable} // 🔥 CONTROL EDIT MODE
  
  details={[
    {
      id: 'bloodGroup',
      label: 'Blood Group',
      value: profileData?.bloodGroup || '-',
      icon: <BloodGroup />,
      // actionIcon: editable ? <EditEmailIcon /> : undefined,
      actionType: 'edit',
    },
    {
      id: 'homeCity',
      label: 'Home City',
      value: profileData?.homeCity?.cityName || '-', 
      icon: <HomeCity />,
      isAddress: true,
    },
    {
      id: 'currentCity',
      label: 'Lives In',
      value: profileData?.currentCity?.cityName || '-',
      icon: <LivesIcon />,
      isAddress: true,
    },
    {
      id: 'emailId',
      label: 'Email Id',
      value: profileData?.emailId || '-',
      icon: <EmailIcon />,
      actionIcon: editable ? <EditEmailIcon /> : undefined,
      copyable: true,
    },
    {
      id: 'upiId',
      label: 'UPI Id',
      value: profileData?.upiId || '-',
      icon: <UPIcon />,
      copyable: true,
    },
  ]}
  onCopy={(item) => onCopyText(item.value)}
  onChangeText={(id, value) => {
    // 🔥 UPDATE PROFILE DATA LIVE
    setProfileData(prev => ({
      ...prev,
      [id]: value,
    }));
  }}
  onActionPress={(item) => {
    if (!editable) return;

    if (item.id === 'bloodGroup') setBloodModal(true);
    if (item.id === 'homeCity') changeCity('home');
    if (item.id === 'currentCity') changeCity('current');
  }}
/>


        <BottomSheet
          isOpen={showBloodModal}
          data={bloodGroups}
          onSelect={onSelectBlood}
          onClosed={() => setBloodModal(false)}
          showSearchBar={false}
        />
      {/* </ScrollView> */}
      </View>

 <CompleteGooglePlace
  isOpen={showCityModal}
  onClosed={() => setCityModal(false)}
  onPress={(details)=> onSelectCity(details)}  
/>
</View>


    </TouchableWithoutFeedback>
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
const ui = StyleSheet.create({
  
  infoRow:{
    flexDirection:"row",
    alignItems:"flex-start",
    gap:3,
    paddingVertical:8,
    paddingHorizontal:10,
  },

  infoText:{
    flex:1,
    fontSize: fontSize.font14,
    color:Colors.hex_666666,
    fontFamily: fontType.Manrope,
    lineHeight:20,
    paddingRight:20,
    marginBottom:4,
  },
  avlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    // marginTop: 10,
    marginBottom: 5,
    // paddingVertical: 4,
  },
  outsideTitle: {
    fontSize: fontSize.font16,
    fontWeight: '500',
    color: Colors.hex_757575,
    fontFamily: fontType.Manrope,
    paddingLeft: 16,
    
  },


  // The Row Container (I'm ... till ...)
  avlBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 12, // Fixed height for the pickers area
  },
  avlText: {
    fontSize: fontSize.font16,
    color: Colors.hex_000,
    fontFamily: fontType.Manrope,
    marginHorizontal: 8,
    marginTop: -10, // Slight offset to align with center of pickers
  },

  // Status Picker Styles
  pickerWrap: {
     height: 110,
    width: 90, // Shows approx 3 items
    justifyContent: 'center',
  },
  statusItem: {
    height: 36, // Fixed item height
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
    borderRadius: 8,
  },
  selectedStatusItem: {
    backgroundColor: Colors.hex_000,
    elevation: 2,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    width: '80%',
  },
  statusText: {
    fontFamily: fontType.Manrope,
    textAlign: 'center',
  },
  selectedStatusText: {
    color: Colors.hex_000,
    fontWeight: '700',
    fontSize: fontSize.font16,
  },
  unselectedStatusText: {
    color: Colors.hex_B0B0B0,
    fontSize: fontSize.font15,
    fontWeight: '400',
  },

  // Date Picker Wrapper
  datePickerWrap: {
    height: 110,
    width: 90,
    justifyContent: 'center',
    color: Colors.hex_000,
    alignItems: 'center',
    overflow: 'hidden', // Ensures it stays within bounds
  },

  // Update Button Styles
  saveButton: {
    marginTop: 15,
    backgroundColor: Colors.hex_000,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveTitle: {
    color: Colors.hex_fff,
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    fontWeight: '600'
    
  },
   card: {
    backgroundColor: Colors.f5,
    marginHorizontal: 14,
    marginTop: 8,
    borderRadius: 24,
    padding: 10,
  },
  sectionTitle: {
    fontSize: fontSize.font18,
    fontWeight: '500',
    color: Colors.hex_757575, // Grey title color
    fontFamily: fontType.Manrope,
    flex: 1,
  },
  avlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    // marginBottom: 10,
  },
  avlBody: {
    flexDirection: 'row',
    alignItems: 'center', // Aligns "I'm", Picker, "till" vertically center
    justifyContent: 'center', // Centers the whole row
    height: 100, // Height to allow seeing prev/next items
  },
  avlText: {
    fontSize: fontSize.font16,
    color: Colors.hex_000, // Light grey text for "I'm" / "till"
    fontFamily: fontType.Manrope,
    marginHorizontal: 8,
    marginBottom: 4, // Slight adjustment for optical alignment
  },
  // Wrapper for the list to remove borders and blend with bg
 
  // Individual Item Styles to create the "Drum" look
  

  updateBtn: {
    marginTop: 10,
    backgroundColor: Colors.hex_111,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  updateText: {
    color: Colors.hex_000,
    fontSize: fontSize.font15,
    fontWeight: '600',
    fontFamily: fontType.Manrope,
  },
  // Keep existing styles...
  infoBox: { flexDirection: 'row', borderRadius: 14, padding: 10, marginBottom: 12 },
  infoText: { flex: 1,  fontSize: fontSize.font14, fontWeight: '400',color: Colors.hex_6E6E6E, fontFamily: fontType.Manrope },
  textArea: { backgroundColor: Colors.hex_fff, borderRadius: 14, borderWidth: 1, borderColor: Colors.hex_ddd, padding: 10, minHeight: 40, fontSize: fontSize.font14, fontFamily: fontType.Manrope, color: Colors.hex_333 },
  buttonRow: { flexDirection: 'row', marginTop: 14 },
  resetBtn: { flex: 1, borderWidth: 1, borderColor: Colors.hex_cfcfcf, borderRadius: 14, paddingVertical: 12, alignItems: 'center', marginRight: 8, backgroundColor: Colors.hex_fff },
  submitBtn: { flex: 1, backgroundColor: Colors.hex_2E2E2E, borderRadius: 14, paddingVertical: 12, alignItems: 'center', marginLeft: 8 },
  resetText: { fontSize: fontSize.font15, fontWeight: '500', color: Colors.hex_2E2E2E, fontFamily: fontType.Manrope },
  submitText: { fontSize: fontSize.font15, fontWeight: '500', color: Colors.hex_fff, fontFamily: fontType.Manrope },
});

