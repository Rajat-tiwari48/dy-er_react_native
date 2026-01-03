import React, { useRef, useState } from 'react';
import {View, Text, ScrollView, StyleSheet, Image, StatusBar, Platform} from 'react-native';
import {BottomSheet, Button, Container, InputField} from '../../Component';
import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
import {Ripple} from '../../MiniLibs';
import { useDispatch, useSelector } from 'react-redux';
import { bloodGroups, checkEmail, showMessage, validateMobile } from '../../Utils';
import { callApi, callApiFormdata } from '../../Utils/ApiConfig';
import { updateLoaderStatus, updateUserData } from '../../Redux/Actions/UserAction';
import { CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignupPart2 = (props: any) => {
  const {navigation} = props;
  const dispatch = useDispatch()
  const { userData , linkData } = useSelector((state: any)=> state.user)

  console.log("linkData in signupprt2: ",linkData);
  
  const [sim2, setSim2] = useState("")
  const [email, setEmail] = useState("")
  const [upi, setUpi] = useState("")
  const [bloodGroup, setBloodGroup] = useState("Select")
  const [isOpen, setOpen] = useState<boolean>(false);

  const emailRef = useRef(null)
  const upiRef = useRef(null)

  const onSelect=(item: any)=>{
    setOpen(false)
    setBloodGroup(item.name)
  }

  const validateInput=()=>{

    if(email.length == 0){
      showMessage("Please Enter Your Email Id")
      return false
    }

    if(!checkEmail(email)){
      showMessage("Please Enter Valid Email Id")
      return false
    }
    if(bloodGroup === "Select"){
      showMessage("Please Select Your Blood Group")
      return false
    }

    return true
  }

  const onNext = () => {
    // console.log("userData.dial_code+sim2",userData.dial_code+sim2);

    let array=[]
    array.push(userData.phoneNumber)
    if(sim2.length>0)
    array.push(sim2=="" ? "" : userData.dial_code+sim2)
    
    // navigation.navigate("CongratsScreen")
    if(validateInput()){
      dispatch(updateLoaderStatus(true))
     

      let formData = new FormData()
      formData.append("firstName", userData.firstName.trim())
      formData.append("lastName", userData.lastName.trim())
      formData.append("country", userData.country)
      formData.append("phoneNumber", userData.phoneNumber)
      formData.append("designation", userData.designation.trim())
      formData.append("company", userData.company.trim())
      formData.append("currentCity", JSON.stringify(userData.currentCity))
      formData.append("homeCity", JSON.stringify(userData.homeCity))
      formData.append("alternateNumber", JSON.stringify(array))
      formData.append("emailId", email.trim())
      formData.append("upiId", upi.trim())
      formData.append("bloodGroup", bloodGroup)

      /// 

      if(linkData!==null)
      {
           let reffrel_id = linkData?.isShowBussiness==="true"?linkData?.metaData?.businessUser?.refCode:linkData?.metaData?.refCode
           formData.append("ref_code",reffrel_id)
      }

      console.log("formdata L ",JSON.stringify(formData));
      
      if(userData.profile.path !== ""){
        let index = userData.profile.path.lastIndexOf('/');
        let img = {
          name: userData.profile.path.slice(index + 1),
          type: userData.profile.mime,
          uri: userData.profile.path,
        };
        formData.append("profile", img)
      }

      callApiFormdata("createUser", "POST", formData)
      .then((response)=>{
        
        if(response.status=="success"){
          let newData = {
            ...response.data,
            designation: userData.designation,
            company: userData.company,
            alternateNumber: JSON.stringify(array),
            emailId: email.trim(),
            upiId:  upi.trim(),
            bloodGroup: bloodGroup,
            token: response.token
          }
          console.log("new user create ======== ",newData);
          
          dispatch(updateUserData(newData))
          AsyncStorage.setItem("userData", JSON.stringify(newData))
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{
                name: "CongratsScreen"
              }]
            })
          )
        }
        dispatch(updateLoaderStatus(false))
      })
      .catch((error)=>{
        dispatch(updateLoaderStatus(false))
        showMessage("Oops "+error)
        // 
      })
    }
    // setOpen(true)
  };

  return (
    <Container>
      <Text style={styles.allUseful}>ALL USEFUL</Text>
      <Text style={styles.identities}>Identities</Text>
      <InputField
        label="SIM 1"
        prefixText=""
        placeholder={userData.phoneNumber}
        editable={false}
      />
      {/* <InputField
        label="SIM 2"
        prefixText={userData.dial_code}
        placeholder="Mobile Number"
        keyboardType="numeric"
        maxLength={10}
        onChangeText={(text: string) => setSim2(text)}
        onSubmitEditing={() => emailRef.current.focus()}
        returnKeyType="next"
      /> */}

      <InputField
        ref={emailRef}
        label="Email Id *"
        placeholder="Enter your email id"
        keyboardType="email-address"
        onChangeText={(text: string) => {
          setEmail(text);
        }}
        onSubmitEditing={() => upiRef.current.focus()}
        returnKeyType="next"
      />
      <InputField
        ref={upiRef}
        label="UPI Id"
        placeholder="Enter your UPI ID"
        onChangeText={(text: string) => {
          setUpi(text);
        }}
      />
      <InputField
        label="Blood Group"
        type="picker"
        placeholder={bloodGroup}
        openPicker={()=>setOpen(true)}
        mainExtStyle={{width: (matrics.screenWidth * 30) / 100}}
        pickerTextExt={styles.pickerTextExt}
      />

      {/* <View style={{flex: 1, justifyContent: 'flex-end'}}>
          <Ripple style={mainStyle.ripple} onPress={onNext}>
            <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} />
          </Ripple>
        </View> */}
      <View style={{flex: 1, justifyContent: 'flex-end'}}>
        <Button
          title="Done"
          buttonExtStyle={{marginVertical: (matrics.screenWidth * 8) / 100}}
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

export default SignupPart2;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnImage: {
    height: (matrics.screenWidth * 16) / 100,
    aspectRatio: 1 / 1,
  },
  ripple: {
    marginBottom: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 8) / 100,
  },
  allUseful: {
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoExtraBold,
    marginTop: (matrics.screenWidth * 6) / 100,
    color: colors.pureBlack,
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
    paddingTop:Platform.OS === "ios"?'12%':0,
    marginVertical: 0
  },
});
