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
// import { showMessage } from '../Utils';
// import DatePicker from 'react-native-date-picker';
// import moment from 'moment';

// const ReminderModal = (props: any) => {
//   const {isOpen, onClosed, onPress} = props;
//   const searchRef = useRef(null);
//   const [note,setNote]=useState('')
//   const navigation: any = useNavigation();
//   const [active,setActive]=useState('1')
//   const [date, setDate] = useState(new Date())
//   const [open, setOpen] = useState(false)

//   const setReminder=()=>{

//     let finaldate=''
//       if(active === "1"){
//           const date2 = moment(date);
//           finaldate  = date2.add(15, 'minutes').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
//           console.log(finaldate);
//       }else if(active ==="2"){
//         const date2 = moment(date);
//         finaldate  = date2.add(6, 'hours').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
//         console.log(finaldate);
//       }else {
//        finaldate = moment(date).format('YYYY-MM-DDTHH:mm:ss.SSSZ');
//       }

//     if(note.length === 0){  
//       showMessage("Enter Something...")
//     }else{
//       onPress(note,finaldate)
//     }


//     // onClosed()
//   }

//   return (
//     <Modal visible={isOpen} onRequestClose={onClosed} transparent={true}>
//     <View style={styles.mainView}>
//       <View style={stylesSheet.container}>
       
//        <View style={{flexDirection:'row',marginTop:'15%',marginHorizontal:'15%',justifyContent:'space-between'}}>
//        <Pressable style={stylesSheet.buttonView} 
//        onPress={()=>{setActive('1')}}>
//           <CustomImage
//             source={Icons.mint}
//             style={stylesSheet.statusImageWithStatus}
//             tintColor={active==="1"?colors.white:colors.gray}
//           />
//           <Text style={[stylesSheet.myStatusText,{color:active==="1"?colors.white:colors.gray}]}>15 Min</Text>
//         </Pressable>

//         <Pressable style={stylesSheet.buttonView}
//           onPress={()=>setActive('2')}>
//           <CustomImage
//             source={Icons.hour}
//             style={stylesSheet.statusImageWithStatus}
//             tintColor={active==="2"?colors.white:colors.gray}
//           />
//            <Text style={[stylesSheet.myStatusText,{color:active==="2"?colors.white:colors.gray}]}>6 hours</Text>
//         </Pressable>


//         <Pressable style={stylesSheet.buttonView}
//            onPress={()=>setOpen(true)}>
//           <CustomImage
//             source={Icons.custom}
//             style={stylesSheet.statusImageWithStatus}
//             tintColor={active==="3"?colors.white:colors.gray}
//           />
//            <Text style={[stylesSheet.myStatusText,{color:active==="3"?colors.white:colors.gray}]}>Custom</Text>
//         </Pressable>
//        </View>
       
//        <InputField
//           label=""
//           placeholder="Enter text here."
//           placeholderTextColor={colors.color4}
//           inputExtStyle={[stylesSheet.inputExt]}
//           inputContainerExt={stylesSheet.inputContainerExt}
//           keyboardType="text"
//           returnKeyType="done"
//           onChangeText={(text: string) =>setNote(text)}
//         />
      
//       <Text style={stylesSheet.setButton} onPress={()=>setReminder()}>Set</Text>

//     </View>
//     </View>
//     <DatePicker
//         modal
//         open={open}
//         date={date}
//         minimumDate={date}
//         maximumDate={new Date("2030-12-31")}
//         theme={"auto"}
//         onConfirm={(date) => {
//           console.log("date",date);
//           setOpen(false)
//           setDate(date)
//           setActive("3")
//         }}
//         onCancel={() => {
//           setOpen(false)
//         }}
//       />
//   </Modal>
//   );
// };
// export default ReminderModal;
// const stylesSheet = StyleSheet.create({

//   container:{
//     width: (matrics.screenWidth * 70) / 100,
//     height: (matrics.screenHeight * 32) / 100,
//     borderRadius: (matrics.screenWidth * 5) / 100,
//     backgroundColor: colors.pureBlack,
//   },
//   inputExt: {
//     fontSize: fontSize.font14,
//     color:colors.white
   
