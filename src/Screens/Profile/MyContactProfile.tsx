import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, TextInput, Platform } from 'react-native';
import {
  Button,
  CustomButton,
  CustomImage,
  InputField,
  PopupContainer,
  ProfileImage,
  TabView,
} from '../../Component';
import { Icons, Images, colors, matrics, url } from '../../Theme';
import styles from './Styles';
import { useDispatch, useSelector } from 'react-redux';
import {
    addFavourite,
  editProfile,
  updateLoaderStatus,
  updateSwitchProfile,
} from '../../Redux/Actions/UserAction';
import Contacts from 'react-native-contacts';
import { _createAlterLinks, _createLinks, getDisplayName, showMessage } from '../../Utils';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GET_USER_DETAIL_SUCCESS } from '../../Redux/Constants';
import ImageCropPicker from 'react-native-image-crop-picker';
import UpdateProfile from '../../Component/UpdateProfile';
import UserProfileTab from './UserProfileTabs/UserProfileTab';
import socket from '../../Utils/socket';


const MyContactProfile = (props: any) => {
  const { navigation } = props;
  const { data, timeline } = props.route.params;
  const dispatch = useDispatch();
  const [data2, setData2] = useState(data);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(true);
  const [username, setUsername] = useState(
    data?.firstName + ' ' + data?.lastName,
  );
  const [designation, setDesignation] = useState(data?.designation);
  const [company, setCompany] = useState(data?.company);
  const [indexCheck,setIndexCheck]=useState(false)
  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState(url.ImageURL + data?.profile);
  const userData = useSelector((state: any) => state.user.userData);
  const usernameRef: any = useRef(null);
  const tabsBussinesUser = ['Update', 'Profile'];

  useEffect(() => {
    setUsername(getDisplayName(data2));
    if (!socket.connected) socket.connect();
    dispatch({ type: GET_USER_DETAIL_SUCCESS, data: data });
  }, []);

  useEffect(() => {
    if (isEditable) usernameRef.current.focus();
  }, [isEditable]);

  const onClickEdit = () => {
    setEditable((prevState) => !prevState);
  };

  const openGallery = () => {
    if (!isEditable) return;
    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
    }).then((image) => {
      setProfile(image.path);
    });
  };

  const onSaveChanges = async (data: any) => {
      let formData = new FormData();
    const name = username.split(' ');
    formData.append('firstName', name[0]);
    formData.append('lastName', name[1] ? name[1] : '');
    formData.append('designation', designation);
    formData.append('company', company);
    formData.append('currentCity', JSON.stringify(data.currentCity));
    formData.append('homeCity', JSON.stringify(data.homeCity));
    formData.append('phoneNumber', data.phoneNumber);
    formData.append('alternateNumber', JSON.stringify(data?.alternateNumber));
    formData.append('emailId', data.emailId);
    formData.append('upiId', data.upiId);
    formData.append('bloodGroup', data.bloodGroup);
    if (profile !== url.ImageURL + data.profile) {
      let img: any = {
        name: 'checkkkkk.jpg',
        type: 'image/jpeg',
        uri: profile,
      };
      formData.append('profile', img);
    }
    console.log("data",JSON.stringify(data));
  //   // const name = username.split(' ');
  //   const firstName = name[0];
  //   const lastName = name[1] ? name[1] : '';

  //   let rawData = {
  //     firstName: firstName,
  //     lastName: lastName,
  //     designation: designation,
  //     company: company,
  //     currentCity: data.currentCity, // No need to stringify for JSON
  //     homeCity: data.homeCity, // No need to stringify for JSON
  //     phoneNumber: data.phoneNumber,
  //     alternateNumber: data.alternateNumber, // No need to stringify for JSON
  //     emailId: data.emailId,
  //     upiId: data.upiId,
  //     bloodGroup: data.bloodGroup,
  // };
    
  //   const linkobj = await _createAlterLinks(rawData)
    
  //   console.log("link alter",linkobj);
    
    dispatch(editProfile(formData));
    setEditable(false);
  };


 

  const handleTabChange = (index: any) => {
    setActiveIndex(index);
    if(index == 0){
      setEditable(false)
      setIndexCheck(false)
    }else{
      setIndexCheck(true)
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: colors.inputBg }}>
        <View style={{ backgroundColor: colors.color2, alignItems: 'flex-end' }}>
          <View style={styles.contactCard}>
            <CustomButton
              onPress={() =>
                !isEditable
                  ? navigation.navigate('ImageViewer', { data: profile })
                  : openGallery()
              }
            >
              <ProfileImage source={profile ? { uri: profile } : Images.dummy1} />
            </CustomButton>
            <Pressable style={styles.centerView}>
              <TextInput
                ref={usernameRef}
                style={styles.nameText}
                editable={isEditable}
                onChangeText={(text) => setUsername(text)}
                value={username}
              />
              {(designation || company) && (
                <Text
                  style={styles.designation1}
                  
                  onPress={() => (isEditable ? setOpen(true) : {})}
                >
                  {designation} in {company}
                </Text>
              )}
            </Pressable>
            {indexCheck && 
            <View style={styles.editOptionView}>
              {!isEditable && (
                <CustomButton onPress={onClickEdit}>
                  <CustomImage source={Icons.edit} style={styles.editIcon} />
                </CustomButton>
              )}
            </View>
            }
          </View>
          {!data.isBusinessUser ? (
                <Button
                  title="Upgrade to Business"
                  buttonExtStyle={styles.businessButton}
                  titleExtStyle={styles.saveTitle}
                  onPress={() => navigation.navigate('Welcome')}
                />
              ) : (
                <Button
                  title="Switch To Business Profile"
                  buttonExtStyle={[
                    styles.businessButton,
                    {width: (matrics.screenAverage * 27) / 100},
                  ]}
                  titleExtStyle={styles.saveTitle}
                  onPress={() => {
                    dispatch(updateSwitchProfile('business'));
                    navigation.replace('MyBusinessProfile', {
                      data: data,
                      comingFrom: 'profile',
                    });
                  }}
                />
              )}
        </View>
        <TabView
          tabNames={tabsBussinesUser}
          tabIndex={0}
          disableTabSwitching={isEditable}
          onTabChange={handleTabChange}
        >
          <UpdateProfile
            localData={data2}
            editable={isEditable}
            isSaved={isSaved}
            onSave={onSaveChanges}
            comingFrom="myContact"
          />
          <UserProfileTab
            localData={data2}
            editable={isEditable}
            onSave={onSaveChanges}
            isSaved={isSaved}
            comingFrom="myContact"
          />
        </TabView>
      </View>
      <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={styles.updateDetail}>Update Details</Text>
          <InputField
            // ref={desRef}
            label="Designation"
            placeholder="e.g. Teacher"
            onChangeText={(text: any) => setDesignation(text)}
            value={designation}
            // onSubmitEditing={()=>companyRef.current.focus()}
            // returnKeyType="next"
          />
          <InputField
            // ref={companyRef}
            label="Company/Organization"
            placeholder="e.g. Govt School, Pabra"
            value={company}
            onChangeText={(text: any) => setCompany(text)}
          />
          <Button
            title="Done"
            buttonExtStyle={styles.doneButton}
            onPress={() => setOpen(false)}
          />
        </View>
      </PopupContainer>
    </SafeAreaView>
  );
};

export default MyContactProfile;
