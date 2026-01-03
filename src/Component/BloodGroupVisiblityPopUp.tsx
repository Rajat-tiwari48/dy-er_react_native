import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../Theme';
import Settingbutton from '../Screens/Settings/Settingbutton';

const BloodGroupVisiblityPopUp = (props: any) => {
  const itemHeight = 40;

  const {
    data,
    visible,
    setVisible,
    cancelButtonText,
    saveButtonText,
    selectedItem,
    index
  } = props;
  const [selectedIndex, setSelectedIndex] = useState(index);

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => setSelectedIndex(index)}>
      <Text style={styles.pickerItem}>{item.title}</Text>
      <View style={styles.radioButtonContainer}>
        {selectedIndex === index ? (
          <View style={styles.radioButtonSelected} />
        ) : null}
      </View>
    </TouchableOpacity>
  );

  const onSavePress = () => {
    
    if (selectedIndex !== null) {
      selectedItem(data[selectedIndex]);
    }
    setVisible(false);
  };

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        setVisible(!visible);
      }}>
      <TouchableOpacity 
        style={styles.overlay}
        activeOpacity={1}
        onPress={() => setVisible(false)} // Close the modal when tapping outside
        >
        <View style={styles.popup}>
          <Text style={[styles.contactName]}>
            {'Blood Group Visibility'}
          </Text>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
          />
          <View style={styles.buttonContainer}>

            <Settingbutton
          title = {cancelButtonText || 'Cancel'}
          style={[styles.btn]}
          onPress={() => setVisible(false)}
        />
         <Settingbutton
          title = {saveButtonText || 'Save'}
          style={styles.btn}
          onPress={() => onSavePress()}
        />

          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default BloodGroupVisiblityPopUp;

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
    justifyContent: 'center',
    marginVertical: 20,
  },
  button: {
    padding: 10,
  },
  contactName: {
    color:"#000",
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    textAlign: 'center',
    padding: '5%',
    marginBottom:'7%'
  },
  buttonText: {
    color: colors.baseBlack,
    fontWeight: '800',
    fontFamily: fontType.NunitoRegular,
    fontSize: fontSize.font20,
  },
  listContainer: {
    paddingBottom: 20,
  },
    btn: {
      backgroundColor:colors.baseBlack,
      width: (matrics.screenWidth * 25) / 100,
      height: (matrics.screenWidth * 9) / 100,
      alignItems: 'center',
      marginLeft: '6%',
      marginRight: '6%',
      paddingBottom:'1%',
      justifyContent: 'center',
      alignContent:'center',
      borderRadius: 55,
      alignSelf: 'center',
    },
  
  itemContainer: {
    marginVertical:'3%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  pickerItem: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    textAlign: 'left',
    color: colors.baseBlack,
  },
  radioButtonContainer: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.baseBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors.baseBlack,
  },
});
