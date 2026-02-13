// import React, { useState } from 'react';
// import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import HeaderBack from '../components/HeaderBack';
// import ProfileHeader from '../profileComponents/ProfileHeader';
// import BusinessProfile from '../profileComponents/BusinessProfile';
// import { navigate } from '../../../../Navigation/NavigationService';
// import { DetailItem } from '../profileComponents/PersonalDetails';
// import ProfileSection from '../sections/ProfileSection';
// import PromoteSection from '../sections/PromoteSection';
// import ClientsSection from '../profileComponents/Clients';

// // ✅ SVG Icons
// import EmailIcon from '../../../../Assets/icn/EmailIcon.svg';
// import WebsiteIcon from '../../../../Assets/icn/WebsiteIcon.svg';
// import VisitIcon from '../../../../Assets/icn/VisitIcon.svg';
// import AddressIcon from '../../../../Assets/icn/AddressIcon.svg';
// import LocationIcon from '../../../../Assets/icn/LocationIcon.svg';
// import UPIcon from '../../../../Assets/icn/UpiIcon.svg';
// import BusinessToProfileIcon from '../../../../Assets/icn/BusinessToProflieIcon.svg';
// import GstIcon from '../../../../Assets/icn/GstIcon.svg';
// import EditMailIcon from '../../../../Assets/icn/EditMailIcon.svg';
// import HumanIcon from '../../../../Assets/icn/HumanBusinessProfileIcon.svg';
// import MyBusinessProfile from '../../../Business/MyBusinessProfile';

// const AVATAR_SOURCE = require('../../../../Assets/Images/dummy1.png');

// const MyBusinessProfile1: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<'Profile' | 'Clients' | 'Promote'>('Profile');

//   // ✅ Profile Header Data
//   const profileData = {
//     avatarSource: AVATAR_SOURCE,
//     initialName: 'Emma Studio',
//     subtitle: 'Arts & Entertainment',
//   };

//   // ✅ Business Profile Data
//   const businessProfileData = {
//     title: 'Peter Pastrana',
//     subtitle: 'Tap to switch to Personal Profile',
//     leftIcon: <HumanIcon width={24} height={24} />,
//     rightIcon: <BusinessToProfileIcon width={20} height={20} />,
//   };

//   // ✅ Phone Data
//   const phoneData = { phoneNumber: '+91 7123456789' };

//   // ✅ Personal Details Data
//   const personalDetailsData: DetailItem[] = [
//     {
//       id: 'Address',
//       icon: <AddressIcon width={20} height={20} />,
//       label: 'Address',
//       value: 'Bulandshahr, Uttar Pradesh, 203001, India',
//       copyable: false,
//       isAddress: true,
//     },
//     {
//       id: 'Location',
//       icon: <LocationIcon width={20} height={20} />,
//       label: 'Location',
//       value: 'Bulandshahr, Uttar Pradesh',
//       copyable: false,
//       isAddress: true,
//     },
//     {
//       id: 'upi',
//       icon: <UPIcon width={20} height={20} />,
//       label: 'UPI Id',
//       value: '0123456789@ybl',
//       copyable: true,
//     },
//     {
//       id: 'email',
//       icon: <EmailIcon width={20} height={20} />,
//       label: 'Email Id',
//       value: 'joe@joelectronics.in',
//       copyable: false,
//       actionIcon: <EditMailIcon width={20} height={20} />,
//       actionType: 'edit',
//     },
//     {
//       id: 'website',
//       icon: <WebsiteIcon width={20} height={20} />,
//       label: 'Website',
//       value: 'joelectronics.in',
//       actionIcon: <VisitIcon width={20} height={20} />,
//       actionType: 'visit',
//     },
//     {
//       id: 'gst',
//       icon: <GstIcon width={20} height={20} />,
//       label: 'GSTIN',
//       value: '8W873R87O23RYOW298',
//     },
//   ];

//   // ✅ Clients Data
//   const clientsData = [
//     { id: '1', name: 'John Doe', location: 'Delhi, India' },
//     { id: '2', name: 'Emma Watson', location: 'Mumbai, India' },
//     { id: '3', name: 'David Miller', location: 'Chennai, India' },
//     { id: '4', name: 'Sophia Khan', location: 'Pune, India' },
//   ];

//   // ✅ Navigation Handler
//   const handleBusinessProfile = () => {
//     navigate('MyProfileWithBusiness');
//   };

