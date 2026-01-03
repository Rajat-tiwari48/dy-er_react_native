import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  SafeAreaView,
  Alert,
  Animated,
} from 'react-native';
import mainStyle from '../../Theme/Styles';
import {Button, CustomImage, ProfileImage} from '../../Component';
import {colors, fontSize, Icons, Images, matrics, url} from '../../Theme';
import {useSelector} from 'react-redux';
import styles from './Styles';
import Carousel from 'react-native-snap-carousel';
// import RNFetchBlob from 'rn-fetch-blob';
import {captureScreen} from 'react-native-view-shot';
import {showMessage} from '../../Utils';
import RNFS from 'react-native-fs';  // Import react-native-fs

const ShortProfile = (props: any) => {
  console.log("props",JSON.stringify(props));
  
  const {userData} = useSelector((state: any) => state.user);
  const checkProfilee = useSelector((state: any) => state.user.checkProfile);
  const {width: viewportWidth} = Dimensions.get('window');
  const [isCapt, setCap] = useState(false);
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [index,setIndex]=useState(props.route.params.index)
  const ref = useRef();

  // console.log('checkProfilee : ', JSON.stringify(userData));

  // Prepare data for the carousel
  const carouselData = [
    {
      type: 'user',
      profile: userData.profile,
      name: `${userData.firstName} ${userData.lastName}`,
      designation: `${userData.designation} in ${userData.company}`,
      phoneNumber: userData.phoneNumber,
      qrCode: userData.userQr,
    },
  ];

  // Check if businessUser exists and add to carouselData
  if (userData.isBusinessUser) {
    carouselData.push({
      type: 'businessUser',
      profile: userData.businessUser.profile,
      name: userData.businessUser.buisnessname,
      designation: userData.businessUser.category,
      phoneNumber: userData.businessUser.officeContactNumber,
      qrCode: userData.businessUser.qrCode,
    });
  }

  const downloadImage = async (imageurl: string) => {
    setCap(true);
    captureView();

    // const imageUrl = url.ImageURL + imageurl; // Replace with a valid URL
    // const {config, fs} = RNFetchBlob;
    // let PictureDir = fs.dirs.PictureDir;
    // let date = new Date();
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
    //       Math.floor(date.getTime() + date.getSeconds() / 2) +
    //       '.' +
    //       ext,
    //     description: 'Image',
    //   },
    // };

    // config(options)
    //   .fetch('GET', imageUrl)
    //   .then((res: any) => {
    //     //Showing alert after successful downloading

    //     Alert.alert('Image Downloaded Successfully.');
    //   });
  };

  const getExtention = (filename: string) => {
    // To get the file extension
    return /[.]/.exec(filename) ? /[^.]+$/.exec(filename) : undefined;
  };

  const renderItem = ({item}: any) => (
    <View style={{}}>
      <View style={[styles.slide, {}]}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: colors.white,
            paddingLeft: '14%',
            paddingRight: '14%',
            alignContent: 'center',
            alignSelf: 'center',
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
          }}>
          <ProfileImage
            source={
              item.profile ? {uri: url.ImageURL + item.profile} : Images.dummy1
            }
            profileViewExt={styles.dpView}
            profileImageExt={styles.userDp}
          />
          <Text style={[mainStyle.h2, styles.username]}>{item.name}</Text>
          {/* <Text style={styles.designation}>
        {item.designation}
      </Text> */}
          <Text style={styles.mobileNumber}>{item.phoneNumber}</Text>
          <CustomImage
            source={{
              uri: url.ImageURL + item.qrCode,
            }}
            style={mainStyle.profileQR}
          />
          <Text
            style={[
              mainStyle.h2,
              styles.username,
              {marginTop: '2%', fontWeight: '600'},
            ]}>
            {'SCAN ME'}
          </Text>
          <Text
            style={[
              styles.mobileNumber,
              {marginBottom: '5%', marginTop: '2%', fontSize: fontSize.font14},
            ]}>
            {'To Save Contact Details'}
          </Text>
        </View>

        <View style={styles.thickLine}></View>
      </View>
      {!isCapt && 
      <View style={{flex: 1, marginTop: '30%', justifyContent: 'flex-end'}}>
        <Button
          title={'Download Your QR Code'}
          buttonExtStyle={[
            styles.callHistoryBtn,
            {backgroundColor: colors.pureBlack},
          ]}
          titleExtStyle={styles.callHistoryLabel}
          onPress={() => downloadImage(item.qrCode)}
        />
      </View>
       }
    </View>
  );

  const captureView = async () => {
    captureScreen({
      format: 'jpg',
      quality: 0.8,
    }).then(
      uri => {
        console.log('Image saved to', uri),
        saveImageFromUri(uri)
          setCap(false)
         
      },
      error => {setCap(false),console.error('Oops, snapshot failed', error)},
    );
  };

  const saveImageFromUri = async (uri) => {
    try {
      const PictureDir = RNFS.PicturesDirectoryPath;  // This is where the gallery typically looks for images
  
      // Get the file extension from the URI (use your getExtention() method)
      const ext = getExtention(uri);
  
      // Create a new file path for saving the image
      const newImagePath = `${PictureDir}/image_${Math.floor(Date.now() + Math.random() * 1000)}.${ext}`;
  
      // Use RNFS to copy the image file
      await RNFS.copyFile(uri, newImagePath);
  
      // Optionally, you can trigger a media scan to make the file show up in the gallery (Android)
      RNFS.scanFile(newImagePath);  // Corrected usage

      showMessage('Image Saved Successfully');
      // Alert.alert('Image Saved Successfully');
    } catch (error) {
      console.error('Error saving image:', error);
      // Alert.alert('Error Saving Image');
    }
  };
  

  return (
    <SafeAreaView
      style={[
        mainStyle.container,
        mainStyle.screenContainer,
        {paddingTop: !isCapt?'15%':"25%", 
          backgroundColor: colors.backColor},
      ]}>
      <View ref={ref}>
        <View style={[styles.containertext, {justifyContent: 'center'}]}>
          <Text style={styles.text}>{'Powered by '}</Text>
          <Image
            source={Icons.phone} // Replace with your image URL
            style={styles.inlineImage}
          />
          <Text style={styles.text}>{' Dylr '}</Text>
        </View>

        <Carousel
          data={carouselData}
          renderItem={renderItem}
          firstItem={index}
          sliderWidth={viewportWidth}
          itemWidth={viewportWidth}
        />

        {/* <CustomImage
        source={{
          uri:
            checkProfilee === 'user'
              ? url.ImageURL + userData.userQr
              : url.ImageURL + userData.businessUser.qrCode,
        }}
        style={mainStyle.profileQR}
      /> */}
      </View>
    </SafeAreaView>
  );
};

export default ShortProfile;
