import React, { useRef, useState } from 'react';
import {View, Text, ScrollView, StyleSheet, Image, StatusBar} from 'react-native';
import {BottomSheet, Button, Container, InputField} from '../../../../../Component';
import {Icons, colors, fontSize, fontType, matrics} from '../../../../../Theme';
import {Ripple} from '../../../../../MiniLibs';
import { useDispatch, useSelector } from 'react-redux';
import { bloodGroups, checkEmail, showMessage, validateMobile } from '../../../../../Utils';
import { callApi, callApiFormdata } from '../../../../../Utils/ApiConfig';
import { updateLoaderStatus, updateUserData } from '../../../../../Redux/Actions/UserAction';
import { CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from "../../../../../Theme/Colors";


const GSTINScreen = (props: any) => {
  const {navigation,route} = props;
  // 

  const dispatch = useDispatch()
  const { userData , linkData} = useSelector((state: any)=> state.user)

  const [gstin, setGstin] = useState("")
  const [emailid, setEmailId] = useState("")
  const [website, setWebsite] = useState("")
  const [accountNum, setAccountNum] = useState("")
  const [ifsc, setIfsc] = useState("")
  const [upiId, setUpiid] = useState("")
  const [data,setData]=useState(route.params.data)

  const [email, setEmail] = useState("")
  const [bloodGroup, setBloodGroup] = useState("B+")
  const [isOpen, setOpen] = useState<boolean>(false);

  const emailRef = useRef(null)
  const upiRef = useRef(null)

  const onSelect=(item: any)=>{
    setOpen(false)
    setBloodGroup(item.name)
  }

  const validateInput=()=>{

    if(gstin.length == 0){
      showMessage("Please Enter Your GSTIN ")
      return false
    }
    if(!checkEmail(email)){
      showMessage("Please Enter Valid Email Id")
      return false
    }

    if(website.length == 0){
      showMessage("Please Enter Your Website ")
      return false
    }
    // if(accountNum.length == 0){
    //   showMessage("Please Enter Your Account number ")
    //   return false
    // }

    // if(ifsc.length == 0){
    //   showMessage("Please Enter Your IFSC ")
    //   return false
    // }

    if(upiId.length == 0){
      showMessage("Please Enter Your UPI ID ")
      return false
    }


    return true
  }

  const onNext = () => {
    // navigation.navigate("CongratsBusScreen")
    if(validateInput()){
      // dispatch(updateLoaderStatus(true))
      // 

      let formData = new FormData()
      formData.append("buisnessname", data.buisnessname)
      formData.append("category", data.category)
      formData.append("description", data.description)
      formData.append("speciality", data.speciality)
      formData.append("officeAdress", data.officeAdress)
      formData.append("location",JSON.stringify(data.location))
      formData.append("startTime", data.startTime)
      formData.append("endTime", data.endTime)
      formData.append("officeContactNumber", data.officeContactNumber)
      formData.append("gstIn", gstin)
      formData.append("officeEmailId", email)
      formData.append("website", website)
      formData.append("accountNumber", accountNum)
      formData.append("ifscCode", ifsc)
      formData.append("upiId", upiId)

      if(data.profile.path !== ""){
        let index = data.profile.path.lastIndexOf('/');

        let img = {
          name: data.profile.path.slice(index + 1),
          type: data.profile.mime,
          uri: data.profile.path,
        };

        formData.append("profile", img)
      }

      console.log("formData  : ",formData);
    
      // 
      callApiFormdata("createBusinessUser", "POST", formData)
      .then((response)=>{
      
        console.log("response businessuserData : ",JSON.stringify(response));

        if(response.status=="success"){
         
          
          dispatch(updateUserData(response.userData))
          AsyncStorage.setItem("userData", JSON.stringify(response.userData))
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{
                name: "CongratsBusScreen"
              }]
            })
          )
         }else{
          showMessage(JSON.stringify(response.message))
         }
        dispatch(updateLoaderStatus(false))
      })
      .catch((error)=>{
        dispatch(updateLoaderStatus(false))
        showMessage("Oops "+JSON.stringify(error.message))
        // 
      })
    }
    // setOpen(true)
  };

  const onSkip = () => {
    // navigation.navigate("CongratsBusScreen")
    // if(validateInput()){
      // dispatch(updateLoaderStatus(true))
      // 

      let formData = new FormData()
      formData.append("buisnessname", data.buisnessname)
      formData.append("category", data.category)
      formData.append("description", data.description)
      formData.append("speciality", data.speciality)
      formData.append("officeAdress", data.officeAdress)
      formData.append("location",JSON.stringify(data.location))
      formData.append("startTime", data.startTime)
      formData.append("endTime", data.endTime)
      formData.append("officeContactNumber", data.officeContactNumber)

      if(linkData!==null)
      {
           let reffrel_id = linkData?.isShowBussiness==="true"?linkData?.metaData?.businessUser?.refCode:linkData?.metaData?.refCode
           formData.append("ref_code",reffrel_id)
      }

      console.log("formdata L ",JSON.stringify(formData));
      
      if(data.profile.path !== ""){
        let index = data.profile.path.lastIndexOf('/');

        let img = {
          name: data.profile.path.slice(index + 1),
          type: data.profile.mime,
          uri: data.profile.path,
        };

        formData.append("profile", img)
      }

      // 
      callApiFormdata("createBusinessUser", "POST", formData)
      .then((response)=>{
        console.log("response businessuserData : ",JSON.stringify(response));

        if(response.status=="success"){
         
          dispatch(updateUserData(response.userData))
          AsyncStorage.setItem("userData", JSON.stringify(response.userData))
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{
                name: "CongratsBusScreen"
              }]
            })
          )
         }else{
          showMessage(JSON.stringify(response.message))
         }
        dispatch(updateLoaderStatus(false))
      })
      .catch((error)=>{
        dispatch(updateLoaderStatus(false))
        showMessage("Oops "+JSON.stringify(error.message))
        // 
      })
    // }
    // setOpen(true)
  };



 return (
 <View style={styles.overlayContainer}>



    {/* Skip button at top right */}
    <View style={styles.skipView}>
      <Ripple onPress={onSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </Ripple>
    </View>

    {/* Popup Card */}
    <View style={styles.card}>
      <Text style={styles.title}>Add Business Details</Text>

      <InputField
        label="GSTIN"
        value={gstin}
        onChangeText={setGstin}
        placeholder="## #### #### #### ##"
        inputContainerStyle={styles.inputBox}
      />

      <InputField
        label="Official Email Id"
        value={email}
        placeholder="john.doe@example.com"
        onChangeText={setEmail}
        inputContainerStyle={styles.inputBox}
      />

      <InputField
        label="Website"
        value={website}
        placeholder="example.com"
        onChangeText={setWebsite}
        inputContainerStyle={styles.inputBox}
      />

      <InputField
        label="UPI Id"
        value={upiId}
        placeholder="example@xyz"
        onChangeText={setUpiid}
        inputContainerStyle={styles.inputBox}
      />

      <Button
        title="Done"
        onPress={onNext}
        buttonExtStyle={styles.doneButton}
      />
    </View>

    <BottomSheet
      isOpen={isOpen}
      data={bloodGroups}
      onSelect={onSelect}
      onClosed={() => setOpen(false)}
      showSearchBar={false}
    />
  </View>
);
};



