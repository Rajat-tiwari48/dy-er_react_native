import React, {useEffect, useRef, useState} from 'react';
import {View, Text, Modal} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../Theme';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import styles from './Styles';
import PopupContainer from './PopupContainer';
import mainStyle from '../Theme/Styles';
import InputField from './InputField';
import Button from './Button';
import { callApi } from '../Utils/ApiConfig';
import { showMessage } from '../Utils';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserData } from '../Redux/Actions/UserAction';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface country {
  name: string;
  dial_code: string;
  code: string;
}



const OldPhoneNumber = (props: any) => {
  const {isOpen, onClosed, onPress} = props;
  const searchRef = useRef(null);
  const [mobile1, setMobile1] = useState('');
  const [mobile2, setMobile2] = useState('');
  const [mobile3, setMobile3] = useState('');
  const [mobile4, setMobile4] = useState('');
  const userData = useSelector((state: any) => state.user.userData);

  const [country, setCountry] = useState<country>({
    name: 'India',
    dial_code: '+91',
    code: 'IN',
  });
  const [mobileNum, setMobileNum] = useState<string[]>([]);
  const dispatch = useDispatch()


  useEffect(()=>
  {
      
     
      if(userData.oldNumbers){
        // setMobileNum(userData.oldNumbers)
        if(userData.oldNumbers[0]){
          setMobile1(userData.oldNumbers[0])
        } 
        if(userData.oldNumbers[1]){
          setMobile2(userData.oldNumbers[1])
        }
        if(userData.oldNumbers[2]){
          setMobile3(userData.oldNumbers[2])
        } 
        if(userData.oldNumbers[3]){
          setMobile4(userData.oldNumbers[3])
        }
      }
     
  },[])
  const submit=()=>{

    setMobileNum([])
    if(mobile1.length>0)
    mobileNum.push(mobile1)
    if (mobile2.length>0)
    mobileNum.push(mobile2)
    if (mobile3.length>0)
    mobileNum.push(mobile3)
    if (mobile4.length>0)
    mobileNum.push(mobile4)

    


    if(mobileNum.length>0){
      
      // const newarray=mobileNum.map

    let body = {
      "oldNumbers": mobileNum,
     
    }
    callApi("updateOldPhoneNumbers", "POST",body)
    .then((response) => {
     
      let obj = userData
        obj.oldNumbers=response.data.oldNumbers
        
        dispatch(updateUserData(obj))
        AsyncStorage.setItem("userData", JSON.stringify(obj))
        onPress()
    })
    .catch((error) => { 
    })    

  }else {
    showMessage("Please enter number")
  }
  }


  return (
    <PopupContainer isOpen={isOpen} onClosed={onClosed}>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          onPress={() => onPress}
          style={[
            mainStyle.contactName,
            {alignSelf: 'center', padding: '10%'},
          ]}>
          {'Enter Your Old Phone Numbers'}
        </Text>

        <InputField
          label=""
          placeholder="Mobile Number"
          placeholderTextColor={colors.placeholder}
          mainExtStyle={{width: (matrics.screenWidth * 60) / 100}}
          inputExtStyle={styles.inputExt}
          inputContainerExt={styles.inputContainerExt}
          prefixText={country.dial_code}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="numeric"
          returnKeyType="next"
          maxLength={10}
          value={mobile1}
          onChangeText={(text: string) => setMobile1(text)}
        />
        <InputField
          label=""
          placeholder="Mobile Number"
          placeholderTextColor={colors.placeholder}
          mainExtStyle={{width: (matrics.screenWidth * 60) / 100}}
          inputExtStyle={styles.inputExt}
          inputContainerExt={styles.inputContainerExt}
          prefixText={country.dial_code}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="numeric"
          returnKeyType="next"
          maxLength={10}
          value={mobile2}
          onChangeText={(text: string) => setMobile2(text)}
        />
        <InputField
          label=""
          placeholder="Mobile Number"
          placeholderTextColor={colors.placeholder}
          mainExtStyle={{width: (matrics.screenWidth * 60) / 100}}
          inputExtStyle={styles.inputExt}
          inputContainerExt={styles.inputContainerExt}
          prefixText={country.dial_code}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="numeric"
          returnKeyType="next"
          maxLength={10}
          value={mobile3}
          onChangeText={(text: string) =>setMobile3(text)}
        />
        <InputField
          label=""
          placeholder="Mobile Number"
          placeholderTextColor={colors.placeholder}
          mainExtStyle={{width: (matrics.screenWidth * 60) / 100}}
          inputExtStyle={styles.inputExt}
          inputContainerExt={styles.inputContainerExt}
          prefixText={country.dial_code}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="numeric"
          returnKeyType="done"
          maxLength={10}
          value={mobile4}
          onChangeText={(text: string) => setMobile4(text)}
        />

        <Button
          title="Submit"
          buttonExtStyle={{
            width: (matrics.screenWidth * 30) / 100,
            backgroundColor: colors.baseBlack,
          }}
             onPress={()=> submit()}
        />
      </View>
    </PopupContainer>
  );
};

export default OldPhoneNumber;
