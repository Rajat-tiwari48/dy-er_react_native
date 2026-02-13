import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import HeaderBack from '../components/HeaderBack';
// import ProfileHeader from '../profileComponents/ProfileHeader';
import CreateBusinessProfile from '../profileComponents/CreateBusinessProfile';
import WhatsHappeningToday from '../profileComponents/WhatsHappeningToday';
import Availability, { TimeValue } from '../profileComponents/Availability';
import PhoneSection from '../profileComponents/PhoneSection';
import PersonalDetails, { DetailItem } from '../profileComponents/PersonalDetails';
import { navigate } from '../../../../Navigation/NavigationService';
import ProfileHeader from '../profileComponents/ProfileHeader';
import EmailIcon from '../../../../Assets/icn/EmailIcon.svg'
import EditEmailIcon from '../../../../Assets/icn/EditMailIcon.svg'
import BloodGroup from '../../../../Assets/icn/BloodGroupIcon.svg'
import HomeCity from '../../../../Assets/icn/HomeIcon.svg'
import LivesIcon from '../../../../Assets/icn/LivesIcon.svg'
import UPIcon from '../../../../Assets/icn/UpiIcon.svg'
import BusinessIcon from '../../../../Assets/icn/BusinessToProflieIcon.svg'
import BusinessBagIcon from '../../../../Assets/icn/BusinessbagIcon.svg';
import Colors from "../../../../Theme/Colors";





const AVATAR_SOURCE = require('../../../../Assets/Images/photo1.png');

const MyProfileScreen: React.FC = () => {
  // Profile Header Data
  const profileData = {
    avatarSource: AVATAR_SOURCE,
    initialName: 'Peter Pastrana',
    subtitle: 'Actor at Emma Studio',
  };

  // Create Business Profile Data
  const businessProfileData = {
    title: 'Create Business Profile',
    subtitle: 'Tap to create a Business Profile',
    // icon: <BusinessIcon width={20} height={20} />
    leftIcon: <BusinessBagIcon width={24} height={24} />,
  rightIcon:<BusinessIcon width={20} height={20} />
  };

  // What's Happening Today Data
  const happeningData = {
    placeholder: 'Call for all electronics repairing. Available 24 x 7 in Hisar',
    initialValue: '',
  };

  // Availability Data
  const availabilityData = {
    statusOptions: ['In Office', 'Out of Station', 'Busy', 'In a Meeting'],
    initialStatus: 'Out of Station',
    initialTime: { hour: '07', minute: '07' },
  };

  // Phone Data
  const phoneData = {
    phoneNumber: '+91 7123456789',
  };

  // Personal Details Data
  const personalDetailsData: DetailItem[] = [
    {
      id: 'blood-group',
      icon: <BloodGroup width={20} height={20} />,
      label: 'Blood Group',
      value: 'A+',
      copyable: false,
    },
    {
      id: 'home-city',
      icon: <HomeCity width={20} height={20} />,
      label: 'Home City',
      value: 'Bulandshahr, Uttar Pradesh, 203001, India',
      copyable: false,
      isAddress: true,
    },
    {
      id: 'lives-in',
      icon: <LivesIcon width={20} height={20} />,
      label: 'Lives In',
      value: 'Bulandshahr, Uttar Pradesh',
      copyable: false,
      isAddress: true,
    },
    {
      id: 'email',
      icon: <EmailIcon width={20} height={20} />,
      label: 'Email Id',
      value: 'joe@joelectronics.in',
      copyable: false,
      actionIcon: <EditEmailIcon width={20} height={20} />,
    actionType: 'edit',
    },
    {
      id: 'upi',
      icon: <UPIcon width={20} height={20} />,
      label: 'UPI Id',
      value: '0123456789@ybl',
      copyable: true,
    },
  ];

  // Event Handlers
  const handleNameChange = (name: string) => {
    console.log('Name updated:', name);
  };

  const handleShare = () => {
    console.log('Share button clicked');
  };

  const handleQRCode = () => {
    console.log('QR Code button clicked');
  };

  const handleCreateBusiness = () => {
    navigate('CreateBusinessStep1');
  };

  const handleMiniStatusSubmit = (status: string) => {
    console.log('Mini status submitted:', status);
  };

  const handleMiniStatusReset = () => {
    console.log('Mini status reset');
  };

  const handleAvailabilityChange = (available: boolean) => {
    console.log('Availability changed:', available);
  };

  const handleStatusChange = (status: string) => {
    console.log('Status changed:', status);
  };

  const handleTimeChange = (time: TimeValue) => {
    console.log('Time changed:', time);
  };

  const handlePhoneCopy = (phoneNumber: string) => {
    console.log('Phone number copied:', phoneNumber);
  };

  const handleDetailCopy = (item: DetailItem) => {
    console.log(`${item.label} copied:`, item.value);
  };

  return (
    <View style={styles.container}>
      <HeaderBack title="My Profile" backgroundColor={Colors.f5} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <ProfileHeader
          avatarSource={profileData.avatarSource}
          initialName={profileData.initialName}
          subtitle={profileData.subtitle}
          onNameChange={handleNameChange}
          onShare={handleShare}
          onQRCode={handleQRCode}
        />

        {/* Create Business Profile */}
        <CreateBusinessProfile
          title={businessProfileData.title}
          subtitle={businessProfileData.subtitle}
          leftIcon={businessProfileData.leftIcon}   // ✅ Pass left icon
          rightIcon={businessProfileData.rightIcon} // ✅ Pass right icon
          onPress={handleCreateBusiness}
        />

        {/* What's Happening Today */}
        <WhatsHappeningToday
          placeholder={happeningData.placeholder}
          initialValue={happeningData.initialValue}
          onSubmit={handleMiniStatusSubmit}
          onReset={handleMiniStatusReset}
        />

        {/* Availability */}
        <Availability
          statusOptions={availabilityData.statusOptions}
          initialStatus={availabilityData.initialStatus}
          initialTime={availabilityData.initialTime}
          onAvailabilityChange={handleAvailabilityChange}
          onStatusChange={handleStatusChange}
          onTimeChange={handleTimeChange}
        />

        {/* Phone Section */}
        <PhoneSection
          phoneNumber={phoneData.phoneNumber}
          onCopy={handlePhoneCopy}
        />

        {/* Personal Details */}
        <PersonalDetails
          details={personalDetailsData}
          onCopy={handleDetailCopy}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.hex_fff,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});

export default MyProfileScreen;