import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Icons} from '../../../../../Theme';
import {CustomButton, CustomImage} from '../../../../../Component';
import {useDispatch} from 'react-redux';
import {CROP_STATUS_IMAGE} from '../../StatusRedux/StatusContants';
import {useNavigation} from '@react-navigation/native';
import Colors from "../../../../../Theme/Colors";

const StatusTextHeader = ({onPressBackground,onPressFont}: any) => {
  const navigation = useNavigation();

  const onBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.header}>
       <View style={{flex:1}}>
       <CustomButton style={styles.closeButton} onPress={onBack}>
        <CustomImage
          source={Icons.crossIcon}
          style={styles.closeButtonStyle}
          tintColor="white"
        />
      </CustomButton>
       </View>
      <CustomButton style={styles.closeButton} onPress={onPressFont}>
        <CustomImage
          source={Icons.tIcon}
          style={styles.fontButtonStyle}
          tintColor="white"
        />
      </CustomButton>
      <CustomButton style={[styles.closeButton,{marginLeft:"5%"}]} onPress={onPressBackground}>
        <CustomImage
          source={Icons.art}
          style={styles.fontButtonStyle}
          tintColor="white"
        />
      </CustomButton>
    </View>
  );
};

export default StatusTextHeader;

const styles = StyleSheet.create({
  header: {
    height: 65,
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 999,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: '5%',
  },

  closeButton: {
    height: 45,
    width: 45,
    borderRadius: 45 / 2,
    // backgroundColor: Colors.hex_00000090,
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeButtonStyle: {
    height: '30%',
    width: '30%',
  },
  fontButtonStyle: {
    height: '60%',
    width: '60%',
  },
});
