import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
} from 'react-native';
import {colors, fontSize, fontType} from '../../Theme';
import Colors from "../../Theme/Colors";


const SpamAlert = (props: any) => {
  const itemHeight = 40;

  const {
    
    visible,
    onClosed,
    onPress,
    type,
    buttonType,
  } = props;


  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={onClosed}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <Text style={[styles.buttonText, {marginVertical: '2%'}]}>
            {buttonType === 'spam' ? "Spam" : "Remove from Spam"}
          </Text>
          <Text style={styles.pickerItem}>{"Are you sure you want to "}{ buttonType === 'spam' ? "Spam" : "Remove from Spam "} {"this contact?"}</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={{ padding: 10,}}
              onPress={() => onClosed()}>
              <Text style={[styles.buttonText, {fontSize: fontSize.font16,marginRight:'10%'}]}>
                { 'Cancel'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button]} onPress={()=>onPress(type)}>
              <Text style={[styles.saveButton]}>
                {'Confirm'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SpamAlert;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
    padding: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  button: {
    padding: 10,
    backgroundColor:colors.baseBlack,
    borderRadius:20,
    overflow:'hidden',
  },
  buttonText: {
    color: colors.baseBlack,
    fontWeight: '800',
    textAlign:'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font18,
  },
  saveButton:{
    color: colors.white,
    fontWeight: '800',
    textAlign:'center',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font16,
    paddingHorizontal:'2%',
  },
  pickerItem: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'left',
    paddingVertical:'6%',
    fontWeight:'600',
    paddingHorizontal:'4%',
    color: Colors.hex_000,
    marginVertical:'5%'
  },
 
});
