import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { fontSize, fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

export interface CreateBusinessProfileProps {
  title: string;
  subtitle: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
}

const CreateBusinessProfile: React.FC<CreateBusinessProfileProps> = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={styles.content}>
        {/* Left Icon */}
        <View style={styles.leftIcon}>{leftIcon}</View>

        {/* Texts */}
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      {/* Right Icon */}
      {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
    </TouchableOpacity>
  );
};

export default CreateBusinessProfile;

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.hex_fafafa,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: Colors.hex_eee,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  leftIcon: {
    marginRight: 10,
  },
  rightIcon: {
    marginLeft: 10,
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
