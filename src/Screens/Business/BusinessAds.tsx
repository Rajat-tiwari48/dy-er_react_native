import React, {useState} from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Icons, Images, colors, fontSize, fontType, matrics, url} from '../../Theme';
import mainStyle from '../../Theme/Styles';
import {CommonActions, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Button,
  CustomImage,
  ProfileImage,
} from '../../Component';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import CustomMarker from '../../Component/CustomMarker';
import { useDispatch, useSelector } from 'react-redux';
import { callApi } from '../../Utils/ApiConfig';
import { showMessage } from '../../Utils';
import { updateRadius } from '../../Redux/Actions/UserAction';

const  BusinessAds  = (props: any) => {
  const {navigation} = props;
  const userData = useSelector((state: any) => state.user.userData);
  const dispatch = useDispatch();
  const [sliderValue, setSliderValue] = useState<any>(userData.businessUser.serviceAreaRadius);


  console.log("businessUser",JSON.stringify(userData.businessUser.qrCount));
  
 
  const sendKmValue=  () =>{
    
    let body = {
      "serviceAreaRadius": sliderValue[0],
    }
    console.log("serviceAreaRadius",sliderValue);
    
    callApi("updateBusinessUserRadius", "POST",body)
    .then((response) => {
      console.log("ress==>  ",JSON.stringify(response));
      
      if(response.status === "success"){

        const newRadius = sliderValue[0];
        dispatch(updateRadius(newRadius));
        showMessage(response.message)

         // Update Async Storage
      const updatedUserData = {
        ...userData,
        businessUser: {
          ...userData.businessUser,
          serviceAreaRadius: newRadius,
        },
      };
       AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));

      }
        
      
    })
    .catch((error) => { 
    })    
   }
  

  return (
    <View style={mainStyle.screenContainer}>
      <StatusBar backgroundColor={colors.inputBg} barStyle={'dark-content'} />

      <View style={stylesS.container}>
        <Text style={stylesS.doYouKnowText}>{'Your Ad'}</Text>

        <View style={stylesS.contactDetailView}>
          <View style={{flexDirection: 'row',width:'60%'}}>
            <ProfileImage
              source={{uri:url.ImageURL + userData?.businessUser.profile}}
              profileViewExt={stylesS.profileViewExt}
              profileImageExt={stylesS.profileImageExt}
            />
            <View>
              <Text style={stylesS.contactName}>{userData.businessUser.buisnessname}</Text>
              <Text style={[stylesS.contactCity,{width:'60%'}]}>
               {userData.businessUser.location.address}
              </Text>
              <Text
                style={[
                  stylesS.contactName,
                  {marginBottom: (matrics.screenAverage * 1) / 100},
                ]}>
                {userData.businessUser.officeContactNumber}
              </Text>
            </View>
          </View>

          <View style={stylesS.callTabView}>
            <CustomImage source={Icons.contact} style={stylesS.tabIcon} />
          </View>
        </View>
      </View>
      <View style={stylesS.valueShown}>            
      <Text
        style={[stylesS.doYouKnowText, {}]}>
        {'Service Area Radius'}
      </Text>
      <Text style={stylesS.contactName}>{sliderValue} KM</Text>
      </View>
      <View style={{marginLeft: '10%', marginRight: '10%', marginTop: '5%'}}>
        <MultiSlider
          selectedStyle={{
            backgroundColor: colors.baseBlack,
          }}
          unselectedStyle={{
            backgroundColor: colors.color4,
          }}
          containerStyle={{
            flex: 1,
            zIndex: 1,
          }}
          trackStyle={{
            height: 20,
            borderRadius: 10,
            backgroundColor: 'red',
          }}
          values={[sliderValue]}
          sliderLength={(matrics.screenAverage * 50) / 100}
          onValuesChange={(value) => setSliderValue(value)}
          min={5}
          max={100}
          step={3}
          allowOverlap={false}
          snapped
          customMarker={CustomMarker}
        />
      </View>
      <View style={stylesS.slide_textview}>
        <Text style={stylesS.contactName}>5KM</Text>
        <Text style={stylesS.contactName}>50KM</Text>
        <Text style={stylesS.contactName}>100KM</Text>
      </View>

      <Button
          title="Update Radius"
          buttonExtStyle={stylesS.button}
          titleExtStyle={{ fontSize: fontSize.font10,}}
          onPress={()=>sendKmValue()}
        />
      <Text style={[stylesS.contactName, {margin: '10%', marginTop: '10%'}]}>
        Be Smart: Select actual area of your service so that you do not get
        unneccessary calls.
      </Text>

      <View style={[stylesS.doYouKnow, {marginTop: '20%'}]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
          <Text style={stylesS.doYouKnowText2}>
            {'Your QR Used by (This Week):'}
          </Text>
          <Text style={stylesS.doYouKnowText2}>{userData.businessUser.qrCount}{' Users'}</Text>
        </View>
        <Text style={[stylesS.bioDetailValue3, {}]}>
          6 more installs using your QR Code needed for getting another 2 weeks
          of free advertisement.
        </Text>
      </View>
    </View>
  );
};

export default BusinessAds;

const stylesS = StyleSheet.create({
  container: {
    backgroundColor: colors.color2,
    height: '25%',
    padding: '10%',
  },
  container3: {
    // Ensure the container is large enough to accommodate the custom thumb
    paddingTop: 20, // Example padding to ensure the thumb is not cut off
    paddingBottom: 20, // Adjust based on your thumb size
  },
  container2: {
    backgroundColor: colors.color2,
    padding: '10%',
  },
  slider: {
    width: '100%',
    height: '1%',
  },
  doYouKnowText: {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
  },
  contactDetailView: {
    flexDirection: 'row',
    backgroundColor: colors.color2,
    borderRadius: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 1) / 100,
    justifyContent: 'space-between',
    alignItems: 'center',
    
    marginTop: '10%',
  },
  contactUserView: {},
  valueShown:{
    flexDirection:'row',
    marginLeft: '10%',
    marginTop: '10%',
    marginRight:'10%',
    justifyContent:'space-between'
  },
  contactName: {
    color: colors.pureBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoSemiBold,
    marginTop: (matrics.screenAverage * 0.8) / 100,
  },
  contactCity: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    // marginVertical: matrics.screenAverage*0.5/100
  },
  doYouKnowText2: {
    marginTop: '3%',
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    paddingTop: 10,
    textAlign: 'center',
  },
  profileViewExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
  },
  profileImageExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 12) / 100,
    height: (matrics.screenWidth * 12) / 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '5%',
  },
  tabIcon: {
    width: (matrics.screenAverage * 7) / 100,
    height: (matrics.screenAverage * 7) / 100,
  },
  sliderWidget: {
    marginVertical: 30,
  },
  customThumb: {
    position: 'absolute',
    // Adjust dimensions and positioning based on your custom thumb size
    width: 20,
    height: 20,
    bottom: 10, // Position the thumb in relation to the slider
    transform: [{translateX: -10}], // Adjust based on the size of the thumb for centering
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  slide_textview: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: '10%',
    marginLeft: '10%',
    marginRight: '10%',
  },
  doYouKnow: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 4) / 100,
    paddingBottom: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 4) / 100,
    marginTop: (matrics.screenWidth * 15) / 100,
    justifyContent: 'center',
  },
  bioDetailValue3: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'justify',
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
  },
  button:{
    width: (matrics.screenWidth * 25) / 100,
    alignSelf: 'flex-end',
    marginRight: (matrics.screenWidth * 5) / 100,
    minHeight:(matrics.screenWidth * 7) / 100,
  }
});
