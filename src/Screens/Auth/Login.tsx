import React, { useRef, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { BottomSheet, Container, InputField } from '../../Component';
import { Icons, colors, fontSize, fontType, matrics, } from '../../Theme';
import { Ripple } from '../../MiniLibs';
import { countryCodes, showMessage, validateMobile } from '../../Utils';
import { callApi } from '../../Utils/ApiConfig';
import { useDispatch } from 'react-redux';
import { updateLoaderStatus, updateUserData } from '../../Redux/Actions/UserAction';
import mainStyle from '../../Theme/Styles';
import Image from '../../Component/Image';
import { GET_CONTACTS } from '../../Redux/Constants';

interface country {
  "name": string,
  "dial_code": string,
  "code": string,
}

const Login = (props: any) => {
  const { navigation } = props;
  const dispatch = useDispatch()
  const [isOpen, setOpen] = useState<boolean>(false);
  const [country, setCountry] = useState<country>({ "name": "India", "dial_code": "+91", "code": "IN" })
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [mobile, setMobile] = useState("")

  const firstNameRef = useRef(null)
  const lastNameRef = useRef(null)
  const mobileRef = useRef(null)


  const validateInput = () => {
    if (firstName.length == 0) {
      showMessage("Please Enter First Name")
      return false
    }

    if (lastName.length == 0) {
      showMessage("Please Enter Last Name")
      return false
    }

    if (mobile.length == 0) {
      showMessage("Please Enter Mobile Number")
      return false
    }

    if (!validateMobile(mobile)) {
      showMessage("Please Enter Valid Mobile Number")
      return false
    }

    return true
  }

  const onNext = () => {
    // navigation.navigate('Welcome');
    if (validateInput()) {
      dispatch(updateLoaderStatus(true))
      let body = {
        "firstName": firstName.trim(),
        "lastName": lastName.trim(),
        "country": country.name,
        "dial_code": country.dial_code,
        "phoneNumber": country.dial_code + mobile,
      }

      callApi("sendSms", "POST", body)
        .then((response) => {
          // console.log("response", JSON.stringify(response))
          dispatch(updateLoaderStatus(false))
          
          if (response.status == "success") {
            dispatch(updateUserData(body))
            navigation.navigate('Verify');
          } else {
            showMessage("Oops, " + response.message)
          }

        })
        .catch((error) => {
          showMessage("Oops, " + error)
          dispatch(updateLoaderStatus(false))
        })
    }
  };

  const openPicker = () => {
    setOpen(true);
  };

  const onSelect = (item: country) => {
    setOpen(false)
    setCountry(item)
  }

  return (

    <Container>
      <Text style={[mainStyle.h1, styles.getStarted]}>Get Started!</Text>
      <InputField
        ref={firstNameRef}
        placeholder="Enter First Name"
        placeholderTextColor={colors.placeholder}
        mainExtStyle={{ width: matrics.screenWidth * 55 / 100 }}
        inputExtStyle={styles.inputExt}
        inputContainerExt={styles.inputContainerExt}
        onChangeText={(text: string) => setFirstName(text)}
        onSubmitEditing={() => lastNameRef.current.focus()}
        returnKeyType="next" />
      <InputField
        ref={lastNameRef}
        placeholder="Enter Last Name"
        placeholderTextColor={colors.placeholder}
        mainExtStyle={{ width: matrics.screenWidth * 55 / 100 }}
        inputExtStyle={styles.inputExt}
        inputContainerExt={styles.inputContainerExt}
        onChangeText={(text: string) => setLastName(text)}
        onSubmitEditing={() => mobileRef.current.focus()}
        returnKeyType="next" />

      <Text style={[mainStyle.h2, styles.enterMobile]}>
        Enter Your Mobile Number
      </Text>
      <Text style={styles.verifyText}>
        We will send an SMS to verify your Mobile Number
      </Text>
      <InputField
        placeholder={country.name}
        type="picker"
        openPicker={openPicker}
        mainExtStyle={{ width: matrics.screenWidth * 55 / 100 }}
        inputContainerExt={styles.inputContainerExt}
        pickerTextExt={styles.pickerTextExt}  />
      <InputField
        ref={mobileRef}
        label=""
        placeholder="Mobile Number"
        placeholderTextColor={colors.placeholder}
        mainExtStyle={{ width: matrics.screenWidth * 55 / 100 }}
        inputExtStyle={styles.inputExt}
        inputContainerExt={styles.inputContainerExt}
        prefixText={country.dial_code}
        prefixTextExt={{ fontSize: fontSize.font18,colors:colors.pureBlack }}
        keyboardType="numeric"
        returnKeyType="done"
        maxLength={10}
        onChangeText={(text: string) => setMobile(text)} />
      <Text style={styles.verifyText}>
        SMS charges may apply
      </Text>

      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Ripple style={mainStyle.ripple} onPress={onNext}>
          <Image source={Icons.rightArrow} style={mainStyle.nextBtnImage} type="1" />
        </Ripple>
      </View>
      <Text style={styles.verifyText}>
            By Signing In, I agree to{' '}
            <Text
              style={styles.linkText}
              onPress={() => Linking.openURL('https://telephoneapi.testenvapp.com/term-conditions')}
            >
              Terms & Condition
            </Text>{' '}
            and{' '}
            <Text
              style={styles.linkText}
              onPress={() => Linking.openURL('https://telephoneapi.testenvapp.com/privacy-policy')}
            >
              Privacy Policy{"\n"}
            </Text>
          </Text>
         
      <BottomSheet
        isOpen={isOpen}
        data={countryCodes}
        onSelect={onSelect}
        onClosed={() => setOpen(false)} />
    </Container>

  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    minHeight: matrics.screenHeight - matrics.screenWidth * 10 / 100,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    margin: matrics.screenWidth * 5 / 100,
    borderRadius: matrics.screenWidth * 5 / 100,
  },
  getStarted: {
    fontSize: fontSize.font24,
    marginBottom: (matrics.screenHeight * 3) / 100,
    marginTop: (matrics.screenHeight * 15) / 100,
  },
  inputExt: {
    fontSize: fontSize.font18,
    height: matrics.screenWidth * 11 / 100,
    fontFamily:fontType.NunitoSemiBold,
    paddingTop: 0,
    paddingBottom: 0,
    // backgroundColor: "red"
  },
  inputContainerExt: {
    backgroundColor: colors.inputBgOpacity,

    borderRadius: (matrics.screenWidth * 8) / 100,
    paddingHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },
  pickerTextExt: {
    flex: 1,
    fontSize: fontSize.font18,
    color:colors.baseBlack,
    textAlignVertical: "center",
    height: matrics.screenWidth * 11 / 100,
    marginVertical: 0
  },
  enterMobile: {
    fontSize: fontSize.font20,
    marginBottom: (matrics.screenHeight * 2) / 100,
    marginTop: (matrics.screenHeight * 7) / 100,
  },
  verifyText: {
    fontSize: fontSize.font12,
    color: colors.gray,
    fontFamily: fontType.NunitoRegular,
    marginBottom: (matrics.screenWidth * 3) / 100,
    marginHorizontal: (matrics.screenWidth * 15) / 100,
    textAlign: 'center',
  },
  linkText: {
    color: 'blue',
    textDecorationLine: 'underline', // optional, for clearer links
  },
});
