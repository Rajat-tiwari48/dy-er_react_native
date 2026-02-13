// import { View, Text, StyleSheet, TextInput } from 'react-native'
// import React, { useState } from 'react'
// import { CustomImage, PopupContainer } from '../../Component';
// import { TouchableOpacity } from 'react-native';
// import { Icons, colors, fontSize, matrics } from '../../Theme';
// import Settingbutton from './Settingbutton';
// import mainStyle from '../../Theme/Styles';
// import { useDispatch } from 'react-redux';
// import { useNavigation } from '@react-navigation/native';

// const FeedbackPopup = (props) => {
//     const navigation = useNavigation();
//     // const {isOpen, onClosed, onPress} = props;
  
//     const [selected, setSelected] = useState('user');
  
//     const selection = type => {
//       console.log(type);
  
//       setSelected(type);
//     };
//     const [mobileNum, setMobileNum] = useState<string[]>([]);
//     const dispatch = useDispatch();
//     const[text,setText]=useState();
//     return (
//       <PopupContainer isOpen={props.isOpen}>
//         <View style={{justifyContent: 'center', alignItems: 'center'}}>
//           <Text
//             style={[
//               mainStyle.contactName,
//               {alignSelf: 'center', padding: '10%',marginBottom:'5%'},
//             ]}>
//             {'Feedback'}
//           </Text>
//         <TextInput
//         multiline={true}
//         numberOfLines={4} 
//         onChangeText={setText}
//         value={text}
//         style={styles.textInput}
//         placeholder="Enter your text here..."
//       />
  
//           <Settingbutton
//             title="Submit"
//             style={styles.btn}
//             onPress={props.onPress}
//           />
//         </View>
//       </PopupContainer>
//     );
//   };
  
//   const styles = StyleSheet.create({
//     btn: {
//       backgroundColor: Colors.lightBlack,
//       width: (matrics.screenWidth * 40) / 100,
//       height: (matrics.screenWidth * 10) / 100,
//       alignItems: 'center',
//       justifyContent: 'center',
//       borderRadius: 55,
//       // alignSelf: 'center',
//       marginTop: (matrics.screenWidth * 4) / 100,
//     },
//     resultNextIcon: {
//       height: (matrics.screenAverage * 4) / 100,
//       width: (matrics.screenAverage * 4) / 100,
//       marginHorizontal: (matrics.screenAverage * 2) / 100,
//     },
//     box1: {
//       flexDirection: 'row',
//       // gap: (matrics.screenWidth * 15) / 100,
//       justifyContent: 'space-between',
//       width: (matrics.screenAverage * 40) / 100,
//       marginBottom:(matrics.screenHeight*3)/100
//     },
//     box1text: {
//       color: 'black',
  
//       alignSelf: 'flex-start',
//       fontSize: fontSize.font16,
//       fontWeight: 'bold',
//     },

//     textInput:{
//         color:'black',
//         borderWidth:1,
//         height:'30%',
//         width:'70%',
        
//     }
//   });

// export default FeedbackPopup

import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native'
import React, { useState } from 'react'
import { fontSize, matrics } from '../../Theme';
import Colors from "../../Theme/Colors";

const FeedbackPopup = (props) => {
  const { isOpen, onClose, onPress } = props;
  const [text, setText] = useState('');

  return (
    <Modal
      transparent={true}
      visible={isOpen}
      onRequestClose={onClose}
      animationType="fade"
    >
      {/* Dimmed Background */}
      <View style={styles.modalOverlay}>
        
        {/* White Content Container */}
        <View style={styles.popupContainer}>
          
          {/* Header Title */}
          <Text style={styles.headerText}>
            Feedback
          </Text>

          {/* Text Input Area */}
          <View style={styles.inputContainer}>
            <TextInput
              multiline={true}
              numberOfLines={5}
              onChangeText={setText}
              value={text}
              style={styles.textInput}
              placeholder="write your feedback"
              placeholderTextColor={Colors.hex_999}
              textAlignVertical="top"
            />
          </View>

          {/* Footer Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.backButton} onPress={onClose}>
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.submitButton} onPress={() => onPress(text)}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  // 1. Full screen overlay to center the popup and dim the background
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_05, // Dimmed background
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 2. The actual popup card
  popupContainer: {
    width: '85%', // Occupy 85% of screen width
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20, // Internal spacing
    // NO fixed height here ensures it only grows as big as the content needs
  },
  headerText: {
    fontSize: fontSize.font18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
    textAlign: 'left',
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
  },
  textInput: {
    color: 'black',
    fontSize: fontSize.font14,
    height: 100, // Fixed height for input area only
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  backButton: {
    paddingVertical: 10,
    paddingRight: 15,
  },
  backButtonText: {
    color: Colors.hex_333,
    fontSize: fontSize.font16,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: Colors.hex_222,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: fontSize.font16,
    fontWeight: 'bold',
  },
});

export default FeedbackPopup;