//   // ✅ Dynamic Tab Rendering
//   const renderTabContent = () => {
//     switch (activeTab) {
//       case 'Profile':
//         return (
//           <ProfileSection
//             aboutBusiness=""
//             phoneNumber={phoneData.phoneNumber}
//             details={personalDetailsData}
//             onAboutSubmit={(v) => console.log('About submitted:', v)}
//             onCopyPhone={(p) => console.log('Copied phone:', p)}
//             onCopyDetail={(d) => console.log('Copied detail:', d)}
//           />
//         );
//       case 'Clients':
//         return <ClientsSection clients={clientsData} />;
//       case 'Promote':
//         return <PromoteSection />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <HeaderBack title="My Business Profile" backgroundColor={Colors.f5}/>

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}>
//         {/* ✅ Profile Header */}
//         <ProfileHeader
//           avatarSource={profileData.avatarSource}
//           initialName={profileData.initialName}
//           subtitle={profileData.subtitle}
//         />

//         {/* ✅ Business Profile */}
//         <BusinessProfile
//           title={businessProfileData.title}
//           subtitle={businessProfileData.subtitle}
//           onPress={handleBusinessProfile}
//           leftIcon={businessProfileData.leftIcon}
//           rightIcon={businessProfileData.rightIcon}
//         />

//         {/* ✅ Tabs */}
//         <View style={styles.tabContainer}>
//           {['Profile', 'Clients', 'Promote'].map((tab) => (
//             <TouchableOpacity
//               key={tab}
//               style={[
//                 styles.tabButton,
//                 activeTab === tab && styles.activeTabButton,
//               ]}
//               onPress={() => setActiveTab(tab as 'Profile' | 'Clients' | 'Promote')}>
//               <Text
//                 style={[
//                   styles.tabText,
//                   activeTab === tab && styles.activeTabText,
//                 ]}>
//                 {tab}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* ✅ Dynamic Section */}
//         {renderTabContent()}
//       </ScrollView>
//     </View>
//   );
// };

// export default MyBusinessProfile;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.hex_fff,
//   },
//   scrollContent: {
//     paddingBottom: 40,
//   },
//   tabContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginVertical: 12,
//     borderBottomWidth: 1,
//     borderColor: Colors.hex_ededed,
//   },
//   tabButton: {
//     paddingVertical: 8,
//   },
//   tabText: {
//     fontSize: fontSize.font15,
//     fontWeight: '500',
//     color: Colors.hex_999999,
//     fontFamily: fontType.Manrope,
//   },
//   activeTabButton: {
//     borderBottomWidth: 2,
//     borderColor: Colors.hex_3D3D3D,
//   },
//   activeTabText: {
//     color: Colors.hex_3D3D3D,
//     fontWeight: '700',
//     fontFamily: fontType.Manrope,
//   },
// });

import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {CommonActions} from '@react-navigation/native';
import ImageCropPicker from 'react-native-image-crop-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- Redux Actions & Utils ---
import {
  updateLoaderStatus,
  updateSwitchProfile,
  updateUserData,
} from '../../../../Redux/Actions/UserAction';
import {GET_USER_DETAIL_SUCCESS} from '../../../../Redux/Constants';
import {checkContactInLocalDB} from '../../../../LocalDB/ContactDB';
import {ServicesData, showMessage} from '../../../../Utils';
import {callApiFormdata} from '../../../../Utils/ApiConfig';
import {Icons, Images, colors, fontType, matrics, url} from '../../../../Theme';

// --- Components ---
import {BottomSheet, CustomImage, TabView} from '../../../../Component';

// --- NEW Components ---
// import HeaderBack from './HeaderBack'; // Adjust path
// import ProfileHeader, { HeaderIconConfig } from './ProfileHeader'; // Adjust path
import BusinessProfileTab from '../sections/ProfileSection'; // Adjust path
import ClientListTab from '../sections/ClientSection'; // Adjust path
import Promote from '../sections/PromoteSection'; // Adjust path

// --- Icons (SVG or CustomImage wrapper) ---
import EditIcon from '../../../../Assets/icn/EditIcon.svg'; // Example: Replace with your actual SVG import
import ShareIcon from '../../../../Assets/icn/ShareIcon.svg';
import QrIcon from '../../../../Assets/icn/qr.svg';
import BusinessBagIcon from '../../../../Assets/icn/BusinessbagIcon.svg';
import BusinessIcon from '../../../../Assets/icn/BusinessToProflieIcon.svg';
import HumanIcon from '../../../../Assets/icn/HumanBusinessProfileIcon.svg';

