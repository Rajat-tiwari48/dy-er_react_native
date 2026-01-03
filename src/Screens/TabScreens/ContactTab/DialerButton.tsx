import {Platform, Pressable, StyleSheet} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {Icons, matrics} from '../../../Theme';
import {CustomImage} from '../../../Component';
import {updateFilteredContacts} from '../../../Redux/Actions/DeviceDataAction';
import {useDispatch} from 'react-redux';
import { NativeModules } from 'react-native';


const DialerButton = React.memo(() => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const { DialerModule } = NativeModules;

  return (
    <Pressable
      style={styles.dialerView}
      onPress={() => {
        dispatch(updateFilteredContacts([])),
          // navigation.navigate('DialerScreen');
          DialerModule.openDialer(); // Call the native method
      }}>
      <CustomImage source={Icons.dialerIcon} style={styles.dialerIcon} />
    </Pressable>
  );
});

export default DialerButton;

const styles = StyleSheet.create({
  dialerView: {
    position: 'absolute',
    bottom: (matrics.screenWidth * 5) / 100,
    right: (matrics.screenWidth * 10) / 100,
    height: (matrics.screenWidth * 14) / 100,
    width: (matrics.screenWidth * 14) / 100,
    borderRadius: 50,
    shadowOffset: {
      width: 10,
      height: 10,
    },
    shadowOpacity: Platform.OS === 'android' ? 5 : 0,
    shadowRadius: Platform.OS === 'android' ? 5 : 0,
    shadowColor: 'black',
    elevation: 5,
    backgroundColor: 'white',
  },

  dialerIcon: {
    height: '101%',
    width: '101%',
    aspectRatio: 1 / 1,
  },
});
