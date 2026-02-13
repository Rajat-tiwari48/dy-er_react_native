// import React, {useState} from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Modal,
//   FlatList,
// } from 'react-native';
// import {colors, fontSize, fontType, matrics} from '../Theme';
// import Settingbutton from '../Screens/Settings/Settingbutton';

// const BloodGroupVisiblityPopUp = (props: any) => {
//   const itemHeight = 40;

//   const {
//     data,
//     visible,
//     setVisible,
//     cancelButtonText,
//     saveButtonText,
//     selectedItem,
//     index
//   } = props;
//   const [selectedIndex, setSelectedIndex] = useState(index);

//   const renderItem = ({item, index}: {item: any; index: number}) => (
//     <TouchableOpacity
//       style={styles.itemContainer}
//       onPress={() => setSelectedIndex(index)}>
//       <Text style={styles.pickerItem}>{item.title}</Text>
//       <View style={styles.radioButtonContainer}>
//         {selectedIndex === index ? (
//           <View style={styles.radioButtonSelected} />
//         ) : null}
//       </View>
//     </TouchableOpacity>
//   );

//   const onSavePress = () => {
    
//     if (selectedIndex !== null) {
//       selectedItem(data[selectedIndex]);
//     }
//     setVisible(false);
//   };

//   return (
//     <Modal
//       animationType="none"
//       transparent={true}
//       visible={visible}
//       onRequestClose={() => {
//         setVisible(!visible);
//       }}>
//       <TouchableOpacity 
//         style={styles.overlay}
//         activeOpacity={1}
//         onPress={() => setVisible(false)} // Close the modal when tapping outside
//         >
//         <View style={styles.popup}>
//           <Text style={[styles.contactName]}>
//             {'Blood Group Visibility'}
//           </Text>
//           <FlatList
//             data={data}
//             renderItem={renderItem}
//             keyExtractor={(item, index) => index.toString()}
//             contentContainerStyle={styles.listContainer}
//           />
//           <View style={styles.buttonContainer}>

//             <Settingbutton
//           title = {cancelButtonText || 'Cancel'}
//           style={[styles.btn]}
//           onPress={() => setVisible(false)}
//         />
//          <Settingbutton
//           title = {saveButtonText || 'Save'}
//           style={styles.btn}
//           onPress={() => onSavePress()}
//         />

//           </View>
//         </View>
//       </TouchableOpacity>
//     </Modal>
//   );
// };

// export default BloodGroupVisiblityPopUp;

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: Colors.rgba_0_0_0_05,
//   },
//   popup: {
//     backgroundColor: Colors.hex_fff,
//     borderRadius: 10,
//     width: '80%',
//     maxHeight: '80%',
//     padding: 20,
//     shadowColor: Colors.hex_000,
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginVertical: 20,
//   },
//   button: {
//     padding: 10,
//   },
//   contactName: {
//     color:Colors.hex_000,
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'center',
//     padding: '5%',
//     marginBottom:'7%'
//   },
//   buttonText: {
//     color: colors.baseBlack,
//     fontWeight: '800',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font20,
//   },
//   listContainer: {
//     paddingBottom: 20,
//   },
//     btn: {
//       backgroundColor:colors.baseBlack,
//       width: (matrics.screenWidth * 25) / 100,
//       height: (matrics.screenWidth * 9) / 100,
//       alignItems: 'center',
//       marginLeft: '6%',
//       marginRight: '6%',
//       paddingBottom:'1%',
//       justifyContent: 'center',
//       alignContent:'center',
//       borderRadius: 55,
//       alignSelf: 'center',
//     },
  
//   itemContainer: {
//     marginVertical:'3%',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   pickerItem: {
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'left',
//     color: colors.baseBlack,
//   },
//   radioButtonContainer: {
//     height: 20,
//     width: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: colors.baseBlack,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioButtonSelected: {
//     height: 10,
//     width: 10,
//     borderRadius: 5,
//     backgroundColor: colors.baseBlack,
//   },
// });
import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
} from 'react-native';
import {colors, fontSize, fontType} from '../Theme';
import Colors from "../Theme/Colors";

const {width} = Dimensions.get('window');

const BloodGroupVisiblityPopUp = (props: any) => {
  const {
    data,
    visible,
    setVisible,
    selectedItem,
    index,
  } = props;
  const [selectedIndex, setSelectedIndex] = useState(index);

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <TouchableOpacity
      style={styles.itemContainer}
      activeOpacity={0.7}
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
    if (selectedIndex !== null && data[selectedIndex]) {
      selectedItem(data[selectedIndex]);
    }
    setVisible(false);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => setVisible(false)}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          {/* Header */}
          <Text style={styles.headerTitle}>Blood Group Visibility</Text>

          {/* List */}
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={false} // Prevent scrolling for small lists to match UI tightness
          />

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            {/* Cancel Button (Outlined) */}
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setVisible(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            {/* Submit Button (Filled) */}
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={onSavePress}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BloodGroupVisiblityPopUp;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 20, // Match screenshot rounded corners
    width: width * 0.85, // Approx 85% screen width
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_333,
    textAlign: 'left', // Match screenshot (left aligned)
    marginBottom: 20,
    fontWeight: '700',
  },
  listContainer: {
    marginBottom: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12, // Comfortable spacing
    marginBottom: 5,
  },
  pickerItem: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_666, // Slightly softer grey for text
  },
  radioButtonContainer: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.hex_666, // Grey border for unselected state
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: Colors.hex_333, // Dark fill for selected state
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 15, // Space between buttons
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_333,
    borderRadius: 16, // Pill shape
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: Colors.hex_333,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    backgroundColor: Colors.hex_333, // Dark background
    borderRadius: 16, // Pill shape
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_333, // To match height of cancel button exactly
  },
  submitButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
});