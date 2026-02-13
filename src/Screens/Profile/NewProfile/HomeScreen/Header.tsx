import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import QRIcon from '../../../../Assets/icn/qr.svg';
import FilterIcon from '../../../../Assets/icn/filter.svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

interface HeaderProps {
  name: string;
  status: string;
  profilePic: string;
}

const Header: React.FC<HeaderProps> = ({name, status, profilePic}) => {
  const navigation = useNavigation<any>();

  // Show first name if full name is long
  const nameSplit = (name || '').split(' ');
  const fallbackImage = require('../../../../Assets/Images/photo1.png');

  return (
    <View style={styles.header}>
      {/* Left section - profile info */}
      <View style={styles.userInfo}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MyProfileScreen2')}>
          <Image
            source={profilePic ? {uri: profilePic} : fallbackImage}
            style={styles.profile}
          />
        </TouchableOpacity>

        <View>
          <Text style={styles.userName} numberOfLines={1}>
            {name}
          </Text>
          <TouchableOpacity>
            <Text style={styles.userSubtitle} numberOfLines={1}>
              {status}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Right section - icons */}
      <View style={styles.headerIcons}>
        <TouchableOpacity
          onPress={() => navigation.navigate('ScanScreen')}
          style={styles.iconWrapper}>
          <QRIcon width={24} height={24} fill={Colors.f5} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Settings')}
          style={[styles.iconWrapper, {marginLeft: wp('2.5%')}]}>
          <FilterIcon width={24} height={24} fill={Colors.f5} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('2%'),
    marginBottom: hp('2%'),
    paddingHorizontal: wp('0.8%'),
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profile: {
    width: wp('13%'),
    height: wp('13%'),
    borderRadius: wp('5%'),
    marginRight: wp('3%'),
  },
  userName: {
    fontFamily: fontType.Manrope,
    fontWeight: '700',
    fontSize: hp('2.3%'),
    color: Colors.hex_3D3D3D,
    letterSpacing: -0.3,
  },
  userSubtitle: {
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D,
    fontSize: hp('1.7%'),
    fontWeight: '400',
    marginTop: hp('0.3%'),
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: Colors.f5,
    borderRadius: wp('5%'),
    padding: hp('1.1%'),
    alignItems: 'center',
    justifyContent: 'center',
    width: wp('11%'),
    height: wp('11%'),
  },
});