export default GSTINScreen;

const styles = StyleSheet.create({
  overlayContainer:{
    flex:1,
    backgroundColor:Colors.hex_0000007A,  // blur dim effect like screenshot
    justifyContent:"center",
    alignItems:"center",
  },

  skipView:{
    position:"absolute",
    top:40,
    right:25,
    zIndex:10
  },

  skipText:{
    fontSize: fontSize.font14,
    fontWeight:"700",
    color:Colors.hex_fff
  },

  card:{
    width:"85%",
    backgroundColor:Colors.hex_fff,
    borderRadius:20,
    paddingVertical:15,
    paddingHorizontal:20,
    alignSelf:"center"
  },

  title:{
    fontSize: fontSize.font16,
    fontWeight:"700",
    marginBottom:15,
    color:Colors.hex_3D3D3D,
    fontFamily: fontType.manrope
  },

  inputBox:{
    borderWidth:1,
    borderColor:Colors.hex_ddd,
    borderRadius:16,
    backgroundColor:Colors.hex_fff,
    paddingHorizontal:8,
    height:48,
    marginTop:8,
    marginBottom:12,
  },

  doneButton:{
    backgroundColor:Colors.hex_2E2D2B,
    borderRadius:16,
    marginTop:10,
    height:48,
  },
});

