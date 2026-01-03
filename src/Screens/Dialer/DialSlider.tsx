import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, Icons, matrics } from '../../Theme';
import { CustomImage } from '../../Component';
import { useSelector } from 'react-redux';

const DialSlider = ({ onValueChange, containerHeight, value }: any) => {
  const resultContacts = useSelector((state: any) => state.deviceData.filteredContacts);
  const sliderHeight = containerHeight;

  const handleButtonPress = (direction:any) => {
    let newValue;
    if (direction === 'up') {
      newValue = value > 0 ? value - 1 : resultContacts.length - 1;
    } else {
      newValue = value < resultContacts.length - 1 ? value + 1 : 0;
    }
    onValueChange(newValue);
  };

  return sliderHeight > 0 ? (
    <View style={[styles.container, { height: sliderHeight }]}>
      <TouchableOpacity
        style={[styles.button]}
        onPress={() => handleButtonPress('up')}
        // disabled={value === 0}
      >
        <CustomImage source={Icons.uparrow} style={styles.buttonStyle} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button]}
        onPress={() => handleButtonPress('down')}
        // disabled={value === resultContacts.length - 1}
      >
        <CustomImage source={Icons.downarrow} style={[styles.buttonStyle,{}]} />
      </TouchableOpacity>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  container: {
    width: 55,
    backgroundColor: colors.color8,
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 60 / 2,
  },
  buttonStyle: {
    height: matrics.screenWidth * 10 / 100,
    width: matrics.screenWidth * 10 / 100,
    alignItems: 'center',
  },
  button: {
    padding: 10,
    paddingBottom:'90%',
    paddingTop:'90%',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default DialSlider;
