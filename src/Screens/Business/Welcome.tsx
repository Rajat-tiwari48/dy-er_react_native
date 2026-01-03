import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
  Platform,
} from 'react-native';
import {
  BottomSheet,
  Container,
  GooglePlaces,
  InputField,
} from '../../Component';
import {Icons, Images, colors, fontSize, fontType, matrics} from '../../Theme';

import {Ripple} from '../../MiniLibs';
import mainStyle from '../../Theme/Styles';
import {useDispatch, useSelector} from 'react-redux';
import {updateUserData} from '../../Redux/Actions/UserAction';
import ImageCropPicker from 'react-native-image-crop-picker';
import {ServicesData,showMessage} from '../../Utils';
import Image from '../../Component/Image';
interface business {
  name: string;
}

let business = [{name: 'software'}, {name: 'hardware'}];
const Welcome = (props: any) => {
  const {navigation} = props;
  const dispatch = useDispatch();
  const {userData} = useSelector((state: any) => state.user);
  const [Business, setBusiness] = useState<business>({name: 'Select Business Category'});
  const [checkpro,setCheckPro]=useState(false)
  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState({mime: '', path: ''});
  const [businessName, setBusinessName] = useState('');
  const [company, setCompany] = useState('');
  const [aboutbus, setAboutBus] = useState('');
  const [speciality,setSpeciality]=useState('')
  //   const [currentCity, setCurrentCity] = useState<city>({
  //     "cityName": "Pabda",
  //     "longitude": "",
  //     "latitude": ""
  //   })
  //   const [homeCity, setHomeCity] = useState<city>({
  //     "cityName": "Barwala",
  //     "longitude": "",
  //     "latitude": ""
  //   })
  const [cityType, setCityType] = useState('current');

  const desRef = useRef(null);
  const companyRef = useRef(null);

  const openGallery = () => {
    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
      // height: 500,
      // width: 500
    }).then(image => {
      // console.log("image", image)
      setProfile(image);
      setCheckPro(false)
    });
  };

  //   const onSelectCity=(data: any, details: any)=>{
  //     // console.log("google", JSON.stringify(data))
  //     // console.log("google", JSON.stringify(details))
  //     setOpen(false)
  //     if(cityType==="current"){
  //       let obj = {
  //         "cityName": details.name,
  //         "longitude": details.geometry.location.lng,
  //         "latitude": details.geometry.location.lat
  //       }
  //       setCurrentCity(obj)
  //     }else{
  //       let obj = {
  //         "cityName": details.name,
  //         "longitude": details.geometry.location.lng,
  //         "latitude": details.geometry.location.lat
  //       }
  //       setHomeCity(obj)
  //     }
  //   }

  const validateInput = () => {

    if (profile.mime == '') {
      showMessage('Please Select Profile Image');
      setCheckPro(true)
      return false;
    }

    if (businessName === '') {
      showMessage('Please Enter Your Business Name.');
      return false;
    }

    if (Business.name === 'Select Business Category') {
      showMessage('Please Select Business Category');
      return false;
    }

    if (aboutbus === '') {
      showMessage('Please Enter Description.');
      return false;
    }

    if(speciality === ""){
      showMessage("Please Enter Your Speciality.")
      return false
    }

    return true;
  };

  

  const onNext = () => {
    // console.log("currentCity", currentCity)
    // console.log("homeCity", homeCity)
    if(validateInput()){
      let data = {
        buisnessname:businessName,
        category:Business.name,
        description:aboutbus,
        speciality:speciality,
        profile:profile

      }
      
      console.log("data from bussines welcome screen : ",data);
      
      navigation.navigate('BusinessAddress',{data:data});
    }
    //   dispatch(updateUserData(data))
   
    // }
    // setOpen(true)
  };

  const openPicker = () => {
    setOpen(true);
  };
  const onSelect = (item: business) => {
    setOpen(false);
   
    setBusiness(item);
  };

  return (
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
      <Pressable style={[styles.dpView,{borderColor:checkpro? 'red':'black'}]} onPress={openGallery}>
        <Image
          type={profile.mime === '' ? '1' : ''}
          source={profile.mime === '' ? Images.dummy1 : {uri: profile.path}}
          style={styles.userDp}
        />
      </Pressable>
      <InputField
        ref={desRef}
        label="Business Name*"
        placeholder="Enter your Business Name"
        onChangeText={(text: any) => setBusinessName(text)}
        // onSubmitEditing={() => companyRef.current.focus()}
        returnKeyType="next"
      />
      <InputField
        placeholder={Business.name}
        type="picker"
        label="Category*"
        openPicker={openPicker}
        mainExtStyle={{width: (matrics.screenWidth * 70) / 100}}
        inputContainerExt={styles.inputContainerExt}
        pickerTextExt={styles.pickerTextExt}
      />

      <InputField
        ref={desRef}
        label="Description"
        inputExtStyle={{
          height: (matrics.screenWidth * 20) / 100,
          textAlignVertical: 'top',
        }}
        placeholder="About Your Business"
        multiline={true}
        blurOnSubmit={true}
        value={aboutbus}
        returnKeyType="default"
        onChangeText={(text: any) => setAboutBus(text)}
      />
      <InputField
        ref={companyRef}
        value={speciality}
        label="Speciality"
        placeholder="Write your Speciality here"
        onChangeText={(text: any) => setSpeciality(text)}
      />
       <Text style={[mainStyle.h2, styles.spec_text]}>
      {"Your Speciality will be highlighted to your profile"} </Text>
      {/* <InputField
        label="Current City"
        // placeholder="Pabra"
        type="locationPicker"
        openPicker={()=>{setOpen(true), setCityType("current")}}
        editable={false}
        value={currentCity.cityName}
      />
      <InputField
        label="Home City"
        // placeholder="Barwala, Hisar"
        type="locationPicker"
        openPicker={()=>{setOpen(true), setCityType("home")}}
        editable={false}
        value={homeCity.cityName}
      /> */}

      <View style={{flex: 1, justifyContent: 'flex-end', overflow: 'hidden'}}>
        <Ripple style={mainStyle.ripple} onPress={onNext}>
          <Image
            source={Icons.rightArrow}
            style={[mainStyle.nextBtnImage]}
            type="1"
          />
        </Ripple>
      </View>

      {/* <GooglePlaces
          isOpen={isOpen}
          onClosed={()=>setOpen(false)}
          onPress={onSelectCity}
        /> */}

      <BottomSheet
        isOpen={isOpen}
        data={ServicesData}
        onSelect={onSelect}
        onClosed={() => setOpen(false)}
      />
    </Container>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStarted: {
    marginBottom: (matrics.screenWidth * 6) / 100,
    marginTop: (matrics.screenWidth * 15) / 100,
  },
  username: {
    color: colors.baseBlack,

    marginTop: (matrics.screenWidth * 10) / 100,
  },
  welcome_text: {
    color: colors.baseBlack,
    marginBottom: (matrics.screenWidth * 6) / 100,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
  },
  spec_text:{
    color: colors.dimBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    textAlign:'left',
    marginTop:'1%',
    marginLeft:'15%',
    alignSelf:'flex-start'
  },
  inputContainerExt: {
    backgroundColor: colors.inputBg,
    borderRadius: (matrics.screenWidth * 8) / 100,
    paddingHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },
  pickerTextExt: {
    flex: 1,
    fontSize: fontSize.font16,
    textAlignVertical: 'center',
    height: (matrics.screenWidth * 12) / 100,
    paddingTop:Platform.OS === "android"?0:'5%',
    marginVertical: 0,
  },
  dpView: {
    height: (matrics.screenWidth * 20) / 100,
    width: (matrics.screenWidth * 20) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.5) / 100,
    marginBottom: (matrics.screenWidth * 5) / 100,
  },
  userDp: {
    height: (matrics.screenWidth * 18) / 100,
    width: (matrics.screenWidth * 18) / 100,
    borderRadius: (matrics.screenWidth * 10) / 100,
  },
});
