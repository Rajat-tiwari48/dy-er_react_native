import React, {useCallback, useRef, useState} from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics, url} from '../Theme';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import styles from './Styles';
import PopupContainer from './PopupContainer';
import {FlashList} from '@shopify/flash-list';
import {useSelector} from 'react-redux';
import ContactItem from './SavedContactListItem';
import {useNavigation} from '@react-navigation/native';
import mainStyle from '../Theme/Styles';
import {CustomImage} from '../Component';

import InputField from './InputField';
import { showMessage } from '../Utils';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import Colors from "../Theme/Colors";

const ReminderEditModal = (props: any) => {
  const {isOpen, onClosed, onPress,data} = props;
  // console.log("dataaa edit",JSON.stringify(data));
  
  const searchRef = useRef(null);
  const [note,setNote]=useState(data.eventData.callnote)
  const navigation: any = useNavigation();
  const [active,setActive]=useState('1')
  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)

  

  const setReminder=()=>{

    let finaldate=''
      if(active === "1"){
          const date2 = moment(date);
          finaldate  = date2.add(15, 'minutes').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
          console.log(finaldate);
      }else if(active ==="2"){
        const date2 = moment(date);
        finaldate  = date2.add(6, 'hours').format('YYYY-MM-DDTHH:mm:ss.SSSZ');
        console.log(finaldate);
      }else {
       finaldate = moment(date).format('YYYY-MM-DDTHH:mm:ss.SSSZ');
      }

    if(note.length === 0){  
      showMessage("Enter Something...")
    }else{
      onPress(note,finaldate)
    }


    // onClosed()
  }

  return (
    <Modal visible={isOpen} onRequestClose={onClosed} transparent={true}>
    <View style={styles.mainView}>
      <View style={stylesSheet.container}>
       
       <View style={{flexDirection:'row',marginTop:'15%',marginHorizontal:'15%',justifyContent:'space-between'}}>
       <Pressable style={stylesSheet.buttonView} 
       onPress={()=>{setActive('1')}}>
          <CustomImage
            source={Icons.mint}
            style={stylesSheet.statusImageWithStatus}
            tintColor={active==="1"?colors.white:colors.gray}
          />
          <Text style={[stylesSheet.myStatusText,{color:active==="1"?colors.white:colors.gray}]}>15 Min</Text>
        </Pressable>

        <Pressable style={stylesSheet.buttonView}
          onPress={()=>setActive('2')}>
          <CustomImage
            source={Icons.hour}
            style={stylesSheet.statusImageWithStatus}
            tintColor={active==="2"?colors.white:colors.gray}
          />
           <Text style={[stylesSheet.myStatusText,{color:active==="2"?colors.white:colors.gray}]}>6 hours</Text>
        </Pressable>


        <Pressable style={stylesSheet.buttonView}
           onPress={()=>setOpen(true)}>
          <CustomImage
            source={Icons.custom}
            style={stylesSheet.statusImageWithStatus}
            tintColor={active==="3"?colors.white:colors.gray}
          />
           <Text style={[stylesSheet.myStatusText,{color:active==="3"?colors.white:colors.gray}]}>Custom</Text>
        </Pressable>
       </View>
       
       <InputField
          label=""
          placeholder="Enter text here."
          placeholderTextColor={colors.color4}
          inputExtStyle={[stylesSheet.inputExt]}
          inputContainerExt={stylesSheet.inputContainerExt}
          keyboardType="text"
          value={note}
          returnKeyType="done"
          onChangeText={(text: string) =>setNote(text)}
        />
      
      <Text style={stylesSheet.setButton} onPress={()=>setReminder()}>Set</Text>

    </View>
    </View>
    <DatePicker
        modal
        open={open}
        date={date}
        minimumDate={date}
        maximumDate={new Date("2030-12-31")}
        theme={"auto"}
        onConfirm={(date) => {
          console.log("date",date);
          setOpen(false)
          setDate(date)
          setActive("3")
        }}
        onCancel={() => {
          setOpen(false)
        }}
      />
  </Modal>
  );
};
export default ReminderEditModal;
const stylesSheet = StyleSheet.create({

  container:{
    width: (matrics.screenWidth * 70) / 100,
    height: (matrics.screenHeight * 32) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    backgroundColor: colors.pureBlack,
  },
  inputExt: {
    fontSize: fontSize.font14,
    color:colors.white
   
  },
  setButton:{
    color: Colors.hex_f8f8f8,
    fontSize: fontSize.font20,
    fontFamily: fontType.NunitoBold,
    paddingHorizontal: (matrics.screenWidth * 5) / 100,
    paddingVertical: (matrics.screenWidth * 6) / 100,
    marginTop:'4%',
    alignSelf: 'center',
  },
  buttonView:{
    alignItems: 'center',
    marginRight: '5%'
  },
  
  inputContainerExt: {
    backgroundColor: colors.color6,
    borderRadius: (matrics.screenWidth * 3) / 100,
    marginHorizontal:'10%',
    marginTop:'10%'
   
  },
  statusImageWithStatus: {
    height: (matrics.screenWidth * 6) / 100,
    width: (matrics.screenWidth * 6) / 100,
    tintColor:colors.gray
  },
  myStatusText: {
    color: colors.gray,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
    marginTop:'15%'
  },
});