//   },
//   setButton:{
//     color: Colors.hex_f8f8f8,
//     fontSize: fontSize.font20,
//     fontFamily: fontType.NunitoBold,
//     paddingHorizontal: (matrics.screenWidth * 5) / 100,
//     paddingVertical: (matrics.screenWidth * 6) / 100,
//     marginTop:'4%',
//     alignSelf: 'center',
//   },
//   buttonView:{
//     alignItems: 'center',
//     marginRight: '5%'
//   },
  
//   inputContainerExt: {
//     backgroundColor: colors.color6,
//     borderRadius: (matrics.screenWidth * 3) / 100,
//     marginHorizontal:'10%',
//     marginTop:'10%'
   
//   },
//   statusImageWithStatus: {
//     height: (matrics.screenWidth * 6) / 100,
//     width: (matrics.screenWidth * 6) / 100,
//     tintColor:colors.gray
//   },
//   myStatusText: {
//     color: colors.gray,
//     fontSize: fontSize.font12,
//     fontFamily: fontType.NunitoBold,
//     marginTop:'15%'
//   },
// });

import React, {useCallback, useRef, useState} from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics, url} from '../Theme';
import styles from './Styles';
import {CustomImage} from '../Component';
import { showMessage } from '../Utils';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import Colors from "../Theme/Colors";

