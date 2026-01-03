import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {
  Alert,
  AppState,
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import {
  Camera,
  CameraProps,
  CodeScanner,
  useCameraDevice,
  useCameraDevices,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';
import {Icons, Images, colors, matrics} from '../../Theme';
import {CommonActions, useIsFocused} from '@react-navigation/native';
import {Button, CustomImage} from '../../Component';
import {useSelector} from 'react-redux';
import { _createLinks, showMessage } from '../../Utils';
import branch from 'react-native-branch';
type Props = {
  isActive: boolean;
  onScan: (codes: string) => void;
  children?: ReactNode | JSX.Element;
};

const ScanScreen = (props: any) => {
  const {navigation} = props;
  const {hasPermission, requestPermission} = useCameraPermission();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const userData = useSelector((state: any) => state.user.userData);
  const device = useCameraDevice('back');
  const isFocused = useIsFocused();
  const [isActive, setActive] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);
  const [torchStatus, setTorchStatus] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const isScanningBlocked = useRef(false);

  const cameraRef = useRef(null);
  let flag = true;

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
      setActive(false);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setActive(true);
    }, 1000);
  }, []);


  const handleCodeScanned = (codes:any) => {
    if (isScanningBlocked.current || hasScanned){} else 
    {
      if (codes?.length > 0) 
      {
        if (codes[0].value) 
        {
           onScan(codes[0].value);
        }
      }
    }
    isScanningBlocked.current = true;
    setHasScanned(true);
  };

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned:handleCodeScanned,
    regionOfInterest: {
      x: 0,
      y: 0,
      width: 50,
      height: 50,
    },
  });


  const onScan1 = (value: any) => 
  {
      console.log("value L qr code : ",value);
      Vibration.vibrate(50)
      Linking.openURL(value);
  };

  const onScan = (value: any) => 
  {
      try 
      {
          const index = value.indexOf("alphadialer.app.link");
          Vibration.vibrate(50)  
          if(index!==-1)
          branch.openURL(value)
          else Alert.alert("","Unidentified QR Code INPUT")
        
      } catch (error) 
      {
        showMessage("Something went wrong in scanning qr ! ")
      }
      navigation.pop() 
  };

  if (!hasPermission || !device)
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.baseBgColor,
          margin: 32,
          gap: 24,
        }}>
        <Text>App needs access to Camera</Text>
        <Button
          title={'Open Settings'}
          onPress={() => Linking.openSettings()}
        />
      </View>
    );
  return (
    <SafeAreaView style={styles.container}>
      <Camera
        ref={cameraRef}
        key={device.id}
        isActive={isActive && isFocused && appState === 'active'}
        device={device}
        codeScanner={codeScanner}
        style={StyleSheet.absoluteFill}
        torch={torchStatus ? 'on' : 'off'}
      />
      <Pressable
        style={{alignSelf: 'flex-start'}}
        onPress={() => navigation.goBack()}>
        <CustomImage style={styles.backArrow} source={Icons.backArrow} />
      </Pressable>
      <CustomImage style={styles.image} source={Images.scanFrame} />
      <Pressable onPress={() => setTorchStatus(prevState => !prevState)}>
        <CustomImage style={styles.torch} source={Icons.torch} />
      </Pressable>
    </SafeAreaView>
  );
};

export default ScanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    position: 'absolute',
    top: 24,
    left: 24,
  },
  image: {
    width: 240,
    height: 240,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    // width: matrics.screenAverage*5/100,
    height: (matrics.screenAverage * 6) / 100,
    aspectRatio: 1 / 1,
  },
  torch: {
    height: (matrics.screenAverage * 10) / 100,
    aspectRatio: 1 / 1,
    alignSelf: 'flex-start',
  },
});