import SwitchIcon from '../../../../Assets/icn/SwitchIcon.svg'; // Icon for switch button
import HeaderBack from '../components/HeaderBack';
import ProfileHeader from '../profileComponents/ProfileHeader';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";
// import { ScrollView } from 'react-native-gesture-handler';

interface business {
  name: string;
}

const MyBusinessProfile = (props: any) => {
  const {navigation} = props;
  const {data, comingFrom} = props.route.params;

  const dispatch = useDispatch();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);

  // State from original code
  const [isEditable, setEditable] = useState(false);
  const [isSaved, setSaved] = useState(true); // preserved logic

  // Mapped State for ProfileHeader
  const [username, setUsername] = useState(
    data?.businessUser.buisnessname || '',
  );
  const [speciality, setSpeciality] = useState(
    data?.businessUser.speciality || '',
  );
  const [category, setCategory] = useState(data?.businessUser.category || '');

  const [isOpen, setOpen] = useState(false); // BottomSheet for Category
  const [profile, setProfile] = useState(
    url.ImageURL + data?.businessUser.profile,
  );
  const [tabIndex, setTabIndex] = useState(0);

  // Tabs
  const tabsBussinesUser = ['Profile', 'Clients', 'Promote'];
  const screenHeight = Dimensions.get('window').height;

  useEffect(() => {
    dispatch({type: GET_USER_DETAIL_SUCCESS, data: data});
    setSaved(checkContactInLocalDB(data));
  }, []);

  useEffect(() => {
    if (profileDetail?.businessUser) {
      setUsername(profileDetail.businessUser.buisnessname || '');
      setSpeciality(profileDetail.businessUser.speciality || '');
      setCategory(profileDetail.businessUser.category || '');
      if (profileDetail.businessUser.profile) {
        setProfile(url.ImageURL + profileDetail.businessUser.profile);
      }
    }
  }, [profileDetail]);
  useEffect(() => {
    if (isEditable) {
      setTabIndex(0);
    }
  }, [isEditable]);

  // --- Handlers ---

  const onClickEdit = () => {
    setEditable(prevState => !prevState);
    setTabIndex(0);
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

  const onSaveChanges = (dataa: any) => {
    let formData = new FormData();

    // Use state values controlled by ProfileHeader
    formData.append('buisnessname', username);
    formData.append('category', category); // Preserved category logic
    formData.append('speciality', speciality); // Using speciality as "Designation"
    // "description" from child component or state?
    // The original code used dataa.speciality for description, let's keep it safe:
    formData.append('description', dataa.description || '');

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

    // console.log("formdata=> ",JSON.stringify(formData));

    callApiFormdata('updateBusinessUser', 'POST', formData)
      .then(response => {
        if (response.status == 'success') {
          let userObj = data;
          userObj.businessUser = response.data;
          dispatch(updateUserData(userObj));
          dispatch({type: GET_USER_DETAIL_SUCCESS, data: userObj});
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
      });
  };

  const onSelect = (item: business) => {
    setOpen(false);
    setCategory(item.name); // Updates the "Organization" field in ProfileHeader
  };

  const handleTabChange = (index: any) => {
    if (index !== 0) {
      setEditable(false);
    }
    setTabIndex(index);
  };

  // --- Switch Profile Logic ---
  const handleSwitchProfile = () => {
    if (!data.isBusinessUser) {
      // Upgrade flow
      navigation.navigate('Welcome');
    } else {
      // Switch to personal
      dispatch(updateSwitchProfile('user'));
      navigation.replace('CompleteProfile', {
        data: data,
        userId: data.id,
        comingFrom: 'myContact',
        timeline: false,
      });
    }
  };

  // --- Header Config ---
  const headerIcons: HeaderIconConfig[] = [
    {
      key: 'edit',
      Icon: EditIcon, // Or use <CustomImage source={Icons.edit} ... /> wrapper inside the component if prefered
      onPress: onClickEdit,
      visible: true,
    },
    {
      key: 'share',
      Icon: ShareIcon,
      onPress: shareContact => {
        /* Share logic */
      },
      visible: true,
    },
    {
      key: 'qr',
      Icon: QrIcon,
      onPress: () => navigation.navigate('ShortProfile', {index: '0'}),
      visible: true,
    },
  ];
  // --- Render Content Logic ---
  // When Editing: Wrap everything in a ScrollView to allow scrolling even with keyboard open
  // When Viewing: Use fixed View layout for TabView to work correctly

  const renderContent = () => {
    const CommonHeader = (
      <View onLayout={(e) => console.log('Header Height:', e.nativeEvent.layout.height)}>
        {/* Profile Header */}
        <ProfileHeader
          avatarSource={profile ? {uri: profile} : Images.dummy1}
          name={username}
          subtitle={`${speciality}${category ? ' at ' + category : ''}`}
          isEditing={isEditable}
          onEditToggle={onClickEdit}
          onSave={details => {
            setUsername(details.name);
            setSpeciality(details.designation);
          }}
          onAvatarPress={openGallery}
          onNameChange={setUsername}
          onDesignationChange={setSpeciality}
          onCompanyChange={text => {
            if (isEditable) setOpen(true);
          }}
          icons={headerIcons}
        />

        <View style={styles.businessWrapper}>
          <TouchableOpacity
            style={styles.businessCard}
            activeOpacity={0.85}
            onPress={handleSwitchProfile}>
            {/* LEFT ICON (BusinessBagIcon always visible here) */}
            <HumanIcon width={28} height={28} style={{marginRight: 10}} />

            <View style={{flex: 1}}>
              <Text
                style={[
                  styles.businessTitle,
                  {textDecorationLine: 'underline'}, // underline in both cases
                ]}>
                {data?.firstName} {data?.lastName}
              </Text>

              <Text style={styles.businessSubtitle}>
                Tap to switch to Personal Profile
              </Text>
            </View>

            <BusinessIcon width={24} height={24} />
          </TouchableOpacity>
        </View>
      </View>
    );
    const liveData =
      profileDetail && profileDetail.businessUser ? profileDetail : data;

    if (isEditable) {
      // ✅ EDIT MODE: Scrollable Container
      return (
        <ScrollView
          style={{flex: 1}}
          // contentContainerStyle={{paddingBottom: 40}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          contentContainerStyle={{flexGrow: 1}}
          stickyHeaderIndices={[1]}>
            
          
          <View> 
         {CommonHeader}
      </View>

          {/* In edit mode, we force focus on Business Profile section */}
          <BusinessProfileTab
            localData={liveData}
            keyboard={''}
            editable={true} // Always true here
            onSave={onSaveChanges}
            comingFrom={'MyBusinessProfile'}
          />
        </ScrollView>
      );
    } else {
      // ✅ VIEW MODE: Fixed Container (Standard Layout)
      return (
        <ScrollView
          style={{flex: 1}}
          // contentContainerStyle={{paddingBottom: 40}}
          // showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{flexGrow: 1}}
          stickyHeaderIndices={[1]}>
          <View>{CommonHeader}</View>

          <View style={{height: screenHeight}}>
            <TabView
              tabNames={tabsBussinesUser}
              tabIndex={tabIndex}
              onTabChange={handleTabChange}
              disableTabSwitching={isEditable}>
              <BusinessProfileTab
                localData={liveData}
                keyboard={''}
                editable={false}
                onSave={onSaveChanges}
                comingFrom={'MyBusinessProfile'}
                scrollEnabled={true}
              />

              <ClientListTab localData={data} comingFrom="BusinessProfile" />

              <Promote
                localData={data}
                editable={isEditable}
                onSave={onSaveChanges}
                comingFrom={comingFrom}
              />
            </TabView>
          </View>
        </ScrollView>
      );
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Colors.f5}}>
      <HeaderBack title="My Business Profile" />
      <View style={{flex: 1}}>{renderContent()}</View>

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

const styles = StyleSheet.create({
  // Switch Profile Card Styles
  // Switch Profile Styles (Matching Reference UI)
  businessTitle: {
    fontSize: fontSize.font15,
    fontFamily: fontType.manrope_semibold,
    color: Colors.hex_3D3D3D,
  },
  businessWrapper: {
    paddingHorizontal: 16,
    // marginTop: 1,
    backgroundColor: Colors.hex_fff,
  },
  businessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fafafa,
    // backgroundColor: Colors.hex_fff,
    padding: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.hex_f0f0f0,
    marginBottom: 16,
  },
  businessSubtitle: {
    fontSize: fontSize.font13,
    marginTop: 4,
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.manrope_regular,
  },
  switchWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 10,
    // backgroundColor: Colors.hex_fff,
  },
  switchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: Colors.hex_f9f9f9, // Light grey background like screenshot
    borderRadius: 30, // Pill shape
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    // borderColor: Colors.hex_f0f0f0,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.hex_fff, // White circle behind icon
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.grayDark,
  },

  switchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.hex_fff,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_eee,
  },
  switchName: {
    fontSize: fontSize.font14,
    fontWeight: '700',
    color: Colors.hex_333,
    fontFamily: fontType.Manrope,
  },

  switchIconRight: {
    marginLeft: 10,
  },
});
