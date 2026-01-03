import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  BackHandler,
  ActivityIndicator,
  Pressable,
  Platform,
  NativeModules,
  StyleSheet,
  PermissionsAndroid,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics, url} from '../Theme';
import mainStyle from '../Theme/Styles';
import styles from './Styles';
import CustomImage from './CustomImage';
import Button from './Button';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from './CustomButton';
import Clipboard from '@react-native-clipboard/clipboard';
import {bloodGroups, deleteContact, showMessage} from '../Utils';
import {useNavigation} from '@react-navigation/native';
import GooglePlaces from './GooglePlaces';
import BottomSheet from './BottomSheet';
import {deleteContactAction} from '../Redux/Actions/DeviceDataAction';
import {SET_CONTACTS} from '../Redux/Constants';
import Contacts from 'react-native-contacts';
import {removeContactFromDB} from '../LocalDB/ContactDB';
import {updateLoaderStatus} from '../Redux/Actions/UserAction';
import { BASE_URL, callApi } from '../Utils/ApiConfig';
import RNBlobUtil from 'react-native-blob-util';
// Import RNFetchBlob for the file download
// import RNFetchBlob from 'rn-fetch-blob';
import axios from 'axios';

interface city {
  cityName: string;
  longitude: string | number;
  latitude: string | number;
}

const Promote = (props: any) => {
  const {localData, editable, onSave, comingFrom} = props;
  const navigation:any = useNavigation();

  const [data,setData] = useState({"reach":0,"clicks":0,"saved":0,"calls":0})

  useEffect(()=>{
   
    callApi("getUserInsights", "GET",{})
    .then((response) => {
      
      console.log("res rreach",JSON.stringify(response));
      
      if (response.status == "success") {
        setData(response.data)
       
      } else {
      
      }

    })
    .catch((error) => {
      // showMessage("Oops, " + error)
      // dispatch(updateLoaderStatus(false))
    })
   
  }, [])


 
  const checkPermission = async (imageurl:string) => {
    
    // Function to check the platform
    // If iOS then start downloading
    // If Android then ask for permission

    if (Platform.OS === 'ios') {
      downloadImage(imageurl);
    } else {
      downloadImage(imageurl);
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission Required',
            message:
              'App needs access to your storage to download Photos',
            buttonPositive: "OK"
          }
        );
        
        
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          // Once user grant the permission start downloading
          
          downloadImage(imageurl);
        }else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
          
        } else {
          // If permission denied then show alert
          Alert.alert('Storage Permission Not Granted');
        }
      } catch (err) {
        // To handle permission related exception
        console.warn(err);
      }
    }
  };
  
  const downloadImage = async (imageurl:string) =>  {

    
    navigation.navigate('ShortProfile',{index:"1"})

    // const imageUrl = url.ImageURL+imageurl; // Replace with a valid URL
    // const { config, fs } = RNFetchBlob;
    // let PictureDir = fs.dirs.PictureDir;
    // let date =new Date()
    // let ext = getExtention(imageurl);
    // let options = {
    //   fileCache: true,
    //   addAndroidDownloads: {
    //     //Related to the Android only
    //     useDownloadManager: true,
    //     notification: true,
    //     path:
    //       PictureDir +
    //       '/image_' +
    //       Math.floor(date.getTime() +
    //       date.getSeconds() / 2) +"."+ext,
    //     description: 'Image',
    //   },
    // };
    
    
    // config(options)
    //   .fetch('GET', imageUrl)
    //   .then(res => {
    //     //Showing alert after successful downloading
        
    //     Alert.alert('Image Downloaded Successfully.');
    //   });
    // Main function to download the image
    
    // To add the time suffix in filename
    // let date = new Date();
    // // Image URL which we want to download
    // let image_URL = url.ImageURL+imageurl;    
    // // Getting the extention of the file
    // let ext = getExtention(image_URL);
    // ext = '.' + ext[0];
    // // Get config and fs from RNFetchBlob
    // // config: To pass the downloading related options
    // // fs: Directory path where we want our image to download
    // const { config, fs } = RNFetchBlob;
    // let PictureDir = fs.dirs.PictureDir;
    // let options = {
    //   fileCache: true,
    //   addAndroidDownloads: {
    //     // Related to the Android only
    //     useDownloadManager: true,
    //     notification: true,
    //     path:
    //       PictureDir +
    //       '/image_' + 
    //       Math.floor(date.getTime() + date.getSeconds() / 2) +
    //       ext,
    //     description: 'Image',
    //   },
    // };
    // config(options)
    //   .fetch('GET', image_URL)
    //   .then(res => {
    //     // Showing alert after successful downloading
    //     
    //     Alert.alert('Image Downloaded Successfully.');
    //   });
  };

  const getExtention = (filename:string) => {
    // To get the file extension
    return /[.]/.exec(filename) ?
             /[^.]+$/.exec(filename) : undefined;
  };
  
  const onSaveChanges = () => {
   
    
    downloadImage(localData.businessUser.qrCode);

  };


  return (
    <>
      <ScrollView
        style={mainStyle.screenContainer}
        showsVerticalScrollIndicator={false}>
       
         
              <View style={[styles.groupContainer, {flexDirection: 'row'}]}>
                <CustomImage
                  source={Icons.promote}
                  style={stylesS.promoteIcon}
                />
                <Text
                  style={[
                    styles.groupLabel,
                    {marginRight: '20%', fontSize: fontSize.font18},
                  ]}>
                  Promote Your Business {'\n'}for
                  <Text style={[styles.groupLabel, {color: colors.pureBlack}]}>
                    {' '}
                    Free
                  </Text>
                </Text>
               <Pressable onPress={()=> navigation.navigate('BusinessAds')}>   
                <CustomImage source={Icons.wheel} style={stylesS.promoteIcon} />
                </Pressable>
              </View>
           

            {/* Bio Details  */}
            <Text style={styles.bioLabel}>This Week</Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                marginLeft: '5%',
                marginRight: '5%',
              }}>
              <View style={[stylesS.Container1]}>
                <View style={[stylesS.Container2]}>
                  <Text style={styles.bioDetailValue}>{data.reach}</Text>
                </View>
                <CustomImage source={Icons.reach} style={stylesS.reach} />
                <Text style={[stylesS.bioDetailValue2, {textAlign: 'center'}]}>
                  {'Reach'}
                </Text>
              </View>

              <View style={[stylesS.Container1]}>
                <View style={[stylesS.Container2]}>
                  <Text style={stylesS.bioDetailValue}>{data.clicks}</Text>
                </View>
                <CustomImage source={Icons.clicks} style={stylesS.reach} />
                <Text style={[stylesS.bioDetailValue2, {textAlign: 'center'}]}>
                  {'Clicks'}
                </Text>
              </View>

              <View style={[stylesS.Container1]}>
                <View style={[stylesS.Container2]}>
                  <Text style={stylesS.bioDetailValue}>{data.saved}</Text>
                </View>
                <CustomImage source={Icons.saved} style={stylesS.reach} />
                <Text style={[stylesS.bioDetailValue2, {textAlign: 'center'}]}>
                  {'Saved'}
                </Text>
              </View>

              <View style={[stylesS.Container1]}>
                <View style={[stylesS.Container2]}>
                  <Text style={stylesS.bioDetailValue}>{data.calls}</Text>
                </View>
                <CustomImage source={Icons.call} style={stylesS.reach2} />
                <Text style={[stylesS.bioDetailValue2, {textAlign: 'center'}]}>
                  {'Calls'}
                </Text>
              </View>
            </View>

            <View style={[stylesS.doYouKnow]}>
            <CustomImage
                  source={Icons.money}
                  style={stylesS.money}
                />
              <Text style={styles.doYouKnowText}>{'Do You Know?'}</Text>

              <Text style={[stylesS.bioDetailValue3, {}]}>
                You can keep continue to reach thousands of new customers by
                leveraging free ads for next two weeks. Simply have five users
                download our app within a week by scanning the QR code below.
                Let's start.'
              </Text>
            </View>

            <View style={{flex: 1,marginTop:'5%', justifyContent: 'flex-end'}}>
              <Button
                title={"View Your QR Code"}
                buttonExtStyle={[styles.callHistoryBtn,{backgroundColor: colors.baseBlack,}]}
                titleExtStyle={styles.callHistoryLabel}
                onPress={onSaveChanges}
              />
            </View>
          {/* </> */}
        {/* ) : (
          <View
            style={[
              mainStyle.container,
              mainStyle.screenContainer,
              {height: (matrics.screenHeight * 20) / 100},
            ]}>
            {isProfileDetailLoading && (
              <ActivityIndicator size={'large'} color={colors.baseBlack} />
            )}
          </View>
        )} */}

          {/* <View style={{flex: 1, justifyContent: 'flex-end'}}>
            <Button
              title={'Save Changes'}
              buttonExtStyle={styles.callHistoryBtn}
              titleExtStyle={styles.callHistoryLabel}
              onPress={onSaveChanges}
            />
          </View>
        */}

        

      
      </ScrollView>

     
    </>
  );
};