const ReminderModal = (props: any) => {
  const {isOpen, onClosed, onPress} = props;
  const [note, setNote] = useState('');
  // '1'=15min, '2'=30min, '3'=60min, '4'=Custom
  const [active, setActive] = useState('1'); 
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  const setReminder = () => {
    let finaldate = '';
    const now = moment(); // Base time for relative reminders

    if (active === '1') {
      // 15 Minutes
      finaldate = now.add(15, 'minutes').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    } else if (active === '2') {
      // 2 Hours
      finaldate = now.add(2, 'hours').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    } else if (active === '3') {
      // 8 Hours
      finaldate = now.add(8, 'hours').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    } else {
      // Custom Date
      finaldate = moment(date).format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    }

    console.log("Setting Reminder for:", finaldate);

    if (note.length === 0) {
      showMessage('Enter Something...');
    } else {
      onPress(note, finaldate);
    }
  };

  const formatCustomDate = (dateVal) => {
     return moment(dateVal).format('MMM DD, hh:mm A');
  }

  return (
    <Modal visible={isOpen} onRequestClose={onClosed} transparent={true} animationType="fade">
      <View style={newStyles.modalOverlay}>
        <View style={newStyles.cardContainer}>
          
          {/* Header */}
          <Text style={newStyles.headerTitle}>Add Reminder</Text>

          {/* Time Selection Section */}
          <Text style={newStyles.sectionLabel}>Remind Me In</Text>
          
          <View style={newStyles.timeRow}>
            {/* 15 Mins Button - Active 1 */}
            <Pressable
              style={[
                newStyles.timeButton,
                active === '1' && newStyles.timeButtonActive,
              ]}
              onPress={() => setActive('1')}>
              <CustomImage
                source={Icons.mint}
                style={newStyles.iconStyle}
                tintColor={active === '1' ? colors.white : colors.gray}
              />
              <Text
                style={[
                  newStyles.timeText,
                  active === '1' ? newStyles.textActive : newStyles.textInactive,
                ]}>
                15 mins
              </Text>
            </Pressable>

            {/* 30 Mins Button - Active 2 */}
            <Pressable
              style={[
                newStyles.timeButton,
                active === '2' && newStyles.timeButtonActive,
              ]}
              onPress={() => setActive('2')}>
              <CustomImage
                source={Icons.mint}
                style={newStyles.iconStyle}
                tintColor={active === '2' ? colors.white : colors.gray}
              />
              <Text
                style={[
                  newStyles.timeText,
                  active === '2' ? newStyles.textActive : newStyles.textInactive,
                ]}>
                2 hour
              </Text>
            </Pressable>

             {/* 60 Mins Button - Active 3 */}
             <Pressable
              style={[
                newStyles.timeButton,
                active === '3' && newStyles.timeButtonActive,
              ]}
              onPress={() => setActive('3')}>
              <CustomImage
                source={Icons.mint}
                style={newStyles.iconStyle}
                tintColor={active === '3' ? colors.white : colors.gray}
              />
              <Text
                style={[
                  newStyles.timeText,
                  active === '3' ? newStyles.textActive : newStyles.textInactive,
                ]}>
                8 hour
              </Text>
            </Pressable>
            
          </View>

          {/* Custom Date Row - Active 4 */}
          <Pressable 
            style={[
                newStyles.customRow, 
                active === '4' && {borderColor: colors.pureBlack}
            ]} 
            onPress={() => setOpen(true)}
          >
            <Text style={newStyles.customText}>
                {active === '4' ? formatCustomDate(date) : "Custom"}
            </Text>
            <CustomImage
                source={Icons.hour} 
                style={newStyles.smallIcon}
                tintColor={colors.gray}
            />
          </Pressable>

          {/* Reminder Text Input */}
          <Text style={newStyles.sectionLabel}>Reminder Text</Text>
          <View style={newStyles.inputContainer}>
            <TextInput
              style={newStyles.textInput}
              placeholder="Enter text here"
              placeholderTextColor={colors.color4}
              multiline={true}
              value={note}
              onChangeText={(text) => setNote(text)}
            />
          </View>

          {/* Footer Buttons */}
          <View style={newStyles.footerRow}>
            <TouchableOpacity style={newStyles.cancelButton} onPress={onClosed}>
              <Text style={newStyles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={newStyles.setButton} onPress={setReminder}>
              <Text style={newStyles.setButtonText}>Set Reminder</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>

      <DatePicker
        modal
        open={open}
        date={date}
        minimumDate={new Date()}
        maximumDate={new Date('2030-12-31')}
        theme={'auto'}
        onConfirm={(date) => {
          setOpen(false);
          setDate(date);
          setActive('4'); // Set to custom state
        }}
        onCancel={() => {
          setOpen(false);
        }}
      />
    </Modal>
  );
};

export default ReminderModal;

const newStyles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_05,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    width: '90%',
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: fontSize.font20,
    fontFamily: fontType.NunitoBold,
    color: Colors.hex_333,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: fontSize.font16,
    color: Colors.hex_666,
    fontFamily: fontType.NunitoRegular,
    marginBottom: 10,
    marginTop: 5,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  timeButton: {
    width: '30%',
    aspectRatio: 1, // Makes it square
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  timeButtonActive: {
    backgroundColor: Colors.hex_333, // Dark grey/black
    borderColor: Colors.hex_333,
  },
  iconStyle: {
    width: 24,
    height: 24,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  timeText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.manrope,
  },
  textActive: {
    color: colors.white,
  },
  textInactive: {
    color: Colors.hex_666666,
  },
  customRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    borderRadius: 16, // Pill shape
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    backgroundColor: colors.white,
  },
  customText: {
    fontSize: fontSize.font16,
    color: Colors.hex_666666,
    fontFamily: fontType.manrope,
  },
  smallIcon: {
    width: 20,
    height: 20,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    borderRadius: 15,
    height: 60,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 25,
    backgroundColor: colors.white,
  },
  textInput: {
    flex: 1,
    fontSize: fontSize.font16,
    color: Colors.hex_666666,
    textAlignVertical: 'top', 
    fontFamily: fontType.manrope,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    marginRight: 10,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.hex_333,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  setButton: {
    flex: 1,
    marginLeft: 10,
    height: 50,
    borderRadius: 16,
    backgroundColor: Colors.hex_333,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontFamily: fontType.NunitoBold,
  },
  setButtonText: {
    fontSize: fontSize.font16,
    color: colors.white,
    fontFamily: fontType.NunitoBold,
  },
});