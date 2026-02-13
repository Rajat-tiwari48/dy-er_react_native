import React, { useRef, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, TouchableOpacity,TextInput  } from "react-native"
import FocusAwareStatusBar from "../../../../../Component/FocusAwareStatusBar";
import { BottomSheet, Button, Container, GooglePlaces, InputField, OtpInput } from "../../../../../Component";
import { Icons, Images, colors, fontSize, fontType, matrics } from "../../../../../Theme";

import { Ripple } from "../../../../../MiniLibs";
import mainStyle from "../../../../../Theme/Styles";
import { useDispatch, useSelector } from "react-redux";
import { updateLoaderStatus, updateOtpValue, updateUserData } from "../../../../../Redux/Actions/UserAction";
import ImageCropPicker from "react-native-image-crop-picker";
import { showMessage } from "../../../../../Utils";
import Timer from "../../../../../Component/Timer";
import Image from "../../../../../Component/Image";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import moment, { min } from "moment";
import { callApi } from "../../../../../Utils/ApiConfig";
import CompleteGooglePlace from "../../../../../Component/CompleteGooglePlace";
import countryCodes from "../../../../../Utils/CountryCodes"; // adjust path if needed
import LoactionIcon from '../../../../../Assets/icn/LocationIcon.svg';
import DownIcon from '../../../../../Assets/icn/LocationIcon.svg';
import Colors from "../../../../../Theme/Colors";

interface business {
    "name": string,
    
  }
  interface country {
    "name": string,
    "dial_code": string,
    "code": string,
  }
  interface city {
    "address": string,
    "coordinates":[any,any]
  }

