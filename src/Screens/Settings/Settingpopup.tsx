import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { colors, fontSize, fontType } from '../../Theme';
import Colors from "../../Theme/Colors";

const { width } = Dimensions.get('window');

const Settingpopup = (props: any) => {
  // --- Existing Logic Start ---
  const dispatch = useDispatch();

  const [dataArray, setGroups] = useState<any>(
    JSON.parse(JSON.stringify(props.groups)),
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    if (props.isOpen) {
      setGroups(JSON.parse(JSON.stringify(props.groups)));
    }
  }, [props.groups, props.isOpen]);

  const _onChangeText = (text: string, item: any, index: number) => {
    setError(false);
    const find_index = dataArray.findIndex((v: any, i: any) => {
      return v.id === item.id;
    });
    if (find_index !== -1) {
      let arr = [...dataArray];
      arr[find_index].name = text;
      setGroups(arr);
    }
  };

  const onSave = (isCanceled: boolean) => {
    if (!isCanceled) {
      const isAnyBlank = dataArray.some((item: any) => item.name.trim() === '');

      if (isAnyBlank) {
        setError(true);
        return;
      }
      props.onPress(dataArray, isCanceled);
    } else {
      props.onPress(dataArray, isCanceled);
    }
  };
  // --- Existing Logic End ---

  // Updated Render Item to match Screenshot (Label top, Input bottom)
  const _renderInputs = ({ item, index }: any) => {
    return (
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Group {index + 1}</Text>
        <TextInput
          style={styles.textInput}
          maxLength={20}
          value={item.name}
          onChangeText={(text: string) => _onChangeText(text, item, index)}
          placeholder={`Enter Group ${index + 1} Name`}
          placeholderTextColor={Colors.hex_a0a0a0}
        />
      </View>
    );
  };

  return (
    <Modal
      visible={props.isOpen}
      onRequestClose={props.onClosed}
      transparent={true}
      animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.popupContainer}>
          {/* Header */}
          <Text style={styles.headerTitle}>Rename Groups</Text>

          {/* List of Inputs */}
          <View style={styles.listContainer}>
            <FlatList
              data={dataArray.slice(4, 8)} // Keeping your existing slice logic
              keyboardShouldPersistTaps="always"
              renderItem={_renderInputs}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
            />
          </View>

          {/* Error Message */}
          {error && (
            <Text style={styles.errorMsg}>Please enter all group names</Text>
          )}

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            {/* Cancel Button (Outlined) */}
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => onSave(true)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            {/* Submit Button (Filled) */}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={() => onSave(false)}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_05,
    justifyContent: 'center',
    alignItems: 'center',
  },
  popupContainer: {
    backgroundColor: colors.white,
    width: width * 0.9, // 90% width
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    elevation: 5,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_333,
    marginBottom: 20,
    fontWeight: '700',
    textAlign: 'left',
  },
  listContainer: {
    maxHeight: width * 1.2, // Prevent list from taking up too much space
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_888, // Gray label color
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0, // Light gray border
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoRegular,
    backgroundColor: Colors.hex_fff,
  },
  errorMsg: {
    color: 'red',
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_333,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: Colors.hex_333,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
  submitButton: {
    flex: 1,
    backgroundColor: Colors.hex_333, // Dark background
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
});

export default Settingpopup;