export default Promote;

const stylesS = StyleSheet.create({
  bioDetailContainer: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 4) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
  Container1: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingBottom: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 4) / 100,
    width: (matrics.screenWidth * 18) / 100,
    justifyContent: 'center',
  },
  Container2: {
    backgroundColor: colors.color4,
    paddingVertical: (matrics.screenAverage * 1) / 100,
    borderTopLeftRadius: (matrics.screenWidth * 4) / 100,
    borderTopRightRadius: (matrics.screenWidth * 4) / 100,
    borderBottomLeftRadius: (matrics.screenWidth * 2) / 100,
    borderBottomRightRadius: (matrics.screenWidth * 2) / 100,
    alignItems: 'center',
  },
  doYouKnow: {
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 4) / 100,
    paddingBottom: (matrics.screenAverage * 2) / 100,
    borderRadius: (matrics.screenWidth * 4) / 100,
    marginTop: (matrics.screenWidth * 15) / 100,
    justifyContent: 'center',
  },
  promoteIcon: {
    height: (matrics.screenAverage * 4) / 100,
    width: (matrics.screenAverage * 4) / 100,
  },
  reach: {
    height: (matrics.screenAverage * 2) / 100,
    width: (matrics.screenAverage * 2) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    alignSelf: 'center',
    marginTop: '4%',
    marginBottom: '1%',
  },
  money:{
    height: (matrics.screenAverage * 10) / 100,
    width: (matrics.screenAverage * 10) / 100,
    position:'absolute',
    left:(matrics.screenAverage * 5) / 100,
    top:-(matrics.screenAverage * 3) / 100,
  },
  reach2: {
    height: (matrics.screenAverage * 1.5) / 100,
    width: (matrics.screenAverage * 1.5) / 100,
    padding: (matrics.screenAverage * 2) / 100,
    alignSelf: 'center',
    marginTop: '4%',
    marginBottom: '1%',
  },
  bioDetailValue: {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    padding: 0,
  },
  bioDetailValue2: {
    color: colors.baseBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    padding: 0,
  },
  bioDetailValue3: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'justify',
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
  },
});
