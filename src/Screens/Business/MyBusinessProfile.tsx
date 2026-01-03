import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import {
  BottomSheet,
  Button,
  CustomButton,
  CustomImage,
  InputField,
  PopupContainer,
  ProfileImage,
  ProfileTab,
  TabView,
  TimelineTab,
} from '../../Component';
import {Icons, Images, colors, fontType, matrics, url} from '../../Theme';
import styles from '../Profile/Styles';
import {useDispatch, useSelector} from 'react-redux';
import {
  addFavourite,
  editProfile,
  updateLoaderStatus,
  updateSwitchProfile,
  updateUserData,
} from '../../Redux/Actions/UserAction';
import Contacts from 'react-native-contacts';
import {SafeAreaView} from 'react-native-safe-area-context';
import {addContactToDB, checkContactInLocalDB} from '../../LocalDB/ContactDB';
import {GET_USER_DETAIL_SUCCESS, SET_CONTACTS} from '../../Redux/Constants';
import ImageCropPicker from 'react-native-image-crop-picker';
import Promote from '../../Component/Promote';
import UpdateProfile from '../../Component/UpdateProfile';
import BusinessProfileTab from '../../Component/BusinessProfileTab';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ClientList from '../../Component/ClientListTab';
import {ServicesData, showMessage} from '../../Utils';
import {callApiFormdata} from '../../Utils/ApiConfig';
import {CommonActions} from '@react-navigation/native';

interface business {
  name: string;
}

