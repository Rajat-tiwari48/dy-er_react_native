// import React, {useCallback, useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   Modal,
//   Pressable,
//   TextInput,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import {Icons, colors, fontSize, fontType, matrics, url} from '../Theme';
// import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
// import styles from './Styles';
// import PopupContainer from './PopupContainer';
// import {FlashList} from '@shopify/flash-list';
// import {useSelector} from 'react-redux';
// import ContactItem from './SavedContactListItem';
// import {useNavigation} from '@react-navigation/native';
// import mainStyle from '../Theme/Styles';
// import {CustomImage} from '../Component';

// import InputField from './InputField';

// const CallNote = (props: any) => {
//   const {isOpen, onClosed, onPress} = props;
//   const searchRef = useRef(null);
//   const [note,setNote]=useState('')
//   const navigation: any = useNavigation();

//   return (
//     <PopupContainer isOpen={isOpen} onClosed={onClosed}>
//       <View style={{alignItems: 'center', paddingTop: '5%'}}>
//         <InputField
//           label=""
//           placeholder="Make Notes during your calls. You can save these notes for yourself or can send to your caller. It was never such easy to pass text information during calls."
//           placeholderTextColor={colors.placeholder}
//           multiline={true}
//           mainExtStyle={{width: (matrics.screenWidth * 65) / 100}}
//           inputExtStyle={[stylesSheet.inputExt]}
//           inputContainerExt={stylesSheet.inputContainerExt}
//           prefixTextExt={{fontSize: fontSize.font14}}
//           keyboardType="text"
//           returnKeyType="done"
         
//           onChangeText={(text: string) =>setNote(text)}

//         />
//       </View>
//       <View style={stylesSheet.buttonParentView}>
//       <Pressable style={stylesSheet.buttonView} onPress={()=>onClosed()}>
//           <CustomImage
//             source={Icons.back}
//             style={stylesSheet.statusImageWithStatus}
//           />
//           <Text style={stylesSheet.myStatusText}>back</Text>
//         </Pressable>
//         <View
//           style={stylesSheet.rightButtonView}>
//           <Pressable style={stylesSheet.buttonView}
//                     onPress={()=>note.length>0?onPress(note,"save"):"Enter Something"}>
//             <CustomImage
//               source={Icons.save}
//               style={stylesSheet.statusImageWithStatus}
//             />
//             <Text style={stylesSheet.myStatusText}>save</Text>
//           </Pressable>

//           <Pressable style={stylesSheet.buttonView} 
//           onPress={()=>note.length>0?onPress(note,"send"):"Enter Something"}>
//             <CustomImage
//               source={Icons.send}
//               style={stylesSheet.statusImageWithStatus}
//             />
//             <Text style={stylesSheet.myStatusText}>send</Text>
//           </Pressable>
//         </View>
//       </View>
//     </PopupContainer>
//   );
// };
// export default CallNote;
// const stylesSheet = StyleSheet.create({
//   inputExt: {
//     fontSize: fontSize.font14,
//     height: (matrics.screenWidth * 70) / 100,
//     paddingTop: 20,
//     paddingBottom: 0,
//     textAlignVertical: 'top',
//     // backgroundColor: "red"
//   },
//   buttonView:{
//     alignItems: 'center',
//     marginRight: '5%'
//   },
//   buttonParentView: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginHorizontal: '10%',
//     marginTop: '5%',
//   },
//   rightButtonView:{
//     flex: 1, justifyContent: 'flex-end', flexDirection: 'row'
//   },
//   inputContainerExt: {
//     backgroundColor: colors.inputBgOpacity,
//     borderRadius: (matrics.screenWidth * 5) / 100,
//     paddingHorizontal: (matrics.screenWidth * 4) / 100,
//     marginVertical: (matrics.screenWidth * 2) / 100,
//   },