const BusinessAddress=(props: any)=>{
  // 
  
  const { navigation,route } = props
  const dispatch = useDispatch()
  const { userData } = useSelector((state: any)=> state.user)
  const [isTimerRunning, setTimerRunning] = useState(true)
  const [mobile, setMobile] = useState("")
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isDatePickerVisible2, setDatePickerVisibility2] = useState(false);
  const [country, setCountry] = useState<country>({"name": "India", "dial_code": "+91", "code": "IN"})
  const [mobileEdit,setmobileEdit]=useState(true)
  const otpValue = useSelector((state: any)=>state.user.otpValue)
  const [isOpen, setOpen] = useState(false)
  const [address,setAddress]=useState('')
  const [isOTP, setOtp] = useState(false)
  const [companyAddress, setCompanyAddress] = useState("")
  const [selectCountry,setSelectCountry] = useState(false);
  const [searchTxt, setSearchTxt] = useState("");


  const [h1,setH1]=useState('00')
  const [m1,setM1]=useState('00')
  const [z1,setZ1]=useState('AM')

  const [h2,setH2]=useState('00')
  const [m2,setM2]=useState('00')
  const [z2,setZ2]=useState('PM')

  const [currentCity, setCurrentCity] = useState<any>({
    "address": "Pick your Office Location",
    "coordinates":[0,0]
  })

  const companyRef = useRef(null)
  const mobileRef = useRef(null)

  const sendOtp=()=>{

    // if(isTimerRunning) return
    if(mobile === ""){
      showMessage("Please Enter Your Mobile number.")
    }else if (mobile.length != 10){
      showMessage("Please Check Your Mobile number.")
    }else{
      
    let body = {
      "phoneNumber": mobile
    }
    callApi("resendOtp", "POST", body)
    .then((response)=>{
      // 
      if(response.status=="success"){
        dispatch(updateOtpValue({"value": "", "index": 4}))
        setOtp(true)
        setmobileEdit(true)
        showMessage("New OTP Sent Successfully.")
      }else{
        showMessage(response.message)
      }
    })
    .catch((error)=>{
      showMessage("Oops "+error)
    })

  }
  }

  const onSelectCity=(details: any)=>{
    
    setOpen(false)
    let obj = {
      "address": details.formatted_address,
      "coordinates":[details.geometry.location.lng,details.geometry.location.lat]
    }
    // 
    
    setCurrentCity(obj)

  }

  const validateUserInput = () => {
    let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
    if (finalOtp.length < 4) {
      showMessage('Please Enter 4 Digit OTP.', false);
      return false;
    } 
    if(companyAddress == ""){
      showMessage("Please Enter Office Address")
      return false
    }

    // if(h1 === "00"){
    //   showMessage("Please Enter Office Hours")
    //   return false
    // }
    // if(h2 === "00"){
    //   showMessage("Please Enter Office Hours")
    //   return false
    // }
    


    return true;
  };



  // const sendOtp=()=>{

  //    if(validateInput()){
  //     let body = {
  //       "officeContactNumber": mobile,
  //       "otp": otp,
       
  //     }

  //     callApi("sendSms", "POST", body)
  //     .then((response)=>{
  //       // 
  //       dispatch(updateLoaderStatus(false))
  //       if(response.status == "success"){
  //         dispatch(updateUserData(body))
  //         navigation.navigate('Verify');
  //       }else{
  //         showMessage("Oops, "+response.message)
  //       }
        
  //     })
  //     .catch((error)=>{
  //       showMessage("Oops, "+error)
  //       dispatch(updateLoaderStatus(false))
  //     })
  //   }

  // }

  const onNext=()=>{
    // navigation.navigate("SignupPart1")
    if(validateUserInput()){
      dispatch(updateLoaderStatus(true))
      let finalOtp = otpValue[0] + otpValue[1] + otpValue[2] + otpValue[3];
      let body = {
        "phoneNumber": mobile,
        "otp": finalOtp
      }
      callApi("verifyUser", 'POST', body)
      .then((response: any) => {
        dispatch(updateLoaderStatus(false))
        if (response.status === 'success') {
            let data =route.params.data
            data.officeAdress =companyAddress
            data.officeContactNumber=mobile
            data.location=currentCity
            data.startTime=h1+":"+m1+" "+z1
            data.endTime=h2+":"+m2+" "+z2,
            
          console.log("data bussines addreess : ",data );
            
          navigation.navigate("GSTINScreen",{data:data})
          
        } else {
          // setisLoading(false);
          showMessage(response.message, false);
        }
        
      })
      .catch((error)=>{
        dispatch(updateLoaderStatus(false))
        showMessage("Oops "+error)
      })
    }
  }

  // const onNext=()=>{
  //   // 
  //   // 
  //   // if(validateInput()){
  //   //   let data = {
  //   //     ...userData,
  //   //     profile: profile,
  //   //     designation: businessName.trim(),
  //   //     company: company.trim(),
  //   //     currentCity: Business.name,
       
  //   //   }
  //   //   dispatch(updateUserData(data))
  //     navigation.navigate("GSTINScreen")
  //   // }
  //   // setOpen(true)
  // }

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };



  const handleConfirm = (date: any) => {
    console.warn("A date has been picked: ", date);
    let date1 =moment(date).format('LT');   // 3:39 PM

    const parsedTime = moment(date1, "hh:mm A"); // "A" denotes AM/PM

        const hour = parsedTime.format("h"); // This will return a string
        const minute = parsedTime.format("m"); // This will return a string
        const am = parsedTime.format("A"); // This will return a string
        setH1(addLeadingZero(hour))
        setM1(addLeadingZero(minute))
        setZ1(am)
    
     setDatePickerVisibility(false);
  };
  // console.log("CountryCodes => ", countryCodes);


  const handleConfirm2 = (date: any) => {
    console.warn("A date has been picked: ", date);
    let date1 =moment(date).format('LT');   // 3:39 PM

        const parsedTime = moment(date1, "hh:mm A"); // "A" denotes AM/PM
        const hour = parsedTime.format("h"); // This will return a string
        const minute = parsedTime.format("m"); // This will return a string
        const am = parsedTime.format("A"); // This will return a string
        setH2(addLeadingZero(hour))
        setM2(addLeadingZero(minute))
        setZ2(am)
    
     setDatePickerVisibility2(false);
  };
