import React, { forwardRef } from 'react';
import {
  // Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Image from './Image';
import {Icons, colors, fontSize, fontType, matrics} from '../Theme';

import DownIcon from '../Assets/icn/DownIcon.svg';
import Colors from "../Theme/Colors";

const InputField = React.forwardRef((props: any, ref) => {
  const {
    label,
    placeholder,
    inputExtStyle,
    prefixText,
    editable,
    type = 'input', //input | picker
    openPicker,
    mainExtStyle = styles.inputMainView,
    inputContainerExt,
    prefixTextExt,
    pickerTextExt,
    keyboardType,
    multiline,
    maxLength,
    onChangeText,
    onSubmitEditing,
    returnKeyType="default",
    placeholderTextColor = colors.gray,
    value
  } = props;

  return (
    <View style={mainExtStyle}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Pressable style={[styles.inputContainer, inputContainerExt]} onPress={openPicker}>
        {prefixText && <Text style={[styles.prefix, prefixTextExt]}>{prefixText}</Text>}
        {type == 'input' ? (
          <TextInput
            style={[
              label || label==="" ? styles.textInputLeft : styles.textInputCenter,
              inputExtStyle,
            ]}
            ref={ref}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            editable={editable}
            keyboardType={keyboardType}
            multiline={multiline}
            maxLength={maxLength}
            autoComplete="off"
            onChangeText={onChangeText}
            onSubmitEditing={onSubmitEditing}
            returnKeyType={returnKeyType}
            value={value}
          />
        ) : (
          type!=="locationPicker" ?
            <>      
              <View style={styles.pickerView}>
            <Text style={[styles.pickerText, pickerTextExt]}>
  {value ? value : placeholder}
</Text>

            <DownIcon style={styles.dropDownIcon} />
          </View>
          </>
          :
          <>
           {/* <View style={styles.pickerView}> */}
            <Text style={[styles.locationPicker, pickerTextExt]}>{value}</Text>
            {/* <Image source={Icons.dropDown} style={styles.dropDownIcon} />
          </View> */}
          </>
        )}
      </Pressable>
    </View>
  );
});

export default InputField;

const styles = StyleSheet.create({
  inputMainView: {
    width: (matrics.screenWidth * 70) / 100,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingHorizontal: 10,
    marginVertical: (matrics.screenWidth * 2) / 100,
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
  },
  textInputCenter: {
    flex: 1,
    fontSize: fontSize.font14,
    color: Colors.white,
    fontFamily: fontType.manrope,
    // textAlign: 'center',
  },
  locationPicker: {
    flex: 1,
    fontSize: fontSize.font14,
    color: Colors.hex_666666,
    fontFamily: fontType.manrope,
    fontWeight: '400',
    paddingVertical: matrics.screenAverage*1.8/100
    // textAlign: 'center',
  },
  textInputLeft: {
    flex: 1,
    fontSize: fontSize.font16,
    color: Colors.hex_666666,
    fontFamily: fontType.manrope,
    fontWeight: '400',
    textAlign: 'left',
    height: matrics.screenWidth*11/100
  },
  prefix: {
    fontSize: fontSize.font14,
    color: Colors.f5,
    fontFamily: fontType.manrope,
    marginRight: 5
    
  },
  label: {
    color: Colors.hex_666666,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope,
    fontWeight: '400',
    marginTop: (matrics.screenWidth * 2) / 100,
    marginBottom: -(matrics.screenWidth * 0.5) / 100,
    // marginLeft: (matrics.screenWidth * 6) / 100,
  },
  pickerText: {
    flex: 1,
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope,
    color: colors.gray,
    paddingTop:Platform.OS==="ios"?'5%':0,
    // textAlignVertical:'center',   
    // textAlign: 'center',
    marginVertical: (matrics.screenWidth * 3) / 100,
  },
  pickerView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white
  },
  dropDownIcon: {
    width: (matrics.screenWidth * 5) / 100,
    aspectRatio: 1 / 1,
  },
});
