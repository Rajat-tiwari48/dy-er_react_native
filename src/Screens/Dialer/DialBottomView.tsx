import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import CustomImage from '../../Component/CustomImage';
import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
import CustomButton from '../../Component/CustomButton';
import DialCallButton from './DialCallButton';
import {addFavourite} from '../../Redux/Actions/UserAction';
import {useDispatch, useSelector} from 'react-redux';
import { useNavigation } from '@react-navigation/native';

const DialBottomView = React.memo((props: any) => {
  const {
    onCall,
    clearNumber,
    onChangeSim,
    callingSim,
    setitem,
    onPressSave,
    onChatPress,
    callingNumber,
    isNumberSelected,
  } = props;

  const [isDisable, setStatus] = useState(false);
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const {isFavourite} = isNumberSelected;
  const navigation: any = useNavigation();

  const dispatch = useDispatch();

  useEffect(() => {
    if (callingNumber.length > 0) {
      if (
        doesPhoneNumberExist(callingNumber) ||
        doesPhoneNumberExist(`+91${callingNumber}`)
      ) {
        setStatus(true);
      } else {
        setStatus(false);
      }
    } else {
      setStatus(false);
    }
  }, [callingNumber]);

  useEffect(() => {
    if (setitem && typeof setitem === 'object' && Object.keys(setitem).length > 0) {
      console.log("objbeee",JSON.stringify(setitem));
      
      setStatus(true);
    } else {
      setStatus(false);
    }
  }, [setitem]);

  function doesPhoneNumberExist(phoneNumber: any) {
    return contactData.some(
      (contact: any) => contact.phoneNumber === phoneNumber,
    );
  }

  const openProfile=()=>{
    if(setitem.profileType == 2){

      navigation.navigate('BusinessProfile', {
        data: setitem,
        comingFrom: 'savedContact',
        keyboard:'',
        timeline:false
      });
    } else {
      navigation.navigate('CompleteProfile', {
          data: setitem,
          comingFrom: 'savedContact',
          timeline:false
        });
}
  }

  return (
    <View style={[styles.container, {zIndex: 15,}]}>
      <DialCallButton
        onCall={onCall}
        callingSim={callingSim}
        onChangeSim={onChangeSim}
      />
      <CustomButton
        style={styles.buttonView}
        onPress={() => onChatPress('chat')}>
        <CustomImage source={Icons.chat} style={styles.buttonStyle} />
      </CustomButton>
      <CustomButton
        style={styles.buttonView}
        onPress={() => onChatPress('location')}>
        <CustomImage source={Icons.locationd} style={styles.buttonStyle} />
      </CustomButton>
    
        {isDisable ? (
           <CustomButton style={styles.buttonView} onPress={() => openProfile()}>
          <CustomImage source={Icons.profile} style={styles.buttonStyle} />
          </CustomButton>
        ) : (
          <CustomButton style={styles.buttonView} onPress={() => onPressSave()}>
          <CustomImage source={Icons.add} style={styles.buttonStyle} />
          </CustomButton>
        )}
     
    </View>
  );
});

export default DialBottomView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: '1%',
    paddingBottom: '1%',
    marginTop: '2%',
    width: (matrics.screenWidth * 84) / 100,
    justifyContent: 'center',
    marginLeft: (matrics.screenWidth * 7) / 100,
    marginRight: (matrics.screenWidth * 7) / 100,
    backgroundColor: 'white',
    borderRadius: (matrics.screenWidth * 20) / 100,
  },
  buttonView: {
    width: (matrics.screenWidth * 15) / 100,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: (matrics.screenAverage * 1) / 100,
  },
  buttonStyle: {
    height: (matrics.screenWidth * 7) / 100,
    width: (matrics.screenWidth * 7) / 100,
  },
  numButton: {
    width: (matrics.screenWidth * 22) / 100,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
    marginBottom: (matrics.containerHeight * 5) / 100,
    backgroundColor: colors.white,
    borderRadius: (matrics.screenWidth * 4) / 100,
    alignItems: 'center',
    paddingVertical: (matrics.containerHeight * 3) / 100,
  },
  num: {
    color: colors.baseBlack,
    fontSize: fontSize.font22,
    fontFamily: fontType.NunitoExtraBold,
  },
  alpha: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    letterSpacing: 2,
  },
});
