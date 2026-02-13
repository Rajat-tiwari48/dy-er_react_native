import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  Platform,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import {
  Button,
  CustomButton,
  CustomImage,
  FocusAwareStatusBar,
  InputField,
  PopupContainer,
  ProfileImage,
  TabView,
} from '../../../../Component';
import { Icons, Images, colors, matrics, url } from '../../../../Theme';
import styles from './../../Styles';
import { useDispatch, useSelector } from 'react-redux';
import {
  addFavourite,
  editProfile,
  updateLoaderStatus,
  updateSwitchProfile,
} from '../../../../Redux/Actions/UserAction';
import Contacts from 'react-native-contacts';
import {
  _createAlterLinks,
  _createLinks,
  getDisplayName,
  showMessage,
} from '../../../../Utils';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GET_USER_DETAIL_SUCCESS } from '../../../../Redux/Constants';
import ImageCropPicker from 'react-native-image-crop-picker';
// import UpdateProfile from '../../../../Component/UpdateProfile';
import UserProfileTab from './myProfileComponent';
import socket from '../../../../Utils/socket';
import HeaderBack from '../components/HeaderBack';
import ProfileHeader from '../profileComponents/ProfileHeader';
import { TouchableOpacity } from 'react-native-gesture-handler';
import WhatsHappeningToday from '../profileComponents/WhatsHappeningToday';
import Availability from '../profileComponents/Availability';
import PhoneList from '../profileComponents/PhoneList';
import PersonalDetails from '../profileComponents/PersonalDetails';
import UpdateProfile from './availavityAndWhatshappingToday';

//Icons
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg';

