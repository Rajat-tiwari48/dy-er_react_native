import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

interface Props {
  title: string;
  icon?: ReactNode;      // Left Icon
  rightIcon?: ReactNode; // Right Icon (e.g., ArrowIcon)
  onPress?: () => void;
}

const SettingsItem: React.FC<Props> = ({ title, icon, rightIcon, onPress }) => {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        {icon && <View style={styles.detailIcon}>{icon}</View>}
        <Text style={styles.title}>{title}</Text>
      </View>
      
      {/* Render custom right icon if provided, else fallback to default chevron */}
      {rightIcon ? (
        <View style={styles.rightIcon}>{rightIcon}</View>
      ) : (
        <Icon name="chevron-right" size={20} color={Colors.hex_C7C7CC} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16, // Increased slightly for better touch area
    borderBottomWidth: 1,
    borderColor: Colors.hex_f0f0f0, // Very light grey divider
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: fontSize.font16,
    color: Colors.hex_1A1A1A, // Darker black for better readability
    fontWeight: '400',
    fontFamily: fontType.Nunito_Regular, // Assuming you use Nunito based on previous files
  },
  detailIcon: {
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default SettingsItem;