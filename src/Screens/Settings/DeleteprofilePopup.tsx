// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   Modal,
// } from 'react-native';
// import React, {useRef, useState} from 'react';
// import {useNavigation} from '@react-navigation/native';
// import {useDispatch, useSelector} from 'react-redux';
// import {CustomImage, InputField, PopupContainer} from '../../Component';
// import mainStyle from '../../Theme/Styles';
// import {Icons, colors, fontSize, fontType, matrics} from '../../Theme';
// import Settingbutton from './Settingbutton';
// // import {TouchableOpacity} from 'react-native-gesture-handler';

// const DeleteprofilePopup = (props: any) => {
//   const navigation = useNavigation();
//   // const {isOpen, onClosed, onPress} = props;

//   const [selected, setSelected] = useState('user');
//   const userData = useSelector((state: any) => state.user.userData);
//   // console.log("userData== >",JSON.stringify(userData));

//   const selection = (type: any) => {
//     console.log(type);

//     setSelected(type);
//   };
//   const [mobileNum, setMobileNum] = useState<string[]>([]);
//   const dispatch = useDispatch();
//   return (
//     <Modal
//       visible={props.isOpen}
//       onRequestClose={props.onClosed}
//       transparent={true}>
//       <View style={styles.mainView}>
//         <View style={styles.subView}>
//           <View style={{justifyContent: 'center', alignItems: 'center'}}>
//             <Text style={[styles.contactName]}>{'Delete Profile'}</Text>
//             <TouchableOpacity onPress={() => selection('user')}>
//               <View style={styles.box1}>
//                 <Text style={styles.box1text}>User Profile</Text>

//                 <CustomImage
//                   source={
//                     selected === 'user' ? Icons.selectedRadio : Icons.emptyRadio
//                     //   Icons.emptyRadio
//                   }
//                   style={styles.resultNextIcon}
//                   tintColor={colors.color6}
//                 />
//               </View>
//             </TouchableOpacity>
//             {userData.isBusinessUser && (
//               <TouchableOpacity onPress={() => selection('businessUser')}>
//                 <View style={styles.box1}>
//                   <Text style={styles.box1text}>Business Profile</Text>

//                   <CustomImage
//                     source={
//                       selected === 'businessUser'
//                         ? Icons.selectedRadio
//                         : Icons.emptyRadio
//                       //   Icons.emptyRadio
//                     }
//                     style={styles.resultNextIcon}
//                     tintColor={colors.color6}
//                   />
//                 </View>
//               </TouchableOpacity>
//             )}
//             <View
//               style={{
//                 flexDirection: 'row',
//                 justifyContent: 'center',
//                 marginTop: '5%',
//               }}>
//               <Settingbutton
//                 title="Cancel"
//                 style={[styles.btn]}
//                 onPress={() => props.onPress('')}
//               />
//               <Settingbutton
//                 title="Delete"
//                 style={styles.btn}
//                 onPress={() => props.onPress(selected)}
//               />
//             </View>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   btn: {
//     backgroundColor: colors.baseBlack,
//     width: (matrics.screenWidth * 25) / 100,
//     height: (matrics.screenWidth * 9) / 100,
//     alignItems: 'center',
//     marginLeft: '3%',
//     marginRight: '3%',
//     paddingBottom: '1%',
//     justifyContent: 'center',
//     alignContent: 'center',
//     borderRadius: 55,
//     alignSelf: 'center',
//   },
//   mainView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: colors.inputBgOpacity,
//   },
//   subView: {
//     backgroundColor: colors.white,
//     width: (matrics.screenWidth * 75) / 100,
//     borderRadius: (matrics.screenWidth * 5) / 100,
//     paddingBottom: '10%',
//     // marginTop: matrics.screenWidth*50/100
//   },
//   contactName: {
//     color: Colors.hex_000,
//     fontSize: fontSize.font18,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'center',
//     padding: '5%',
//     marginTop: '5%',
//     marginBottom: '7%',
//   },
//   resultNextIcon: {
//     height: (matrics.screenAverage * 4) / 100,
//     width: (matrics.screenAverage * 4) / 100,
//     marginHorizontal: (matrics.screenAverage * 2) / 100,
//   },
//   box1: {
//     flexDirection: 'row',
//     // gap: (matrics.screenWidth * 15) / 100,
//     justifyContent: 'space-between',
//     width: (matrics.screenAverage * 40) / 100,
//     marginBottom: (matrics.screenHeight * 3) / 100,
//   },
//   box1text: {
//     fontSize: fontSize.font14,
//     fontFamily: fontType.NunitoBold,
//     textAlign: 'left',
//     color: colors.baseBlack,
//   },
// });
// export default DeleteprofilePopup;
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CustomImage } from '../../Component';
import { Icons, colors, fontType, fontSize } from '../../Theme';
import Colors from "../../Theme/Colors";