const filteredCountries = Array.isArray(countryCodes)
  ? countryCodes.filter(c =>
      c.name.toLowerCase().includes(searchTxt.toLowerCase()) ||
      c.dial_code.toLowerCase().includes(searchTxt.toLowerCase())
    )
  : [];



  const resendOtp = () => {
    if (isTimerRunning) return;
    let body = {
      phoneNumber: mobile,
    };

    callApi("resendOtp", "POST", body)
      .then((response) => {
        if (response.status == "success") {
          dispatch(updateOtpValue({ value: "", index: 4 }));
          setTimerRunning(true);
          showMessage("New OTP Sent Successfully.");
        } else {
          showMessage(response.message);
        }
      })
      .catch((error) => {
        showMessage("Oops " + error);
      });
  };


  function addLeadingZero(number: { toString: () => string; }) {
    return number.toString().padStart(2, '0');
  }

 return (
  <View style={styles.screen}>
    <FocusAwareStatusBar backgroundColor={Colors.hex_0000007A} barStyle="light-content" />
    <View style={styles.card}>

      {/* Header */}
      <Text style={styles.title}>Hi! {userData.firstName} {userData.lastName}</Text>
      <Text style={styles.subtitle}>
        Welcome to <Text style={{fontWeight:"600"}}>DylerApp Business</Text>
      </Text>

      {/* Office Location */}
  <Text style={styles.label}>Office Location</Text>

<Pressable style={styles.locationField} onPress={()=>setOpen(true)}>
    
    {/* Placeholder / Selected Address */}
    <Text style={{
        flex:1,
        color: currentCity.address === "Pick your Office Location" ? Colors.hex_666666 : Colors.hex_666666,
        fontSize: fontSize.font14,
        fontWeight:"400",
        fontFamily: fontType.manrope
    }}>
        {currentCity.address}
    </Text>

    {/* Right Icon */}
    <LoactionIcon width={20} height={20} />
</Pressable>

      {/* Office Address */}
    {/* Office Address */}
<Text style={styles.label}>Office Address</Text>

<TextInput
  style={styles.addressField}
  placeholder="Type your office address"
  placeholderTextColor={Colors.hex_666666}
  value={companyAddress}
  onChangeText={setCompanyAddress}
  onSubmitEditing={()=>mobileRef.current?.focus()}
/>

<Text style={{fontSize: fontSize.font14,fontWeight:"400",marginBottom:1, color:Colors.hex_666666}}>Office Contact Number</Text>

{/* 📌 Phone Section */}
<View style={styles.phoneRow}>

  {/* 🌍 Country Code Input + Dropdown */}
  <View style={{position: "relative"}}>
    <TextInput
      style={styles.codeInput}
      value={country.dial_code}
      onFocus={() => setSelectCountry(true)}
      onChangeText={(t) => {
        setCountry({...country, dial_code:t});
        setSearchTxt(t);
        setSelectCountry(true);
      }}
      keyboardType="numeric"
      maxLength={5}
    />

    {/* Dropdown */}
    {selectCountry && (
      <View style={styles.dropdownBox}>
        <ScrollView style={{maxHeight: 200}}>
         
          {/* Show first 6 only */}
          {filteredCountries.slice(0,6).map((item,index)=>(
            <Pressable
              key={index}
              style={styles.dropItem}
              onPress={()=>{
                setCountry(item);
                setSelectCountry(false);
                setSearchTxt("");
              }}
            >
              <Text style={{fontSize: fontSize.font14, color:Colors.hex_666666 , fontWeight:"400"}}>{item.dial_code}</Text>
              <DownIcon width={12} height={12} style={{marginLeft:6}} /> 
            </Pressable>
          ))}

          {/* Show scroll note if more available */}
          {filteredCountries.length > 6 && (
            <Text style={styles.scrollNote}>Scroll for more...</Text>
          )}

        </ScrollView>
      </View>
    )}
  </View>

  {/* 📞 Mobile Number Input */}
  <TextInput
    placeholder="Enter Number"
    style={[styles.mobileInput, styles.mobileInputBox]}
    keyboardType="numeric"
    maxLength={10}
    value={mobile}
    onChangeText={setMobile}
  />

</View>





      {/* OTP Section */}
      {isOTP && (
        <View style={{alignItems:'center',marginTop:10}}>
          <OtpInput/>
          <Text style={styles.otpText}>Enter 4 digit code</Text>

          {isTimerRunning ? (
            <Timer duration={30} onTimeEnd={()=>setTimerRunning(false)} isTimerRunning/>
          ) : (
            <Pressable style={styles.resendRow} onPress={resendOtp}>
              <Image source={Icons.resend} style={styles.resendIcon}/>
              <Text style={styles.resendText}>Resend SMS</Text>
            </Pressable>
          )}
        </View>
      )}

      {/* Bottom Buttons */}
      {!isOTP ? (
        <TouchableOpacity style={styles.sendBtn} onPress={sendOtp}>
          <Text style={styles.sendTxt}>Send OTP</Text>
        </TouchableOpacity>
      ) : (
       <TouchableOpacity style={styles.submitBtn} onPress={onNext}>
  <Text style={styles.submitTxt}>Submit</Text>
</TouchableOpacity>

      )}

    </View>

    {/* Modals */}
    <CompleteGooglePlace isOpen={isOpen} onClosed={()=>setOpen(false)} onPress={onSelectCity}/>
    <DateTimePickerModal isVisible={isDatePickerVisible} mode="time" onConfirm={handleConfirm} onCancel={()=>setDatePickerVisibility(false)}/>
    <DateTimePickerModal isVisible={isDatePickerVisible2} mode="time" onConfirm={handleConfirm2} onCancel={()=>setDatePickerVisibility2(false)}/>


  </View>

 

)

}