const MyBusinessProfile = (props: any) => {
  const {navigation} = props;
  const {data, comingFrom} = props.route.params;
  //

  const dispatch = useDispatch();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const contactData = useSelector((state: any) => state.deviceData.contactData);
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(true);
  const [username, setUsername] = useState(data?.businessUser.buisnessname);
  const [designation, setDesignation] = useState(data?.businessUser.speciality);
  const [category, setCategory] = useState(data?.businessUser.category);
  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState(
    url.ImageURL + data?.businessUser.profile,
  );
  const [tabIndex, setTabIndex] = useState(0);
  const [indexCheck, setIndexCheck] = useState(false);

  // const [isFavourite, setFavourite] = useState(data.isFavourite)

  const usernameRef: any = useRef(null);

  const tabsBussinesUser = ['Profile', 'Clients', 'Promote'];
  const tabsUser = ['Profile', 'Promote'];

  //

  useEffect(() => {
    dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});
    setSaved(checkContactInLocalDB(data));
  }, []);

  useEffect(() => {
    if (isEditable) {
      console.log('indexxxxxxxx');
      usernameRef.current.focus();
      setTabIndex(0);
    }
  }, [isEditable]);

  const onClickEdit = () => {
    console.log('edit cclick');

    setEditable(prevState => !prevState);
    setTabIndex(0); // Switch to the first tab when edit mode is enabled
  };

  // const onSaveContact = () => {
  //   dispatch(updateLoaderStatus(true))
  //   var newPerson = {
  //     phoneNumbers: [{
  //       label: 'mobile',
  //       number: profileDetail?.phoneNumber,
  //     }],
  //     familyName: profileDetail?.lastName,
  //     givenName: profileDetail?.firstName,
  //   }

  //   Contacts.addContact(newPerson)
  //     .then((contact) => {
  //       // console.log("contact", contact)
  //       showMessage("Contact Saved.")
  //       setSaved(true)

  //       // deleteAllRecords()

  //       let array = [{
  //         "firstName": profileDetail?.firstName,
  //         "lastName": profileDetail?.lastName,
  //         "phoneNumber": profileDetail?.phoneNumber,
  //         "alternateNumber": profileDetail?.alternateNumber,
  //         "userId": profileDetail?._id,
  //         "profile": profileDetail?.profile,
  //         "userStatus": "",
  //         "currentCity": profileDetail?.currentCity,
  //         "isAlreadyRegistered": true,
  //         "homeCity": profileDetail?.homeCity,
  //         "designation": profileDetail?.designation,
  //         "company": profileDetail?.company,
  //         "emailId": profileDetail?.emailId,
  //         "upiId": profileDetail?.upiId,
  //         "bloodGroup": profileDetail?.bloodGroup,
  //         "userQr": profileDetail?.userQr,
  //         "recordID": contact.recordID,
  //         "isFavourite": false
  //       }]

  //       const obj = addContactToDB(array)
  //       const sortedArray = [...contactData, obj].sort((a, b) => (a.firstName || "").localeCompare(b.firstName || ""))

  //       dispatch({ type: SET_CONTACTS, data: sortedArray })
  //       dispatch(updateLoaderStatus(false))
  //     })

  // }

  const openGallery = () => {
    // Alert.alert("Working")
    if (!isEditable) return;

    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
      // height: 500,
      // width: 500
    }).then(image => {
      //
      setProfile(image.path);
    });
  };

  const onSaveChanges = (dataa: any) => {
    let formData = new FormData();
    // console.log("dataaa",dataa);

    formData.append('buisnessname', username);
    formData.append('category', category);
    formData.append('speciality', designation);
    formData.append('description', dataa.speciality);
    formData.append('location', JSON.stringify(dataa.location));
    formData.append('officeContactNumber', dataa.officeContactNumber);
    formData.append('startTime', data?.businessUser.startTime);
    formData.append('endTime', data?.businessUser.endTime);
    formData.append('gstIn', dataa.gstIn);
    formData.append('officeEmailId', dataa.officeEmailId);
    formData.append('website', dataa.website);
    formData.append('accountNumber', dataa.accountNumber);
    formData.append('ifscCode', dataa.ifscCode);
    formData.append('upiId', dataa.upiId);
    formData.append('officeAddress', dataa.officeAddress);

    if (profile !== url.ImageURL + profileDetail.profile) {
      let img = {
        name: 'checkkkkk.jpg',
        type: 'image/jpeg',
        uri: profile,
      };

      formData.append('profile', img);
    }
    console.log("formdata=> ",JSON.stringify(formData));

    callApiFormdata('updateBusinessUser', 'POST', formData)
      .then(response => {
        // console.log("updateBusinessUser", JSON.stringify(response))
        if (response.status == 'success') {
          let userObj = data;
          userObj.businessUser = response.data;
          console.log('data', JSON.stringify(userObj));

          dispatch(updateUserData(userObj));
          AsyncStorage.setItem('userData', JSON.stringify(userObj));
          setEditable(false);
         
        } else {
          showMessage(JSON.stringify(response.message));
        }
        dispatch(updateLoaderStatus(false));
      })
      .catch(error => {
        dispatch(updateLoaderStatus(false));
        showMessage('Oops ' + JSON.stringify(error.message));
        console.log('error', JSON.stringify(error.response));
      });

    // dispatch(editProfile(formData))
    // setEditable(false)
  };

  const onSelect = (item: business) => {
    console.log('item', item);

    setOpen(false);
    setCategory(item.name);
  };

  const handleTabChange = (index: any) => {
    if (index == 0) {
      setIndexCheck(true);
    } else {
      setEditable(false);
      setIndexCheck(false);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={{flex: 1, backgroundColor: colors.inputBg}}>
        <View style={{backgroundColor: colors.color2, alignItems: 'flex-end'}}>
          <View style={styles.contactCard}>
            <CustomButton
              onPress={() =>
                !isEditable
                  ? navigation.navigate('ImageViewer', {data: profile})
                  : openGallery()
              }>
              <ProfileImage source={profile ? {uri: profile} : Images.dummy1} />
            </CustomButton>
            <Pressable
              style={styles.centerView}
              // onPress={() => navigation.navigate('ShortProfile')}
            >
              <TextInput
                ref={usernameRef}
                style={styles.nameText}
                editable={isEditable}
                onChangeText={text => setUsername(text)}
                value={username}
              />

              <TextInput
                style={[styles.designation1, {padding: 0}]}
                editable={isEditable}
                multiline={true}
                numberOfLines={2}
                onChangeText={text => setDesignation(text)}
                value={designation}
              />

              <Text
                style={[
                  styles.designation1,
                  {fontFamily: fontType.NunitoRegular, marginBottom: '7%'},
                ]}
                onPress={() => (isEditable ? setOpen(true) : {})}>
                Category{' '}
                <Text
                  style={styles.designation1}
                  onPress={() => (isEditable ? setOpen(true) : {})}>
                  {category}
                </Text>
              </Text>
            </Pressable>
            {indexCheck && (
              <View style={styles.editOptionView}>
                {!isEditable && (
                  <CustomButton onPress={onClickEdit}>
                    <CustomImage source={Icons.edit} style={styles.editIcon} />
                  </CustomButton>
                )}
              </View>
            )}
          </View>
          {comingFrom === 'profile' && (
            <>
              {!data.isBusinessUser ? (
                <Button
                  title="Upgrade to Business"
                  buttonExtStyle={styles.businessButton}
                  titleExtStyle={styles.saveTitle}
                  onPress={() => navigation.navigate('Welcome')}
                />
              ) : (
                <Button
                  title="Switch To Normal Profile"
                  buttonExtStyle={[
                    styles.businessButton,
                    {width: (matrics.screenAverage * 27) / 100},
                  ]}
                  titleExtStyle={styles.saveTitle}
                  onPress={() => {
                    // AsyncStorage.setItem("profile","user")
                    dispatch(updateSwitchProfile('user'));
                    navigation.replace('CompleteProfile', {
                      data: data,
                      userId: data.id,
                      comingFrom: 'myContact',
                      timeline: false,
                    });
                  }}
                />
              )}
            </>
          )}
        </View>

        <TabView
          tabNames={tabsBussinesUser}
          tabIndex={tabIndex}
          onTabChange={handleTabChange}
          disableTabSwitching={isEditable}>
          <BusinessProfileTab
            localData={data}
            keyboard={""}
            editable={isEditable}
            onSave={onSaveChanges}
            comingFrom={'MyBusinessProfile'}
          />

          <ClientList localData={data} comingFrom="BusinessProfile" />
          <Promote
            localData={data}
            editable={isEditable}
            onSave={onSaveChanges}
            comingFrom={comingFrom}
          />
        </TabView>
      </View>
      {/* <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={styles.updateDetail}>Update Details</Text>
            
            <InputField
              // ref={companyRef}
              type="picker"
              label="Category"
              openPicker={openPicker}
              value={company}
              // onChangeText={(text: any) => setCompany(text)}
            />
            <Button
              title="Done"
              buttonExtStyle={styles.doneButton}
              onPress={() => setOpen(false)}
            />
          </View>
        </PopupContainer> */}

      <BottomSheet
        isOpen={isOpen}
        data={ServicesData}
        onSelect={onSelect}
        onClosed={() => setOpen(false)}
      />
    </SafeAreaView>
  );
};

export default MyBusinessProfile;