//   statusImageView: {
//     height: (matrics.screenWidth * 10) / 100,
//     width: (matrics.screenWidth * 10) / 100,
//     borderRadius: (matrics.screenWidth * 15) / 100,
//     borderColor: colors.baseBlack,
//     backgroundColor: colors.white,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: (matrics.screenWidth * 0.8) / 100,
//     // marginVertical: matrics.screenWidth*2.5/100,
//     // marginHorizontal: matrics.screenWidth*4/100,
//   },
//   statusImageWithStatus: {
//     height: (matrics.screenWidth * 8) / 100,
//     width: (matrics.screenWidth * 8) / 100,
//     borderRadius: (matrics.screenWidth * 5) / 100,
//   },
//   myStatusText: {
//     color: colors.lightBlack,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoBold,
//   },
// });

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
  Platform
} from 'react-native';
import { Icons, colors, fontSize, fontType, matrics } from '../Theme';
import { CustomImage } from '../Component';

// SVG Icons
import SendIcon from '../Assets/icn/SendIcon.svg';
import SaveIcon from '../Assets/icn/SaveIcon.svg';
import Colors from "../Theme/Colors";

const { width } = Dimensions.get('window');

const CallNote = (props: any) => {
  const { isOpen, onClosed, onPress } = props;
  const [note, setNote] = useState('');

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      onRequestClose={onClosed}
    >
      <View style={stylesSheet.overlay}>
        <View style={stylesSheet.popupContainer}>
          
          {/* Header Title */}
          <Text style={stylesSheet.headerTitle}>Add Note(s)</Text>

          {/* Text Input Area */}
          <View style={stylesSheet.inputContainer}>
            <TextInput
              style={stylesSheet.textInput}
              multiline={true}
              placeholder="Make notes during your calls. You can save these notes for yourself or can send to your caller. It was never such easy to pass text information during calls."
              placeholderTextColor={colors.placeholder || Colors.hex_999}
              onChangeText={(text) => setNote(text)}
              value={note}
              textAlignVertical="top" // Android top alignment
            />
          </View>

          {/* Footer Buttons */}
          <View style={stylesSheet.footer}>
            
            {/* Back Button */}
            <TouchableOpacity 
              style={stylesSheet.backButton} 
              onPress={() => onClosed()}
            >
              {/* Assuming Icons.back is a standard image source from your theme */}
              <CustomImage
                source={Icons.back} 
                style={stylesSheet.backIcon}
                resizeMode="contain"
              />
              <Text style={stylesSheet.backText}>Back</Text>
            </TouchableOpacity>

            {/* Action Buttons (Save & Send) */}
            <View style={stylesSheet.actionButtons}>
              
              {/* Save Button */}
              <TouchableOpacity
                style={stylesSheet.saveBtn}
                onPress={() =>
                  note.length > 0 ? onPress(note, 'save') : null
                }>
                <SaveIcon width={16} height={16} style={{ marginRight: 6 }} />
                <Text style={stylesSheet.saveBtnText}>Save</Text>
              </TouchableOpacity>

              {/* Send Button */}
              <TouchableOpacity
                style={stylesSheet.sendBtn}
                onPress={() =>
                  note.length > 0 ? onPress(note, 'send') : null
                }>
                <SendIcon width={16} height={16} style={{ marginRight: 6 }} />
                <Text style={stylesSheet.sendBtnText}>Send</Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CallNote;

const stylesSheet = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_05, // Dimmed background
    justifyContent: 'center',
    alignItems: 'center',
  },
  popupContainer: {
    backgroundColor: 'white',
    width: width * 0.9, // 90% of screen width
    borderRadius: 20,
    padding: 20,
    // No fixed height; flexible based on content
  },
  headerTitle: {
    fontSize: fontSize.font18 || 18,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_000,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'left',
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    borderRadius: 15,
    padding: 12,
    height: 180, // Fixed height for the text area to match the look
    marginBottom: 20,
    backgroundColor: Colors.hex_fff,
  },
  textInput: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    color: Colors.hex_000,
    flex: 1,
    textAlignVertical: 'top', // Crucial for Android
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  // Back Button Styles
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingRight: 10,
  },
  backIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
    tintColor: Colors.hex_333,
  },
  backText: {
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoRegular,
  },
  // Action Buttons Container
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // Save Button Styles
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_333,
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10, 
  },
  saveBtnText: {
    color: Colors.hex_000,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
  // Send Button Styles
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.hex_222, // Dark background
    borderRadius: 25,
    paddingVertical: 9, // Slightly taller to match border offset if needed
    paddingHorizontal: 18,
  },
  sendBtnText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    fontWeight: '600',
  },
});