import BusinessIcon from '../../../../Assets/icn/BusinessToProflieIcon.svg';
import BusinessBagIcon from '../../../../Assets/icn/BusinessbagIcon.svg';
import ShareIcon from '../../../../Assets/icn/ShareIcon.svg';
import EditIcon from '../../../../Assets/icn/EditIcon.svg';
import QRIcon from '../../../../Assets/icn/qr.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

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
  const [indexCheck, setIndexCheck] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [profile, setProfile] = useState(url.ImageURL + data?.profile);
  const [editedData, setEditedData] = useState<any>(data);

  const userData = useSelector((state: any) => state.user.userData);
  const usernameRef: any = useRef(null);
  const tabsBussinesUser = ['Update', 'Profile'];

  useEffect(() => {
    setUsername(getDisplayName(data2));
    if (!socket.connected) socket.connect();
    dispatch({ type: GET_USER_DETAIL_SUCCESS, data: data });
  }, []);

  useEffect(() => {
    if (isEditable && usernameRef.current) {
      usernameRef.current.focus();
    }
  }, [isEditable]);
  useEffect(() => {
    setEditedData(data);
  }, [data]);



  const onClickEdit = () => {
    setEditable(prevState => !prevState);
  };

  const openGallery = () => {
    if (!isEditable) return;
    ImageCropPicker.openPicker({
      mediaType: 'photo',
      cropping: true,
      freeStyleCropEnabled: true,
    }).then(image => {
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
    console.log('data', JSON.stringify(data));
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
  const shareContact = () => {
    navigation.navigate('SelectContact', { data: data, comingFrom: 'profile' });
  };

  const handleTabChange = (index: any) => {
    setActiveIndex(index);
    if (index == 0) {
      setEditable(false);
      setIndexCheck(false);
    } else {
      setIndexCheck(true);
    }
  };

  //   return (
  //     <SafeAreaView style={{ flex: 1 }}>
  //       <View style={{ flex: 1, backgroundColor: colors.inputBg }}>
  //         <View style={{ backgroundColor: colors.color2, alignItems: 'flex-end' }}>
  //           <View style={styles.contactCard}>
  //             <CustomButton
  //               onPress={() =>
  //                 !isEditable
  //                   ? navigation.navigate('ImageViewer', { data: profile })
  //                   : openGallery()
  //               }
  //             >
  //               <ProfileImage source={profile ? { uri: profile } : Images.dummy1} />
  //             </CustomButton>
  //             <Pressable style={styles.centerView}>
  //               <TextInput
  //                 ref={usernameRef}
  //                 style={styles.nameText}
  //                 editable={isEditable}
  //                 onChangeText={(text) => setUsername(text)}
  //                 value={username}
  //               />
  //               {(designation || company) && (
  //                 <Text
  //                   style={styles.designation1}

  //                   onPress={() => (isEditable ? setOpen(true) : {})}
  //                 >
  //                   {designation} in {company}
  //                 </Text>
  //               )}
  //             </Pressable>
  //             {indexCheck &&
  //             <View style={styles.editOptionView}>
  //               {!isEditable && (
  //                 <CustomButton onPress={onClickEdit}>
  //                   <CustomImage source={Icons.edit} style={styles.editIcon} />
  //                 </CustomButton>
  //               )}
  //             </View>
  //             }
  //           </View>
  //           {!data.isBusinessUser ? (
  //                 <Button
  //                   title="Upgrade to Business"
  //                   buttonExtStyle={styles.businessButton}
  //                   titleExtStyle={styles.saveTitle}
  //                   onPress={() => navigation.navigate('Welcome')}
  //                 />
  //               ) : (
  //                 <Button
  //                   title="Switch To Business Profile"
  //                   buttonExtStyle={[
  //                     styles.businessButton,
  //                     {width: (matrics.screenAverage * 27) / 100},
  //                   ]}
  //                   titleExtStyle={styles.saveTitle}
  //                   onPress={() => {
  //                     dispatch(updateSwitchProfile('business'));
  //                     navigation.replace('MyBusinessProfile', {
  //                       data: data,
  //                       comingFrom: 'profile',
  //                     });
  //                   }}
  //                 />
  //               )}
  //         </View>
  //         <TabView
  //           tabNames={tabsBussinesUser}
  //           tabIndex={0}
  //           disableTabSwitching={isEditable}
  //           onTabChange={handleTabChange}
  //         >
  //           <UpdateProfile
  //             localData={data2}
  //             editable={isEditable}
  //             isSaved={isSaved}
  //             onSave={onSaveChanges}
  //             comingFrom="myContact"
  //           />
  //           <UserProfileTab
  //             localData={data2}
  //             editable={isEditable}
  //             onSave={onSaveChanges}
  //             isSaved={isSaved}
  //             comingFrom="myContact"
  //           />
  //         </TabView>
  //       </View>
  //       <PopupContainer isOpen={isOpen} onClosed={() => setOpen(false)}>
  //         <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
  //           <Text style={styles.updateDetail}>Update Details</Text>
  //           <InputField
  //             // ref={desRef}
  //             label="Designation"
  //             placeholder="e.g. Teacher"
  //             onChangeText={(text: any) => setDesignation(text)}
  //             value={designation}
  //             // onSubmitEditing={()=>companyRef.current.focus()}
  //             // returnKeyType="next"
  //           />
  //           <InputField
  //             // ref={companyRef}
  //             label="Company/Organization"
  //             placeholder="e.g. Govt School, Pabra"
  //             value={company}
  //             onChangeText={(text: any) => setCompany(text)}
  //           />
  //           <Button
  //             title="Done"
  //             buttonExtStyle={styles.doneButton}
  //             onPress={() => setOpen(false)}
  //           />
  //         </View>
  //       </PopupContainer>
  //     </SafeAreaView>
  //   );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.f5 }}>
      <FocusAwareStatusBar
        backgroundColor={Colors.f5}
        barStyle="dark-content"
        translucent={false}
      />
      <View style={{ flex: 1, backgroundColor: Colors.hex_fff }}>
        {/* HEADER */}
        <HeaderBack title="My Profile" backgroundColor={Colors.f5} />

        <ScrollView showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          contentContainerStyle={{ paddingBottom: isEditable ? 100 : 20 }}>
          {/* PROFILE HEADER */}
          <ProfileHeader
            avatarSource={profile ? { uri: profile } : Images.dummy1}
            name={username}
            subtitle={
              designation && company
                ? `${designation} at ${company}`
                : designation || company || ' '
            }
            isEditing={isEditable}

            onEditToggle={() => setEditable(true)}
            onAvatarPress={openGallery}

            onNameChange={(val) => setUsername(val)}
            onDesignationChange={(val) => setDesignation(val)}
            onCompanyChange={(val) => setCompany(val)}

            onSave={() => {
              const finalData = {
                ...editedData,
                firstName: username.split(" ")[0],
                lastName: username.split(" ")[1] || "",
                designation,
                company,
              };
              setEditedData(finalData);
              setEditable(false);
              onSaveChanges(finalData);
            }}

            icons={[
              { key: 'edit', Icon: EditIcon },
              { key: 'share', Icon: ShareIcon, onPress: shareContact },
              {
                key: 'qr',
                Icon: QRIcon,
                onPress: () => navigation.navigate('ShortProfile', { index: '0' }),
              },
            ]}
          />


          {/* BUSINESS PROFILE CARD */}
          <View style={ui.businessWrapper}>
            <TouchableOpacity
              style={ui.businessCard}
              activeOpacity={0.85}
              onPress={() => {
                if (!data.isBusinessUser) {
                  navigation.navigate('Welcome');
                } else {
                  dispatch(updateSwitchProfile('business'));
                  navigation.replace('MyBusinessProfile', {
                    data: data,
                    comingFrom: 'profile',
                  });
                }
              }}
            >
              {/* LEFT ICON (BusinessBagIcon always visible here) */}
              <BusinessBagIcon width={28} height={28} style={{ marginRight: 10 }} />

              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    ui.businessTitle,
                    { textDecorationLine: 'underline' }  // underline in both cases
                  ]}
                >
                  {data.isBusinessUser
                    ? 'Switch to Business Profile'
                    : 'Create Business Profile'}
                </Text>

                <Text style={ui.businessSubtitle}>
                  {data.isBusinessUser
                    ? 'View and manage your business profile'
                    : 'Tap to create a Business Profile'}
                </Text>
              </View>

              {/* RIGHT ICON BASED ON CONDITION */}
              {data.isBusinessUser ? (
                <BusinessIcon width={28} height={28} />
              ) : (
                <View style={ui.plusRing}>
                  <CustomImage source={Icons.plus} style={{ width: 18, height: 18 }} />
                </View>
              )}
            </TouchableOpacity>
          </View>



          <UpdateProfile
            localData={editedData}
            editable={isEditable}
            onChange={(updatedFields: any) => {
              setEditedData((prev: any) => ({
                ...prev,
                ...updatedFields,
              }));
            }}
          />

          {isEditable && (
            <View style={ui.bottomSaveWrapper}>
              <TouchableOpacity
                style={ui.bottomSaveBtn}
                onPress={() => onSaveChanges(editedData)}>

                <Text style={ui.bottomSaveText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const ui = StyleSheet.create({
  businessWrapper: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  businessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fafafa,
    padding: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.hex_f0f0f0,
    marginBottom: 16,
  },
  plusRing: {
    width: 30,
    height: 30,
    borderRadius: 30,
    borderWidth: 1.8,
    borderColor: Colors.hex_3D3D3D,
    alignItems: 'center',
    justifyContent: 'center',
  },

  businessTitle: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_3D3D3D,
  },
  businessSubtitle: {
    fontSize: fontSize.font13,
    marginTop: 4,
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.manrope_regular,
  },




  bottomSaveWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.hex_fff,
    padding: 12,
    borderTopWidth: 1,
    borderColor: Colors.hex_E6E6E6,
  },

  bottomSaveBtn: {
    backgroundColor: Colors.hex_111,   // Change color if needed
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomSaveText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font16,
    fontWeight: '600',
    fontFamily: fontType.Manrope,
  },

});
export default MyContactProfile;
