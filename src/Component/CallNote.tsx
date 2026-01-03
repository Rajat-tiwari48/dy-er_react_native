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

const CallNote = (props: any) => {
  const {isOpen, onClosed, onPress} = props;
  const searchRef = useRef(null);
  const [note,setNote]=useState('')
  const navigation: any = useNavigation();

  return (
    <PopupContainer isOpen={isOpen} onClosed={onClosed}>
      <View style={{alignItems: 'center', paddingTop: '5%'}}>
        <InputField
          label=""
          placeholder="Make Notes during your calls. You can save these notes for yourself or can send to your caller. It was never such easy to pass text information during calls."
          placeholderTextColor={colors.placeholder}
          multiline={true}
          mainExtStyle={{width: (matrics.screenWidth * 65) / 100}}
          inputExtStyle={[stylesSheet.inputExt]}
          inputContainerExt={stylesSheet.inputContainerExt}
          prefixTextExt={{fontSize: fontSize.font14}}
          keyboardType="text"
          returnKeyType="done"
         
          onChangeText={(text: string) =>setNote(text)}

        />
      </View>
      <View style={stylesSheet.buttonParentView}>
      <Pressable style={stylesSheet.buttonView} onPress={()=>onClosed()}>
          <CustomImage
            source={Icons.back}
            style={stylesSheet.statusImageWithStatus}
          />
          <Text style={stylesSheet.myStatusText}>back</Text>
        </Pressable>
        <View
          style={stylesSheet.rightButtonView}>
          <Pressable style={stylesSheet.buttonView}
                    onPress={()=>note.length>0?onPress(note,"save"):"Enter Something"}>
            <CustomImage
              source={Icons.save}
              style={stylesSheet.statusImageWithStatus}
            />
            <Text style={stylesSheet.myStatusText}>save</Text>
          </Pressable>

          <Pressable style={stylesSheet.buttonView} 
          onPress={()=>note.length>0?onPress(note,"send"):"Enter Something"}>
            <CustomImage
              source={Icons.send}
              style={stylesSheet.statusImageWithStatus}
            />
            <Text style={stylesSheet.myStatusText}>send</Text>
          </Pressable>
        </View>
      </View>
    </PopupContainer>
  );
};
export default CallNote;
const stylesSheet = StyleSheet.create({
  inputExt: {
    fontSize: fontSize.font14,
    height: (matrics.screenWidth * 70) / 100,
    paddingTop: 20,
    paddingBottom: 0,
    textAlignVertical: 'top',
    // backgroundColor: "red"
  },
  buttonView:{
    alignItems: 'center',
    marginRight: '5%'
  },
  buttonParentView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginHorizontal: '10%',
    marginTop: '5%',
  },
  rightButtonView:{
    flex: 1, justifyContent: 'flex-end', flexDirection: 'row'
  },
  inputContainerExt: {
    backgroundColor: colors.inputBgOpacity,
    borderRadius: (matrics.screenWidth * 5) / 100,
    paddingHorizontal: (matrics.screenWidth * 4) / 100,
    marginVertical: (matrics.screenWidth * 2) / 100,
  },

  statusImageView: {
    height: (matrics.screenWidth * 10) / 100,
    width: (matrics.screenWidth * 10) / 100,
    borderRadius: (matrics.screenWidth * 15) / 100,
    borderColor: colors.baseBlack,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: (matrics.screenWidth * 0.8) / 100,
    // marginVertical: matrics.screenWidth*2.5/100,
    // marginHorizontal: matrics.screenWidth*4/100,
  },
  statusImageWithStatus: {
    height: (matrics.screenWidth * 8) / 100,
    width: (matrics.screenWidth * 8) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
  },
  myStatusText: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoBold,
  },
});
