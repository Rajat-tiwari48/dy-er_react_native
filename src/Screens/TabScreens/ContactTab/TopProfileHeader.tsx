import {Alert, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  Icons,
  Images,
  colors,
  fontSize,
  fontType,
  matrics,
  url,
} from '../../../Theme';
import {ProfileImage} from '../../../Component';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Image from '../../../Component/Image';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isEmpty } from '../../../Utils';
import moment from 'moment';
const TopProfileHeader = React.memo(({onPressOpen}: any) => {
  console.log("========== TopProfileHeader =======");

  const userData = useSelector((state: any) => state.user.userData);
  const checkProfilee = useSelector((state: any) => state.user.checkProfile);
  const [isBusinessUser, setBusiness] = useState('user');
  const navigation: any = useNavigation();
  const [uri,SetUri] = useState('')

  const [profile, setProfile] = useState('');

  useEffect(() => {
    // console.log("checkProfilee",checkProfilee);
    // console.log("userData",JSON.stringify(userData));
      SetUri(userData.profile ? url.ImageURL + userData.profile : '');

    setBusiness(checkProfilee);
  }, []);

  useEffect(() => {

    // console.log("checkProfilee",checkProfilee);

    const focusSubscription = navigation.addListener('focus', () => {
      AsyncStorage.getItem('profile', (err, value) => {

        if (err) {
            console.log(err)
        } else {
          //  console.log("topprofle profile==>",value);
           if(value!=null)
            setBusiness(value)
        }
    })
    // console.log("userData",userData);

    });

    const blurSubscription = navigation.addListener('blur', () => {
    });

    return () => {
      if(focusSubscription.remove){
      focusSubscription.remove();
      blurSubscription.remove();

    }

    };
  }, [navigation]);

  const checkProfile = () => {
    AsyncStorage.getItem('profile', (err, value) => {
      if (err) {
        console.log(err);
      } else {
        //  console.log("profile==>",value);
        if (value != null) {
          if (value === 'user') {
            navigation.navigate('CompleteProfile', {
              data: {...userData, userId: userData.id},
              comingFrom: 'myContact',
              timeline:false
            });
          } else {
            navigation.navigate('MyBusinessProfile', {
              data: {...userData, userId: userData.id},
              comingFrom: 'profile',
            });
          }
        } else {
          navigation.navigate('CompleteProfile', {
            data: {...userData, userId: userData.id},
            comingFrom: 'myContact',
            timeline:false
          });
        }
      }
    });
  };

  const getStatus = (item: any) => {
    // console.log("item",JSON.stringify(item));
    
    if (isBusinessUser === 'user') {
      if (!isEmpty(item.availabilityStatus)) {
        let date = item.availabilityStatus.time;
       
        const currentDateTime = moment.tz('Asia/Kolkata');
        const inputDateTime = moment.tz(date, 'YYYY-MM-DD HH:mm:ss', 'Asia/Kolkata');
        // Calculate if it's today or tomorrow
        const localTime = inputDateTime.format('hh:mm A');
        const daysDiff = inputDateTime.diff(currentDateTime, 'days');
  
        let dayIndicator = '';
        if (daysDiff === 0) {
          dayIndicator = 'today';
        } else if (daysDiff === 1) {
          dayIndicator = 'tomorrow';
        }
        // console.log("inputDateTime",inputDateTime);
        // console.log("currentDateTime",currentDateTime);
        
        
        if (inputDateTime.isAfter(currentDateTime)) {
          // If time is in the future
          return `${item.availabilityStatus.reason.trim()} till ${dayIndicator} ${localTime} `;
        } else {
          // If time is in the past or equal to the current time
          return item.userStatus;
        }
      } else {
        return item.userStatus;
      }
    } else {
      return userData.businessUser.speciality;
    }
  };
  
  
  const profileSource = isBusinessUser === 'user' 
  ? userData?.profile 
    ? { uri: url.ImageURL + userData.profile } 
    : Images.dummy1 
  : userData?.businessUser?.profile 
    ? { uri: url.ImageURL + userData.businessUser.profile } 
    : Images.dummy1;
  return (
    <View style={styles.contactCard}>
      <Pressable
        onPress={() =>
          isBusinessUser === 'user'
            ? userData?.profile
              ? navigation.navigate('ImageViewer', {data: uri})
              : ''
            : navigation.navigate('ImageViewer', {
                data: url.ImageURL + userData.businessUser.profile,
              })
        }>
       <ProfileImage source={profileSource} 
        profileImageExt={styles.dialerProfileViewExt}
        profileViewExt={styles.dialerProfileViewExt}
                   />

      </Pressable>
      <Pressable
        style={styles.centerView}
        onPress={() => {
          checkProfile();
        }}>
        <Text style={[styles.myNameText,{fontFamily:fontType.NunitoSemiBold}]}>
        <Text style={[styles.myNameText,]}>{"Hi, "}</Text>
          {isBusinessUser === 'user'
            ? userData.firstName + ' ' + userData.lastName
            : userData.businessUser.buisnessname}
        </Text>
        <Text style={styles.myStatusText}>{getStatus(userData)}</Text>
      </Pressable>
      <Pressable
        onPress={() => navigation.navigate('SettingScreen')}
        style={styles.qrCodeView}>
        <Image source={Icons.settings_home} style={styles.qrCode} type="1"  />
      </Pressable>
    </View>
  );
});


export default TopProfileHeader;

const styles = StyleSheet.create({
  contactCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderBottomWidth:0.5,
    borderColor:colors.lightGray,
    alignItems: 'center',
    paddingBottom:'1%',
    paddingTop:'3%',
  
  },
  
  dialerProfileViewExt: {
    height: (matrics.screenAverage * 7) / 100,
    width: (matrics.screenAverage * 7) / 100,
  },
  profileImageView: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    marginVertical: (matrics.screenWidth * 2.5) / 100,
    marginHorizontal: (matrics.screenWidth * 4) / 100,
  },
  profileImage: {
    height: (matrics.screenWidth * 12) / 100,
    width: (matrics.screenWidth * 12) / 100,
    borderRadius: (matrics.screenWidth * 6) / 100,
  },

  centerView: {
    flex: 1,
    // marginHorizontal: matrics.screenWidth * 1 / 100,
  },

  myNameText: {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    marginBottom: (matrics.screenWidth * 0.8) / 100,
  },

  myStatusText: {
    color: "#3ea884",
    fontSize: fontSize.font13,
    fontFamily: fontType.NunitoBold,
  },

  qrCodeView: {
    padding: '2%',
    backgroundColor:colors.backColor,
    borderRadius:15,
    marginRight:'5%',
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    alignItems:'center',
    justifyContent:'center'
  },

  qrCode: {
    height: (matrics.screenWidth *4) / 100,
    width: (matrics.screenWidth * 4) / 100,
    // marginHorizontal: matrics.screenWidth * 4 / 100,
  },
});
