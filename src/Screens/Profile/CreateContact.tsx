import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  Platform,
  TouchableOpacity,
  NativeModules,
} from 'react-native';
import {
  Button,
  CustomButton,
  CustomImage,
  InputField,
  PopupContainer,
  ProfileImage,
  TabView,
} from '../../Component';
import {Icons, Images, colors, matrics, url} from '../../Theme';
import FocusAwareStatusBar from '../../Component/FocusAwareStatusBar';
import styles from './Styles';
import styles2 from './UserProfileTabs/styles';
import {useDispatch, useSelector} from 'react-redux';
import {editProfile, updateLoaderStatus} from '../../Redux/Actions/UserAction';
import Contacts from 'react-native-contacts';
import {
  _createAlterLinks,
  _createLinks,
  getDisplayName,
  showMessage,
} from '../../Utils';
import {SafeAreaView} from 'react-native-safe-area-context';
import ImageCropPicker from 'react-native-image-crop-picker';
import GroupsView from './UserProfileTabs/GroupsView';
import { SET_CONTACTS } from '../../Redux/Constants';
import { useNavigation } from '@react-navigation/native';

const CreateContact = (props: any) => {
  
  const navigation: any = useNavigation();
  console.log("props",JSON.stringify(props));
  const contactData = useSelector((state: any) => state.deviceData.contactData);

  console.log("props",props.route.params.data);
  
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState('');
  const userData = useSelector((state: any) => state.user.userData);
  const usernameRef: any = useRef(null);
  const [phoneNumber, setPhoneNumber] = useState(props.route.params.data);
  const groups = useSelector((state: any) => state.deviceData.groups);
  const [dataArray, setState] = useState(groups);
  const [phoneNumber2, setPhoneNumber2] = useState('');
  const dispatch = useDispatch();

  const openGallery = () => {
    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
    }).then(image => {
      setProfile(image.path);
    });
  };

  const onSaveContact = () => {
    // console.log("userData.dial_code+",JSON.stringify(userData));
    
    if(username.length == 0){
      showMessage("Enter Name")
    }else if(phoneNumber.length == 0){
      showMessage("Enter Mobile Number")
    }else {

   
    let array2=[]
    array2.push(phoneNumber)
    if(phoneNumber2.length>0)
    array2.push(phoneNumber2=="" ? "" : phoneNumber2)
    const name = username.split(' ');

  
  const newContact = {
        firstName: name[0],
        lastName: name[1] || '',
        phoneNumber: phoneNumber,
        alternateNumber: array2,
        userId: '',
        profile: '',
        userStatus: '',
        currentCity: '',
        isAlreadyRegistered: false,
        homeCity: '',
        designation: '',
        company: '',
        emailId: '',
        upiId: '',
        bloodGroup: '',
        userQr: '',
        // recordID: contact.recordID,
        isFavourite: false,
        isBuniness: false,
        profileType: 1,  
        type:'',  
        defaultNumber:phoneNumber ,  
        groups:dataArray
  };



  console.log("newContact",JSON.stringify(newContact));
  
  updateContact(username, array2,newContact).then(response => {
    console.log('response', response);

    // Ensure Redux updates properly
    const updatedContacts = [...contactData, newContact].sort((a, b) =>
      (a.firstName || '').localeCompare(b.firstName || ''),
    );

    // console.log("updatedContacts",JSON.stringify(updatedContacts));
    
    dispatch({ type: SET_CONTACTS, data: updatedContacts });

    // Hide loader and navigate
    dispatch(updateLoaderStatus(false));
    navigation.goBack();
    showMessage('Contact Created.');
  }).catch(error => {
    console.error('Error updating contact:', error);
    showMessage('Failed to create contact.');
  });
    }



  };

  const updateContact = async (
   
    newDisplayName: string,
    phoneNumbers: any,
    newContact:any
  ) => {
    console.log("newDisplayName",newDisplayName);
    
    try {
      const response = await new Promise((resolve, reject) => {
        NativeModules.CallModule.createContact(
          newDisplayName,
          phoneNumbers,
          newContact,
          (successMessage: any) => resolve(successMessage),
          (errorMessage: any) => reject(errorMessage),
        );
      });
      console.log("new Contact added response"+response); // Contact updated successfully
    } catch (error) {
      console.error(error); // Handle the error
    }
  };


  const onPress = (item: any, main_index: any) => {

    // alert("HELLO");
    let arr1 = [...dataArray];
    arr1[main_index].isSelected = arr1[main_index].isSelected ? false : true;
    setState(arr1);
    // let payload = {groups: arr1, contactItem: localData};
    // console.log("pqyloqd",JSON.stringify(payload));
    
    // onSaveGroup(payload)
    // dispatch(updateGroupByContact(payload));
  };


  return (
    <SafeAreaView style={{flex: 1}}>
      <FocusAwareStatusBar backgroundColor={colors.color2} barStyle="light-content" />
      <View style={{flex: 1, backgroundColor: colors.inputBg}}>
        <View style={{backgroundColor: colors.color2, alignItems: 'flex-end'}}>
          <View style={styles.contactCard}>
            <CustomButton onPress={() => openGallery()}>
              <ProfileImage source={profile ? {uri: profile} : Images.dummy1} />
            </CustomButton>
            <Pressable style={styles.centerView}>
              <TextInput
                ref={usernameRef}
                style={styles.nameText}
                placeholder="Enter Name"
                onChangeText={text => setUsername(text)}
                value={username}
              />
            </Pressable>
            <Button
                    title={'+ Save'}
                    buttonExtStyle={styles.saveButton}
                    titleExtStyle={styles.saveTitle}
                    onPress={onSaveContact} 
                  />
          </View>
          
        </View>
        <View style={styles2.mobileNumberViewParent}>
          <View
            style={[
              styles2.mobileNumberView,
              {paddingTop: '2%',paddingBottom:'2%' },
            ]}>
            <View style={[styles2.mobileNumberSubView]}>
              <TouchableOpacity
                style={styles2.mobileView}
                onPress={() => setPhoneNumber(phoneNumber)}>
                <CustomImage
                  source={Icons.callIcon}
                  style={styles2.callIcon}
                  tintColor={colors.pureBlack}
                />
                <TextInput
                  style={styles2.mobileText}
                  editable={true}
                  keyboardType="number-pad"
                  placeholder="Enter Mobile Number"
                  onChangeText={text => {
                    setPhoneNumber(text);
                  }}
                  value={phoneNumber}
                />
              </TouchableOpacity>
            </View>
            {/* First Phone Number */}
            <View style={styles2.mobileNumberSubView}>
              <View style={styles2.mobileView}>
                <CustomImage
                  source={Icons.callIcon}
                  style={styles2.callIcon}
                  tintColor={colors.pureBlack}
                />
                <TextInput
                  style={styles2.mobileText}
                  editable={true}
                  placeholder="Enter Mobile Number"
                  keyboardType="number-pad"
                  onChangeText={text => {
                    setPhoneNumber2(text);
                  }}
                  value={phoneNumber2}
                />
              </View>
            </View>
          </View>
         
      <Text style={styles.heading}>Groups</Text>
      <View style={[styles.groupContainer]}>
        {dataArray.map((item:any, index:any) => {
          return (
            <Pressable
              style={[
                styles.groupItem,
                {backgroundColor: item.isSelected ? colors.baseBlack : 'white'},
              ]}
              onPress={() => onPress(item, index)}>
              <Text
                style={[
                  styles.groupLabel,
                  {color: item.isSelected ? 'white' : colors.lightBlack},
                ]}>
                {item.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreateContact;
