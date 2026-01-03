import {
  StyleSheet,
  Text,
  View,
  TextInput,
  AppState,
  Keyboard,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import mainStyle from '../../Theme/Styles';
import { dialerButtonPress } from '../../Redux/Actions/DialerActions';
import { colors, fontSize, fontType, Icons, matrics } from '../../Theme';
import { CustomButton, CustomImage } from '../../Component';

const DialerInput = React.forwardRef((props: any, ref: any) => {
  const { callingNumber, handleTextChange,item, onBackPress,clearDialog, clearNumber } = props;
  const [selection, setSelection] = useState({ start: 0, end: 0 });

  useEffect(() => {
    const subscribe = AppState.addEventListener('change', handleChange);
    return () => {
      subscribe.remove();
    };
  }, []);

  const handleChange = (newState: string) => {
    Keyboard.dismiss();
  };

  const handleSelectionChange = ({ nativeEvent: { selection } }) => {
    setSelection(selection);
  };

  return (
    <View style={styles.container}>
      <TextInput
        ref={ref}
        style={[styles.dialedNumber,
          {color:(item && typeof item === 'object' && Object.keys(item).length > 0)?colors.color2:colors.darkgreen}]}
        value={callingNumber}
        onTouchStart={() => {
          console.log('TextInput touched');
          clearDialog()
          // Add your logic here
        }}
        onBlur={() => {
          console.log('TextInput lost focus');
        
          // Add your logic here
        }}
        onFocus={() => {
          console.log('TextInput focused');
          // Add your logic here
        }}
        editable={true}
        onChangeText={(text) => {
          handleTextChange(text);
          setSelection((prev) => ({
            start: prev.start + (text.length - callingNumber.length),
            end: prev.end + (text.length - callingNumber.length),
          }));
        }}
        onSelectionChange={handleSelectionChange}
        selection={selection}
        showSoftInputOnFocus={false}
        numberOfLines={1}
      />

      <CustomButton
        style={styles.buttonView}
        onPress={onBackPress}
        onLongPress={clearNumber}>
        <CustomImage source={Icons.cross} style={styles.buttonStyle} />
      </CustomButton>
    </View>
  );
});

export default DialerInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: '2%',
  },
  dialedNumber: {
    color: colors.darkgreen,
    fontSize: fontSize.font30,
    fontFamily: fontType.NunitoExtraBold,
    textAlign: 'center',
    margin: (matrics.screenAverage * 1) / 100,
    letterSpacing: 2,
    width: '65%',
    marginLeft: '5%',
    padding: '2%',
  },
  buttonView: {
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: (matrics.screenAverage * 4) / 100,
  },
  buttonStyle: {
    height: (matrics.screenWidth * 7) / 100,
    width: (matrics.screenWidth * 7) / 100,
  },
});
