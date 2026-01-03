import React, { useRef, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Pressable, StatusBar } from "react-native"
import { Container, GooglePlaces, InputField } from "../../Component";
import { Icons, Images, colors, fontSize, matrics } from "../../Theme";
import { Ripple } from "../../MiniLibs";
import mainStyle from "../../Theme/Styles";
import { useDispatch, useSelector } from "react-redux";
import { updateUserData } from "../../Redux/Actions/UserAction";
import ImageCropPicker from "react-native-image-crop-picker";
import { showMessage } from "../../Utils";
import Image from "../../Component/Image";
interface city {
  "cityName": string,
  "longitude": string | number,
  "latitude": string | number
}
const SignupPart1=(props: any)=>{

  const { navigation } = props
  const dispatch = useDispatch()
  const { userData } = useSelector((state: any)=> state.user)

  const [isOpen, setOpen] = useState(false)
  const [profile, setProfile] = useState({"mime": "", "path": ""})
  const [designation, setDesignation] = useState("")
  const [company, setCompany] = useState("")
  const [currentCity, setCurrentCity] = useState<city>({
    "cityName": "Where You Currently Live",
    "longitude": "",
    "latitude": ""
  })
  const [homeCity, setHomeCity] = useState<city>({
    "cityName": "Enter Your Hometown",
    "longitude": "",
    "latitude": ""
  })
  const [cityType, setCityType] = useState("current")
  const [checkpro,setCheckPro]=useState(false)

  const desRef = useRef(null)
  const companyRef = useRef(null)

  const openGallery=()=>{
    ImageCropPicker.openPicker({
      mediaType: "photo",
      cropping: true,
      freeStyleCropEnabled: true
      // height: 500,
      // width: 500
    })
    .then((image)=>{
      // 
      setProfile(image)
      setCheckPro(false)
    }).catch((error) => {
      // Handling error, including user cancellation
      if (error.message === 'User cancelled image selection') {
        // Show a custom message to the user
        // alert('You cancelled the image selection.');
      } else {
        // Handle other errors if any
        console.error(error);
        // alert('An error occurred while selecting the image.');
      }
    });
  }

  const onSelectCity=(data: any)=>{
    console.log("data",JSON.stringify(data));
    setOpen(false)
    if(cityType==="current"){
      let obj = {
        "cityName": data.formatted_address,
        "longitude": data.geometry.location.lng,
        "latitude": data.geometry.location.lat
      }
      setCurrentCity(obj)
    }else{
      let obj = {
        "cityName": data.formatted_address,
        "longitude": data.geometry.location.lng,
        "latitude": data.geometry.location.lat
      }
      setHomeCity(obj)
    }
  }

  const validateInput=()=>{
    if(profile.mime == ""){
      showMessage("Please Select Profile Image")
      setCheckPro(true)
      return false
    }

    if(designation === ""){
      showMessage("Please Enter Your Designation.")
      return false
    }

    if(company === ""){
      showMessage("Please Enter Your Company Name.")
      return false
    }

    if(currentCity.latitude === ""){
      showMessage("Please Enter Your Current City.")
      return false
    }

    if(homeCity.latitude === ""){
      showMessage("Please Enter Your Home City.")
      return false
    }

    return true
  }

  const onNext=()=>{
   
    if(validateInput()){
      let data = {
        ...userData,
        profile: profile,
        designation: designation.trim(),
        company: company.trim(),
        currentCity: currentCity,
        homeCity: homeCity,
      }
      dispatch(updateUserData(data))
      navigation.navigate("SignupPart2")
    }
    // setOpen(true)
  }

  return(
    <Container>
      <Text style={[mainStyle.h2, styles.username]}>Hi ! {userData.firstName} {userData.lastName}</Text>
      {/* <Pressable style={styles.dpView} onPress={openGallery}>
        <Image 
        type = {profile.mime === ""?"1":""} 
        source={profile.mime === "" ? Images.dummy1 : {uri: profile.path}} style={styles.userDp} />
      </Pressable> */}

      <Pressable style={[styles.dpView,{borderColor:checkpro? 'red':'black'}]} onPress={openGallery}>
        <Image
          type={profile.mime === '' ? '1' : ''}
          source={profile.mime === '' ? Images.dummy1 : {uri: profile.path}}
          style={styles.userDp}
        />
      </Pressable>
      <InputField
        ref={desRef}
        label="Designation"
        placeholder="Enter Your Post"
        onChangeText={(text: any)=>setDesignation(text)}
        onSubmitEditing={()=>companyRef.current.focus()}
        returnKeyType="next"
      />
      <InputField
        ref={companyRef}
        label="Company/Organization"
        placeholder="Enter Your Organisation Name"
        onChangeText={(text: any)=>setCompany(text)}
      />
      <InputField
        label="Current City"
        placeholder="Where You Currently Live"
        type="locationPicker"
        pickerTextExt={{color: currentCity.cityName === "Where You Currently Live"?colors.gray:colors.baseBlack}}
        openPicker={()=>{setOpen(true), setCityType("current")}}
        editable={false}
        value={currentCity.cityName}
      />
      <InputField
        label="Home City"
        placeholder="Enter Your Hometown"
        type="locationPicker"
        pickerTextExt={{color: homeCity.cityName === "Enter Your Hometown"?colors.gray:colors.baseBlack}}
        openPicker={()=>{setOpen(true), setCityType("home")}}
        editable={false}
        value={homeCity.cityName}
      />

        <View style={{flex: 1, justifyContent: "flex-end"}} >
          <Ripple style={mainStyle.ripple} onPress={onNext}>
            <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} type="1" />
          </Ripple>
        </View>

        <GooglePlaces
          isOpen={isOpen}
          onClosed={()=>setOpen(false)}
          onPress={onSelectCity}
        />
        </Container>
  )
}

export default SignupPart1

const styles = StyleSheet.create({
    container: {
        minHeight: matrics.screenHeight,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
      },
      getStarted: {
        marginBottom: matrics.screenWidth*6/100,
        marginTop: matrics.screenWidth*15/100,
      },
      username: {
        color: colors.baseBlack,
        marginBottom: matrics.screenWidth*6/100,
        marginTop: matrics.screenWidth*10/100
      },
      // nextBtnImage: {
      //   height: matrics.screenWidth*16/100,
      //   aspectRatio: 1/1,
      // },
      // ripple: {
      //   marginBottom: matrics.screenWidth*10/100,
      //   borderRadius: matrics.screenWidth*8/100,
      // },
      dpView: {
        height: (matrics.screenWidth * 22) / 100,
        width: (matrics.screenWidth * 22) / 100,
        borderRadius: (matrics.screenWidth * 15) / 100,
        borderColor: colors.baseBlack,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: (matrics.screenWidth * 0.5) / 100,
        marginBottom: (matrics.screenWidth * 5) / 100,
      },
      userDp: {
        height: (matrics.screenWidth * 20) / 100,
        width: (matrics.screenWidth * 20) / 100,
        borderRadius: (matrics.screenWidth * 10) / 100,
      }
})