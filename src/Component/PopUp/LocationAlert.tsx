import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
 
} from 'react-native';
import {colors, fontSize, fontType} from '../../Theme';


const LocationAlert = (props: any) => {
  const itemHeight = 40;

  const {
    loading = false,
    visible,
    onClosed,
    onPress,
   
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
            {'Share Location'}
          </Text>
          <Text style={styles.pickerItem}>{'It will share your current Location. Please confirm below'}</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={{ padding: 10,}}
              onPress={() => onClosed()}>
              <Text style={[styles.buttonText, {fontSize: fontSize.font16,marginRight:'10%'}]}>
                { 'Cancel'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
            onPress={()=>{loading ? null: onPress()}}>
            {loading ?
          <View style={[styles.button,{paddingHorizontal:'9%',}]}>
             <ActivityIndicator size={"small"} color={colors.backColor} />
             </View>
             :
             <View style={[styles.button]}>
             <Text style={[styles.saveButton]}>
                {'Confirm'}
              </Text>
              </View>
               }
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LocationAlert;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
    padding: 20,
    shadowColor: '#000',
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
  },
  button: {
    padding: 10,
    backgroundColor:colors.baseBlack,
    borderRadius:20,
    overflow:'hidden',
   
  },

  pickerItem: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'left',
    paddingVertical:'6%',
    fontWeight:'600',
    paddingHorizontal:'4%',
    color: '#000',
    marginVertical:'5%'
  },
 
});
