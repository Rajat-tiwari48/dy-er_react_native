import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import { colors, fontSize, fontType, matrics} from '../../Theme';
import Image from '../../Component/Image';
import FastImage from 'react-native-fast-image';

const Settingbutton = (props) => {
  return (
    // <TouchableOpacity style={styles.btn}>
    <TouchableOpacity onPress={props.onPress} style={
                      props.style ? props.style : styles.btn
                    }>
      <View style={styles.box1}>
        {props.source &&
        <FastImage
          source={props.source}
          style={styles.sharebtn}
          tintColor={colors.white}
          resizeMode="contain"
        />
        }
        <Text style={styles.btntext}>{props.title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    width: (matrics.screenWidth * 70) / 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 55,
    alignSelf: 'center',
    marginBottom:(matrics.screenWidth * 5) / 100,
    marginTop:(matrics.screenWidth * 5) / 100,
  },
  btntext: {
    fontSize: fontSize.font14,
    fontWeight: 'bold',
    fontFamily:fontType.NunitoRegular,
    color:'white',
    textAlign:'center'
  },
  sharebtn: {
    height: 20,
    width: 20,
   
  },
  box1: {
    flexDirection: 'row',
    gap: 10,
  },
});
export default Settingbutton;
