import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image'; 
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

interface ContactCardProps {
  name: string;
  image?: string;
  subtitle?: string;
  onPress?: () => void;
}

// Optimization: React.memo prevents re-renders during scrolling
const ContactCard: React.FC<ContactCardProps> = React.memo(
  ({name, image, subtitle, onPress}) => {
    const dummyImg = 'https://cdn-icons-png.flaticon.com/512/847/847969.png';

    // --- Image Source Logic ---
    let source: any;

    if (image && image.length > 0) {
      if (image.startsWith('/data') || image.startsWith('/storage')) {
        source = {uri: `file://${image}`};
      } else if (image.startsWith('content://')) {
        source = {uri: image};
      } else if (image.startsWith('http')) {
        source = {uri: image};
      } else {
        source = {uri: dummyImg};
      }
    } else {
      source = {uri: dummyImg};
    }
    // --- End Image Source Logic ---

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.7}>
        
        <FastImage
          source={source}
          style={styles.avatar}
          resizeMode={FastImage.resizeMode.cover} 
        />
        
        <View style={{flex: 1}}>
          {/* Optimization: stabilizes layout */}
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  },
);

export default ContactCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
     height: hp(9),        
    // marginVertical: hp(1),
     paddingVertical: hp(0.8), 
  },
  avatar: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(3),
    marginRight: wp(4),
    backgroundColor: Colors.hex_f2f2f2,
  },
  name: {
    fontSize: hp(2),
    fontWeight: '600',
    color: Colors.hex_292929,
    fontFamily: fontType.Manrope,
    marginTop: -hp(0.3),
    paddingBottom: hp(0.4),
  },
  subtitle: {
    fontSize: hp(1.5),
    color: Colors.hex_3D3D3D,
    fontWeight: '400',
    fontFamily: fontType.Manrope,
  },
});