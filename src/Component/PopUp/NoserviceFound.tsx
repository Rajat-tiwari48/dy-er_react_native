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


const NoserviceFound = (props: any) => {

  const {
    visible,    
    onClosed,
  } = props;


  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={onClosed}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
        
          <Text style={styles.pickerItem}>{"We Make sure next time you find better service.  Thank you."}</Text>
        
             <TouchableOpacity
                          style={styles.nextButton}
                          onPress={() => onClosed()}>
                          <Text style={styles.buttonText}>DONE</Text>
                        </TouchableOpacity>
          
     
        </View>
      </View>
    </Modal>
  );
};

export default NoserviceFound;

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
    
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  button: {
    padding: 10,
    backgroundColor:colors.baseBlack,
    borderRadius:20,
    overflow:'hidden',
  },
  nextButton: {
    backgroundColor: 'black',
    paddingVertical: '2.5%',
    paddingHorizontal: '7%',
    borderRadius: 15,
    marginHorizontal: '30%',
    alignItems: 'center',
    marginVertical: '5%',
  },
  buttonText: {
    color: 'white',
    fontSize: fontSize.font15,
    fontFamily: fontType.NunitoRegular,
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
