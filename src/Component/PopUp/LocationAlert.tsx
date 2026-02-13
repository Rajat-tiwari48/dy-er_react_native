// import React, {useState} from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Modal,
//   ActivityIndicator,
 
// } from 'react-native';
// import {colors, fontSize, fontType} from '../../Theme';


// const LocationAlert = (props: any) => {
//   const itemHeight = 40;

//   const {
//     loading = false,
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
//             {'Share Location'}
//           </Text>
//           <Text style={styles.pickerItem}>{'It will share your current Location. Please confirm below'}</Text>
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity
//               style={{ padding: 10,}}
//               onPress={() => onClosed()}>
//               <Text style={[styles.buttonText, {fontSize: fontSize.font16,marginRight:'10%'}]}>
//                 { 'Cancel'}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity 
//             onPress={()=>{loading ? null: onPress()}}>
//             {loading ?
//           <View style={[styles.button,{paddingHorizontal:'9%',}]}>
//              <ActivityIndicator size={"small"} color={colors.backColor} />
//              </View>
//              :
//              <View style={[styles.button]}>
//              <Text style={[styles.saveButton]}>
//                 {'Confirm'}
//               </Text>
//               </View>
//                }
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default LocationAlert;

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
//   },
//   button: {
//     padding: 10,
//     backgroundColor:colors.baseBlack,
//     borderRadius:20,
//     overflow:'hidden',
   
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

import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Image,
} from 'react-native';
import {colors, fontSize, fontType} from '../../Theme';
import Colors from "../../Theme/Colors";

// 1. IMPORT YOUR LOCAL IMAGE HERE
// Make sure the path points to where you saved place.png
// If it's in an 'assets' folder, it might be '../../assets/place.png'
const placeImage = require('../../Assets/Images/place.png'); 

const LocationAlert = (props: any) => {
  const {
    loading = false,
    visible,
    onClosed,
    onPress,
  } = props;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClosed}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          
          {/* Header Title */}
          <Text style={styles.headerText}>
            Share Location
          </Text>

          {/* Description Text */}
          <Text style={styles.descriptionText}>
            It will share your current location. Please confirm below.
          </Text>

          {/* 2. USE THE IMPORTED IMAGE HERE */}
          <Image 
            source={placeImage} 
            style={styles.mapImage}
            resizeMode="cover"
          />

          {/* Footer Buttons */}
          <View style={styles.buttonContainer}>
            
            {/* Cancel Button (Outline) */}
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => onClosed()}>
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </TouchableOpacity>

            {/* Confirm Button (Solid) */}
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => { loading ? null : onPress() }}>
              {loading ? (
                <ActivityIndicator size={"small"} color={colors.white} />
              ) : (
                <Text style={styles.confirmButtonText}>
                  Share Location
                </Text>
              )}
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
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  popup: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 20,
    width: '85%',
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
  headerText: {
    color: Colors.hex_000, 
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold, 
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'left',
  },
  descriptionText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    textAlign: 'left',
    color: Colors.hex_666, 
    marginBottom: 20,
    lineHeight: 20,
  },
  mapImage: {
    width: '100%',
    height: 150, 
    borderRadius: 10,
    marginBottom: 25,
    backgroundColor: Colors.hex_f0f0f0, 
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    marginRight: 10,
    height: 50,
    borderRadius: 16, 
    borderWidth: 1,
    borderColor: colors.baseBlack || Colors.hex_000,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.hex_fff,
  },
  confirmButton: {
    flex: 1,
    marginLeft: 10,
    height: 50,
    borderRadius: 16, 
    backgroundColor: colors.baseBlack || Colors.hex_333,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.baseBlack || Colors.hex_000,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
  confirmButtonText: {
    color: colors.white,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
});