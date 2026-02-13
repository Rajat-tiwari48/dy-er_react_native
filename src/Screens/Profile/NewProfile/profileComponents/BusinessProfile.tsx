import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

export interface BusinessProfileProps {
  title: string;
  subtitle: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress: () => void;
  style?: object;
}

const BusinessProfile: React.FC<BusinessProfileProps> = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <View style={styles.content}>
        {/*  Left Icon */}
        {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}

        {/* Text content */}
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      {/* ✅ Right Icon */}
      {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
    </TouchableOpacity>
  );
};

export default BusinessProfile;

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.hex_fafafa,
    borderRadius: 24,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.hex_eee,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 10,
  },
  rightIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fontType.Manrope,
    fontSize: fontSize.font14,
    color: Colors.hex_3D3D3D,
    fontWeight: '600',
  },
  subtitle: {
    fontFamily: fontType.Manrope,
    fontSize: fontSize.font12,
    fontWeight: '500',
    color: Colors.hex_858585,
    marginTop: 2,
  },
});
