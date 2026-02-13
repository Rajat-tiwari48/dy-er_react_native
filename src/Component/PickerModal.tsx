import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal, FlatList } from 'react-native';
import { colors, fontSize, fontType } from '../Theme';
import Colors from "../Theme/Colors";

const PickerModal = (props: any) => {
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
          <Text style={[styles.buttonText, {marginVertical: '4%',paddingHorizontal: 10,}]}>
            {'Personal Profile Visibility'}
          </Text>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setVisible(false)}>
              <Text style={[styles.buttonText, {fontSize: fontSize.font16}]}>
                {cancelButtonText || 'Cancel'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button]} onPress={onSavePress}>
              <Text style={[styles.buttonText, {fontSize: fontSize.font16}]}>
                {saveButtonText || 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default PickerModal;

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
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  button: {
    padding: 10,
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
  itemContainer: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  pickerItem: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    textAlign: 'left',
    color: Colors.hex_000,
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
