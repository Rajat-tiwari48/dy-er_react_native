import React, { useRef, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, StatusBar } from "react-native"
import { BottomSheet, Button, Container, GooglePlaces, InputField, OtpInput } from "../../Component";
import { Icons, Images, colors, fontSize, fontType, matrics } from "../../Theme";

import { Ripple } from "../../MiniLibs";
import mainStyle from "../../Theme/Styles";
import { useDispatch, useSelector } from "react-redux";
import { updateLoaderStatus, updateOtpValue, updateUserData } from "../../Redux/Actions/UserAction";
import ImageCropPicker from "react-native-image-crop-picker";
import { showMessage } from "../../Utils";
import Timer from "../../Component/Timer";
import Image from "../../Component/Image";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import moment, { min } from "moment";
import { callApi } from "../../Utils/ApiConfig";
import CompleteGooglePlace from "../../Component/CompleteGooglePlace";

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

  return(
    <Container>
       <Text style={[mainStyle.h2, styles.username]}>
        Hi ! {userData.firstName} {userData.lastName}
      </Text>
      <Text style={[mainStyle.h2, styles.welcome_text]}>
        Welcome To
        <Text
          style={[mainStyle.h2, styles.username, {fontSize: fontSize.font18}]}>
          {' '}
          DialerApp Business
        </Text>
      </Text>
     {/* <View style={{width:"100%", paddingLeft: (matrics.screenWidth * 5) / 100,}}>
         <Text style={[styles.welcome_text]}>Business Hours</Text>
    <View style={{flexDirection:'row',marginBottom:'15%'}}>
      <Pressable style={{flexDirection:'row',}} 
                 onPress={()=>showDatePicker()}>
         <Text style={[styles.timeBox]}>{h1}</Text>
         <Text style={[styles.timeBox,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>{m1}</Text>
         <Text style={[styles.timeBox,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>{z1}</Text>
         </Pressable>
         <Text style={[styles.to_text,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>To</Text>
         <Pressable style={{flexDirection:'row',}} 
                 onPress={()=>setDatePickerVisibility2(true)}>
         <Text style={[styles.timeBox,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>{h2}</Text>
         <Text style={[styles.timeBox,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>{m2}</Text>
         <Text style={[styles.timeBox,{ marginLeft: (matrics.screenWidth * 2) / 100,}]}>{z2}</Text>
         </Pressable>
         </View>
     </View> */}
      <View style={{width:"100%",marginTop:"5%",marginBottom:'10%',alignItems:'center', }}>
     
   
     <InputField
              label="Office Location"
              placeholder="Pick your Office Location"
              type="locationPicker"
              openPicker={()=>{setOpen(true)}}
              editable={false}
              placeholderTextColor={colors.placeholder}
              value={currentCity.address}
            />
            
      <InputField
        ref={companyRef}
        label="Office Address"
        value={companyAddress}
        mainExtStyle={{width: matrics.screenWidth*70/100,marginTop:'2%'}}
        onSubmitEditing={() => mobileRef.current?.focus()} // Focus next field
        placeholder="Type your Office Address"
        onChangeText={(text: any)=>setCompanyAddress(text)}
      />

     
      <InputField 
          ref={mobileRef}
          label="Office Contact Number"
          placeholder="Mobile Number" 
          placeholderTextColor={colors.placeholder}
          mainExtStyle={{width: matrics.screenWidth*70/100,marginTop:'2%'}}
          inputExtStyle={styles.inputExt}
          inputContainerExt={styles.inputContainerExt}
          prefixText={country.dial_code}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="numeric"
          editable={mobileEdit}
          returnKeyType="done"
          maxLength={10}
          onChangeText={(text: string)=>setMobile(text)}
        />

        {isOTP && 
    <View style={{alignItems:'center'}}>

            <OtpInput/>

        <Text style={styles.code}>Enter 4 Digit Code</Text>
      {isTimerRunning ? (
        <Timer
          duration={30}
          onTimeEnd={() => setTimerRunning(false)}
          isTimerRunning={isTimerRunning}
        />
      ) : (
        <Pressable style={styles.resendView}
         onPress={resendOtp}
         >
          <Image source={Icons.resend} style={styles.resendIcon} type="1"/>
          <Text style={styles.resend}>Resend SMS</Text>
        </Pressable>
      )}    
     

   </View>
   }
  
  {isOTP ? 
   
      <View style={{flex: 1, }} >
      <Ripple style={[mainStyle.ripple,{}]} onPress={onNext}>
        <Image source={Icons.rightArrow} style={[mainStyle.nextBtnImage,]} type='1' />
      </Ripple>
    </View>
   :
    <View style={{flex: 1, justifyContent: 'flex-end',marginTop:'10%',width:'100%',alignItems:'center'}}>
     <Button
       title="Send Otp"
       buttonExtStyle={{marginVertical: (matrics.screenWidth * 8)/100, width: matrics.screenWidth*40/100,}}
       onPress={sendOtp}
     />
   </View>
}
    
  
    
        <CompleteGooglePlace
          isOpen={isOpen}
          onClosed={()=>setOpen(false)}
          onPress={onSelectCity}
        />

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={()=>setDatePickerVisibility(false)}
      />

    <DateTimePickerModal
        isVisible={isDatePickerVisible2}
        mode="time"
        onConfirm={handleConfirm2}
        onCancel={()=>setDatePickerVisibility2(false)}
      />
      </View>
        </Container>
  )
}

