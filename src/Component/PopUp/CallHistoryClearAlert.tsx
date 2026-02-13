// import React, {useState} from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Modal,
// } from 'react-native';
// import {colors, fontSize, fontType} from '../../Theme';


// const CallHistoryClearAlert = (props: any) => {
//   const itemHeight = 40;

//   const {
    
//     visible,
//     onClosed,
//     onPress,
    
//   } = props;


//   return (
//     <Modal
//       animationType="none"
//       transparent={true}
//       visible={visible}
//       onRequestClose={onClosed}>
//       <View style={styles.overlay}>
//         <View style={styles.popup}>
//           <Text style={[styles.buttonText, {marginVertical: '2%'}]}>
//             {'Clear Call Histroy'}
//           </Text>
//           <Text style={styles.pickerItem}>{'Are you sure you want to Clear Call History ?' }</Text>
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity
//               style={{ padding: 10,}}
//               onPress={() => onClosed()}>
//               <Text style={[styles.buttonText, {fontSize: fontSize.font16,marginRight:'10%'}]}>
//                 { 'Cancel'}
//               </Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.button]} onPress={()=>onPress()}>
//               <Text style={[styles.saveButton]}>
//                 {'Confirm'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default CallHistoryClearAlert;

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
//     justifyContent: 'flex-end',
//     marginBottom: 20,
//   },
//   button: {
//     padding: 10,
//     backgroundColor:colors.baseBlack,
//     borderRadius:20,
//     overflow:'hidden',
//   },
//   buttonText: {
//     color: colors.baseBlack,
//     fontWeight: '800',
//     textAlign:'center',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font18,
//   },
//   saveButton:{
//     color: colors.white,
//     fontWeight: '800',
//     textAlign:'center',
//     fontFamily: fontType.NunitoRegular,
//     fontSize: fontSize.font16,
//     paddingHorizontal:'2%',
//   },
//   pickerItem: {
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoRegular,
//     textAlign: 'left',
//     paddingVertical:'6%',
//     fontWeight:'600',
//     paddingHorizontal:'4%',
//     color: Colors.hex_000,
//     marginVertical:'5%'
//   },
 
// });
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import {colors, fontSize, fontType} from '../../Theme';
import Colors from "../../Theme/Colors";

const {width} = Dimensions.get('window');

const CallHistoryClearAlert = (props: any) => {
  const {visible, onClosed, onPress} = props;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClosed}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          
          {/* Header Title */}
          <Text style={styles.headerTitle}>Clear Call History?</Text>

          {/* Body Text */}
          <Text style={styles.bodyText}>
            Are you sure you want to clear call history?{'\n'}
            This can not be undone.
          </Text>

          {/* Button Row */}
          <View style={styles.buttonContainer}>
            {/* Cancel Button */}
            <TouchableOpacity
              style={styles.cancelButton}
              activeOpacity={0.7}
              onPress={() => onClosed()}>
              <Text style={styles.cancelButtonText}>No, will do later.</Text>
            </TouchableOpacity>

            {/* Confirm Button */}
            <TouchableOpacity
              style={styles.confirmButton}
              activeOpacity={0.7}
              onPress={() => onPress()}>
              <Text style={styles.confirmButtonText}>Yes, clear!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CallHistoryClearAlert;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 20, // Rounded corners
    width: width * 0.85, // Approx 85% width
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
    color: Colors.hex_333, // Dark text
    textAlign: 'left',
    marginBottom: 15,
    fontWeight: '700',
  },
  bodyText: {
    fontSize: fontSize.font15,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_777, // Grey text for description
    textAlign: 'left',
    marginBottom: 25,
    lineHeight: 22, // Spacing for multi-line text
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12, // Space between buttons
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_333, // Black border
    borderRadius: 16, // Pill shape
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    color: Colors.hex_333,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: Colors.hex_333, // Black background
    borderRadius: 16, // Pill shape
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
});