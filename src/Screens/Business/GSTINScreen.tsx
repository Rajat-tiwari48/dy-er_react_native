import React, { useRef, useState } from 'react';
import {View, Text, ScrollView, StyleSheet, Image, StatusBar} from 'react-native';
import {BottomSheet, Button, Container, InputField} from '../../Component';
import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
import {Ripple} from '../../MiniLibs';
import { useDispatch, useSelector } from 'react-redux';
import { bloodGroups, checkEmail, showMessage, validateMobile } from '../../Utils';
import { callApi, callApiFormdata } from '../../Utils/ApiConfig';
import { updateLoaderStatus, updateUserData } from '../../Redux/Actions/UserAction';
import { CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';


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
    <Container>
        <View style={styles.skipView}>
          <Ripple style={styles.ripple} onPress={onSkip}>
      <Text style={styles.allUseful}>Skip</Text>
      </Ripple>
      <Ripple style={styles.ripple} onPress={onSkip}>
            <Image source={Icons.rightArrow} style={styles.nextBtnImage} />
          </Ripple>
      
      </View>
      <InputField
        label="GSTIN" 
        prefixText=""
        value={gstin}
        onChangeText={(text: string) => setGstin(text)}
        placeholder={"Enter your GSTIN Number"}
      />
      <InputField
        label="Offical Email id"
        prefixText={''}
        value={email}
        placeholder="Enter your Email Id"
        onChangeText={(text: string) => setEmail(text)}
        returnKeyType="next"
      />
      <InputField
       value={website}
        label="Website"
        placeholder="Enter Website URL"
        keyboardType="email-address"
        onChangeText={(text: string) => {
          setWebsite(text);
        }}
       
        returnKeyType="next"
      />
      {/* <InputField
        value={accountNum}
        label="Account Number"
        placeholder="e.g. 0011101001010"
        onChangeText={(text: string) => {
          setAccountNum(text);
        }}
      />

        <InputField
        value={ifsc}
        label="IFSC Code"
        placeholder="e.g. XX00XXO"
        onChangeText={(text: string) => {
          setIfsc(text);
        }}
      /> */}

    <InputField
        value={upiId}
        label="UPI Id"
        placeholder="Enter UPI ID"
        onChangeText={(text: string) => {
          setUpiid(text);
        }}
      />
      
      {/* <View style={{flex: 1, justifyContent: 'flex-end'}}>
          <Ripple style={mainStyle.ripple} onPress={onNext}>
            <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} />
          </Ripple>
        </View> */}
      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <Button
          title="Done"
          buttonExtStyle={{marginVertical: (matrics.screenWidth * 18) / 100}}
          onPress={onNext}
        />
      </View>

      <BottomSheet
        isOpen={isOpen}
        data={bloodGroups}
        onSelect={onSelect}
        onClosed={()=>setOpen(false)}
        showSearchBar={false}
      />
    </Container>
  );
};

export default GSTINScreen;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipView:{
    flexDirection:'row',
    alignItems:'center',
    width:'100%',
    marginRight:'10%',
    justifyContent:'flex-end',
    marginBottom:'3%',
    marginTop:'20%'
  },
  nextBtnImage: {
    height: (matrics.screenWidth * 6) / 100,
    aspectRatio: 1 / 1,
  },
  ripple: {
    
    borderRadius: (matrics.screenWidth * 8) / 100,
  },
  allUseful: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoExtraBold,
    marginTop: (matrics.screenWidth * 6) / 100,
    marginBottom:(matrics.screenWidth * 6) / 100,
    marginRight:'2%',
    color: colors.baseBlack,
    textAlign:'right'
  },
  identities: {
    fontSize: fontSize.font34,
    fontFamily: fontType.DancingRegular,
    color: colors.pureBlack,
    marginBottom: (matrics.screenWidth * 12) / 100,
  },
  pickerTextExt: {
    flex: 1,
    fontSize: fontSize.font16,
    textAlignVertical: "center",
    height: matrics.screenWidth*10/100,
    marginVertical: 0
  },

});
