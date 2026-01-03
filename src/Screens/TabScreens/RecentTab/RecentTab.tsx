import React, {useCallback, useEffect, useRef} from 'react';
import {
  Alert,
  findNodeHandle,
  NativeEventEmitter,
  NativeModules,
  PixelRatio,
  requireNativeComponent,
  StatusBar,
  UIManager,
  View,
  Dimensions,
  DeviceEventEmitter,
} from 'react-native';
import {colors} from '../../../Theme';
import mainStyle from '../../../Theme/Styles';
import {PERMISSIONS, RESULTS, request} from 'react-native-permissions';
import {useDispatch} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');
export const MyViewManager = requireNativeComponent('MyViewManager');

const RecentTab = () => {
  const dispatch = useDispatch();
  const {CallLogModule} = NativeModules;
  const ref = useRef(null);
  const navigation:any = useNavigation();

  // useEffect(() => {
  //   const eventEmitter = new NativeEventEmitter(CallLogModule);
  //   const subscription = eventEmitter.addListener('onNewCallLog', () => {
  //     console.log('A new call log was added');
  //   });

  //   return () => subscription.remove();
  // }, []);

  const handleEvent = useCallback((event:any) => {
    try {
      const data = JSON.parse(event.message);
      console.log('Parsed Data:', data);

      if (data) {
        const routeName = data.profileType === 2 ? 'BusinessProfile' : 'CompleteProfile';
        navigation.navigate(routeName, {
          data,
          comingFrom: 'savedContact',
          timeline: false,
        });
      } else {
        console.log('Data is undefined or null');
      }
    } catch (error) {
      console.error('JSON Parse Error:', error);
    }
  }, [navigation]);

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener('MyCustomEvent', handleEvent);
    return () => subscription.remove();
  }, [handleEvent]);

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener('bottomclick', event => {
      console.log('bottomclick:', event.message);
      // navigation.navigate('MasterSearch', {tab: event.message});

      if(event.message == "master"){
        navigation.navigate('ServiceSelectionScreen');

      }else {
        navigation.navigate('MasterSearch', {tab: event.message});

      }
    });

    return () => subscription.remove();
  }, [navigation]);

  const createFragment = (viewId:any) => {
    if (UIManager.MyViewManager?.Commands?.create) {
      UIManager.dispatchViewManagerCommand(
        viewId,
        UIManager.MyViewManager.Commands.create.toString(),
        [viewId],
      );
    } else {
      console.warn('MyViewManager Commands.create is not defined');
    }
  };

  useEffect(() => {


    const viewId = findNodeHandle(ref.current);
      if (viewId) createFragment(viewId);

    const subscription = DeviceEventEmitter.addListener('MyCustomEvent', handleEvent);
    return () => subscription.remove();
  }, [handleEvent]);

  const requestCallLogPermission = async () => {
    try {
      const status = await request(PERMISSIONS.ANDROID.WRITE_CALL_LOG);
      if (status !== RESULTS.GRANTED) {
        Alert.alert('Permission Denied', 'Call log access is not granted.');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const heightWithBottomPadding = screenHeight - 70;

  return (
    <View style={mainStyle.screenContainer}>
      <StatusBar backgroundColor={colors.inputBg} barStyle="dark-content" />
      <MyViewManager
        style={{
          height: PixelRatio.getPixelSizeForLayoutSize(heightWithBottomPadding),
          width: PixelRatio.getPixelSizeForLayoutSize(screenWidth),
        }}
        ref={ref}
      />
    </View>
  );
};

export default RecentTab;