export default BusinessAddress

const styles = StyleSheet.create({
  addressField:{
  height:50,
  borderWidth:1,
  borderColor:Colors.hex_e0e0e0,
  borderRadius:16,
  backgroundColor:Colors.hex_fff,
  paddingHorizontal:14,
  fontSize: fontSize.font14,
  marginBottom:10,
  color:Colors.hex_666666,
  fontFamily: fontType.manrope,
  fontWeight:'400'
},

  label:{
  fontSize: fontSize.font14,
  fontWeight:"400",
  marginBottom:6,
  color:Colors.hex_666666
},

locationField:{
  flexDirection:"row",
  alignItems:"center",
  borderWidth:1,
  borderRadius:16,
  borderColor:Colors.hex_e0e0e0,
  backgroundColor:Colors.hex_fff,
  paddingHorizontal:14,
  height:50,
  marginBottom:12,
  color:Colors.hex_666666
},

  // 📌 Place inside StyleSheet
phoneRow:{
  flexDirection:"row",
  alignItems:"center",
  marginVertical:12,
},

codeInput:{
  width:80,
  height:50,
  borderWidth:1,
  borderColor:Colors.hex_e0e0e0,
  borderRadius:14,
  textAlign:"center",
  fontSize: fontSize.font16,
  backgroundColor:Colors.hex_fff,
  fontWeight:"400",
  fontFamily: fontType.manrope,
  color:Colors.hex_666666
},

dropdownBox:{
  position:"absolute",
  top:52,
  width:80,
  backgroundColor:Colors.hex_fff,
  borderWidth:1,
  borderColor:Colors.hex_cfcfcf,
  borderRadius:10,
  zIndex:999,
  elevation:8,
  paddingVertical:4
},

dropItem:{
  paddingVertical:10,
  alignItems:"center",
  borderBottomWidth:0.5,
  borderColor:Colors.hex_eee
},

scrollNote:{
  textAlign:"center",
  paddingVertical:6,
  fontSize: fontSize.font12,
  color:Colors.hex_888
},

mobileInput:{
  flex:1,
  height:50,
  borderWidth:1,
  borderColor:Colors.hex_dcdcdc,
  borderRadius:14,
  marginLeft:10,
  paddingHorizontal:12,
  fontSize: fontSize.font16,
  backgroundColor:Colors.hex_fff
},


searchInput:{
  borderBottomWidth:1,
  borderColor:Colors.hex_eee,
  padding:8,
  fontSize: fontSize.font13
},

mobileInputBox:{
  flex:1,
  height:50,
  backgroundColor:Colors.hex_fff,
  borderRadius:16,
  borderWidth:1,
  borderColor:Colors.hex_e1e1e1,
  paddingHorizontal:14,
  justifyContent:"center",
},


  screen:{
    flex:1,
    backgroundColor:Colors.hex_0000007A,
    justifyContent:"center",
    alignItems:"center"
  },
  card:{
    width:"85%",
    backgroundColor:Colors.hex_fff,
    borderRadius:20,
    paddingVertical:25,
    paddingHorizontal:18,
  },

  /** Headers */
  title:{fontSize: fontSize.font16,fontWeight:"700",marginBottom:4,color:Colors.hex_3D3D3D},
  subtitle:{fontSize: fontSize.font14,color:Colors.hex_3D3D3D,marginBottom:16},

  /** Input Common */
  fieldBox:{
    backgroundColor:Colors.white,
    borderRadius:16,
    paddingHorizontal:14,
    marginBottom:5,
  },
  inputText:{fontSize: fontSize.font14,paddingVertical:10},

  /** OTP Buttons */
  sendBtn:{
    backgroundColor:Colors.hex_2E2D2B,
    paddingVertical:12,
    borderRadius:16,
    alignItems:"center",
    marginTop:10,
  },
  sendTxt:{color:Colors.hex_fff,fontSize: fontSize.font15,fontWeight:"600"},
  otpText:{marginTop:10,fontSize: fontSize.font13,color:Colors.hex_555},
  resendRow:{flexDirection:"row",alignItems:"center",marginTop:10},
  resendIcon:{width:16,height:16,resizeMode:"contain"},
  resendText:{marginLeft:6,fontSize: fontSize.font13,fontWeight:"600",color:Colors.hex_222},

  /** Submit */
  submitBtn:{
    backgroundColor:Colors.hex_2E2D2B,
    paddingVertical:12,
    borderRadius:16,
    alignItems:"center",
    justifyContent:"center",
    marginTop:20,
  },
  submitTxt:{color:Colors.hex_fff,fontSize: fontSize.font15,fontWeight:"700"},


  codeContainer:{
    width:85,
    height:50,
    backgroundColor:Colors.hex_fff,
    borderRadius:16,
    borderWidth:1,
    borderColor:Colors.hex_e1e1e1,
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    paddingHorizontal:8,
  },
  codeText:{fontSize: fontSize.font14,fontWeight:"600",color:Colors.hex_000},
  arrowIcon:{width:10,height:10,marginLeft:6,resizeMode:"contain"},

  mobileContainer:{
    height:50,
    borderWidth:1,
    borderRadius:16,
    borderColor:Colors.hex_e1e1e1,
    backgroundColor:Colors.hex_fff,
    marginLeft:10,
    justifyContent:"center",
    paddingHorizontal:12
  },
 

  /** Country Sheet */
  countryItem:{
    paddingVertical:14,
    paddingHorizontal:20,
    borderBottomWidth:0.6,
    borderBottomColor:Colors.hex_ddd
  },
  countryText:{fontSize: fontSize.font14,color:Colors.hex_000},
  searchBox:{
  padding:12,
  paddingBottom:0,
  backgroundColor:Colors.hex_fff
}

});