const { width } = Dimensions.get('window');

const DeleteprofilePopup = (props: any) => {
  const { isOpen, onClosed, onPress } = props;
  const [selected, setSelected] = useState('user');
  const [showConfirm, setShowConfirm] = useState(false); // State to toggle between selection and confirmation
  const userData = useSelector((state: any) => state.user.userData);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setShowConfirm(false);
      setSelected('user');
    }
  }, [isOpen]);

  const selection = (type: any) => {
    setSelected(type);
  };

  const handleFirstDeletePress = () => {
    // Instead of deleting immediately, show the confirmation screen
    setShowConfirm(true);
  };

  const handleFinalDelete = () => {
    // Perform the actual delete action
    onPress(selected);
  };

  return (
    <Modal
      visible={isOpen}
      onRequestClose={onClosed}
      transparent={true}
      animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.popupContainer}>

          {!showConfirm ? (
            /* ---------------- STEP 1: SELECT ACCOUNT ---------------- */
            <>
              <Text style={styles.title}>Select Account to Delete</Text>

              {/* Personal Account Option */}
              <TouchableOpacity
                style={styles.optionRow}
                activeOpacity={0.8}
                onPress={() => selection('user')}>
                <Text style={styles.optionText}>Personal Account</Text>
                <CustomImage
                  source={selected === 'user' ? Icons.selectedRadio : Icons.emptyRadio}
                  style={styles.radioIcon}
                  tintColor={selected === 'user' ? colors.baseBlack : Colors.hex_a0a0a0}
                />
              </TouchableOpacity>

              {/* Business Account Option */}
              {userData.isBusinessUser && (
                <TouchableOpacity
                  style={styles.optionRow}
                  activeOpacity={0.8}
                  onPress={() => selection('businessUser')}>
                  <Text style={styles.optionText}>Business Account</Text>
                  <CustomImage
                    source={
                      selected === 'businessUser'
                        ? Icons.selectedRadio
                        : Icons.emptyRadio
                    }
                    style={styles.radioIcon}
                    tintColor={
                      selected === 'businessUser' ? colors.baseBlack : Colors.hex_a0a0a0
                    }
                  />
                </TouchableOpacity>
              )}

              {/* Step 1 Buttons */}
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => onPress('')}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={handleFirstDeletePress}>
                  <Text style={styles.deleteButtonText}>Delete!</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            /* ---------------- STEP 2: CONFIRMATION ---------------- */
            <>
              <Text style={styles.title}>Delete Account?</Text>

              <Text style={styles.bodyText}>
                Are you sure you want to delete your account?{'\n'}
                This can not be undone.
              </Text>

              {/* Step 2 Buttons */}
              <View style={styles.buttonContainer}>
                {/* Yes, Delete Button (Red) */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={handleFinalDelete}>
                  <Text style={styles.deleteButtonText}>Yes, Delete!</Text>
                </TouchableOpacity>

                {/* No, Don't Delete Button (White) */}
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowConfirm(false)}>
                  <Text style={styles.cancelButtonText}>No, Don't Delete</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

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
    backgroundColor: 'white',
    width: width * 0.85,
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    elevation: 5,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_333333,
    marginBottom: 20,
    fontWeight: '700',
    textAlign: 'left',
  },
  // New style for the confirmation body text
  bodyText: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_888888,
    marginBottom: 25,
    lineHeight: 22,
    textAlign: 'left',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 5,
  },
  optionText: {
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_888888,
  },
  radioIcon: {
    height: 22,
    width: 22,
    resizeMode: 'contain',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'white',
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
  deleteButton: {
    flex: 1,
    backgroundColor: Colors.hex_EB4D4B,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_EB4D4B,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoBold,
  },
});

export default DeleteprofilePopup;