export default BusinessAddress

const styles = StyleSheet.create({
    container: {
        minHeight: matrics.screenHeight,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
      },
      inputExt: {
        fontSize: fontSize.font14,
        height: matrics.screenWidth*10/100,
        paddingTop: 0,
        paddingBottom: 0,
        // backgroundColor: "red"
      },
      getStarted: {
        marginBottom: matrics.screenWidth*6/100,
        marginTop: matrics.screenWidth*15/100,
      },
      username: {
        color: colors.baseBlack,
       
        marginTop: matrics.screenWidth*10/100
      },
      welcome_text:{
        color: colors.baseBlack,
        marginBottom: (matrics.screenWidth * 6) / 100,
        fontSize: fontSize.font18,
        fontFamily: fontType.NunitoRegular,
        
      },
      timeBox:{
        color: colors.lightBlack,
        fontSize: fontSize.font18,
        padding:'1.5%',
        fontFamily: fontType.NunitoLight,
        marginTop: (matrics.screenWidth * 2) / 100,
        marginLeft: (matrics.screenWidth * 6) / 100,
        backgroundColor: colors.inputBg,
      },
      to_text:{
        color: colors.lightBlack,
        fontSize: fontSize.font16,
        padding:'1.5%',
        fontFamily: fontType.NunitoLight,
        marginTop: (matrics.screenWidth * 2) / 100,
        marginLeft: (matrics.screenWidth * 6) / 100,
       
      },
      // nextBtnImage: {
      //   height: matrics.screenWidth*16/100,
      //   aspectRatio: 1/1,
      // },
      // ripple: {
      //   marginBottom: matrics.screenWidth*10/100,
      //   borderRadius: matrics.screenWidth*8/100,
      // },
      inputContainerExt: {
        backgroundColor: colors.inputBg,
    
        borderRadius: (matrics.screenWidth * 8) / 100,
        paddingHorizontal: (matrics.screenWidth * 4) / 100,
        marginVertical: (matrics.screenWidth * 2) / 100,
      },
      pickerTextExt: {
        flex: 1,
        fontSize: fontSize.font16,
        textAlignVertical: "center",
        height: matrics.screenWidth*10/100,
        marginVertical: 0
      },
      dpView: {
        height: matrics.screenWidth*25/100,
        width: matrics.screenWidth*25/100,
        borderRadius: matrics.screenWidth*15/100,
        borderColor: colors.baseBlack,
        backgroundColor: colors.white,
        justifyContent:"center",
        alignItems: "center",
        borderWidth: matrics.screenWidth*2.3/100,
        marginBottom: matrics.screenWidth*5/100
      },
      userDp: {
        height: matrics.screenWidth*20/100,
        width: matrics.screenWidth*20/100,
        borderRadius: matrics.screenWidth*10/100
      },
      resendView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: (matrics.screenWidth * 2) / 100,
      },
      resend: {
        fontSize: fontSize.font14,
        fontFamily: fontType.NunitoBold,
        color: colors.lightBlack,
        marginLeft: (matrics.screenWidth * 1) / 100,
      },
      resendIcon: {
        width: (matrics.screenWidth * 3.5) / 100,
        // height: matrics.screenWidth*4/100,
        aspectRatio: 1 / 1,
      },
      code: {
        fontSize: fontSize.font14,
        color: colors.lightBlack,
        fontFamily: fontType.NunitoRegular,
        marginVertical: (matrics.screenWidth * 4) / 100,
      },
})