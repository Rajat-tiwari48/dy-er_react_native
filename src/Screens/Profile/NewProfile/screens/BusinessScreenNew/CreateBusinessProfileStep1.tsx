import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import FocusAwareStatusBar from '../../../../../Component/FocusAwareStatusBar';
import {
  BottomSheet,
  Container,
  GooglePlaces,
  InputField,
} from '../../../../../Component';
import {Icons, Images, } from '../../../../../Theme';

import {Ripple} from '../../../../../MiniLibs';
import mainStyle from '../../../../../Theme/Styles';
import {useDispatch, useSelector} from 'react-redux';
import {updateUserData} from '../../../../../Redux/Actions/UserAction';
import ImageCropPicker from 'react-native-image-crop-picker';
import {ServicesData,showMessage} from '../../../../../Utils';
import Image from '../../../../../Component/Image';
import { TextInput } from 'react-native-gesture-handler';
import Colors from "../../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../../Theme/Fonts";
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
  <View style={styles.screen}>
    <FocusAwareStatusBar backgroundColor={Colors.hex_0000007A} barStyle="light-content" />
    <View style={styles.card}>
      
      {/* Header */}
      <Text style={styles.title}>Hi! {userData.firstName} {userData.lastName}</Text>
      <Text style={styles.subtitle}>Welcome to <Text style={{fontWeight:"600"}}>DylerApp Business</Text></Text>

      {/* Profile Image */}
      <Pressable 
        style={[styles.dpBox,{borderColor:checkpro?'red':Colors.hex_ccc}]} 
        onPress={openGallery}
      >
        <Image
          source={profile.mime === '' ? Images.dummy1 : {uri: profile.path}}
          style={styles.dpImg}
        />
      </Pressable>

      {/* Input Fields */}
      <InputField
        label="Business Name*"
        placeholder="Enter your business name"
        onChangeText={(t)=>setBusinessName(t)}
      />

      <InputField
        type='picker'
        label="Category"
        placeholder="Select business category"
        openPicker={openPicker}
        inputContainerExt={styles.input}
        pickerTextExt={styles.pickerText}
        value={Business.name}   
      />

      <InputField
        label="About Business"
        placeholder="About Business"
        multiline
        inputExtStyle={styles.multiInput}
        value={aboutbus}
        onChangeText={setAboutBus}
      />

      <InputField
        label="Speciality"
        placeholder="Write your business speciality here"
        value={speciality}
        onChangeText={setSpeciality}
      />

      <Text style={styles.note}>
        Your business speciality will be highlighted to your profile
      </Text>

      {/* Bottom Buttons */}
      <View style={styles.btnRow}>
        <Pressable style={styles.cancelBtn} onPress={()=>navigation.goBack()}>
          <Text style={styles.cancelTxt}>Cancel</Text>
        </Pressable>

        <Pressable style={styles.nextBtn} onPress={onNext}>
          <Text style={styles.nextTxt}>Next →</Text>
        </Pressable>
      </View>
    </View>

    {/* Bottom Sheet */}
    <BottomSheet
      isOpen={isOpen}
      data={ServicesData}
      onSelect={onSelect}
      onClosed={()=>setOpen(false)}
    />
  </View>
)

};

export default Welcome;

const styles = StyleSheet.create({
  screen:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:Colors.hex_0000007A
  },
  card:{
    width:"85%",
    backgroundColor:Colors.hex_fff,
    borderRadius:20,
    padding:20
  },
  title:{
    fontSize: fontSize.font20,
    fontWeight:"700",
    marginBottom:4,
    color:Colors.hex_3D3D3D

  },
  subtitle:{
    fontSize: fontSize.font14,
    marginBottom:18,
    color:Colors.hex_3D3D3D


  },
  dpBox:{
    width:72,height:72,
    borderRadius:16,
    borderWidth:1,
    alignSelf:"flex-start",
    justifyContent:"flex-end",
    alignItems:"center",
    marginBottom:5
  },
  dpImg:{
    width:70,height:70,
    borderRadius:16
  },
  input:{
    borderRadius:16,
    backgroundColor:Colors.white,
    borderWidth:1,
    borderColor:Colors.hex_e0e0e0,
    color:Colors.hex_666666
  },
  pickerText:{
    fontSize: fontSize.font14,
    paddingVertical:5,
    paddingHorizontal:5,
    color:Colors.hex_666666,
    fontFamily: fontType.manrope
  },
  multiInput:{
    height:48,
    textAlignVertical:"top",
    paddingTop:10,
    borderRadius:16
  },
  note:{
    fontSize: fontSize.font10,
    color:Colors.hex_666666,
    // marginTop:1,
    marginBottom:10,
    fontFamily: fontType.manrope,
    fontWeight:"400"

  },
  btnRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:15
  },
  cancelBtn:{
    width:"48%",padding:12,
    borderWidth:1,borderRadius:10,
    alignItems:"center"
  },
  nextBtn:{
    width:"48%",padding:12,
    backgroundColor:Colors.hex_2E2D2B,
    borderRadius:10,
    alignItems:"center"
  },
  cancelTxt:{color:Colors.hex_2E2D2B,fontSize: fontSize.font16},
  nextTxt:{color:Colors.hex_fff,fontSize: fontSize.font16,fontWeight:"500"},
})

