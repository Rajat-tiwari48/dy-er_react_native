import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import CallerIcon from '../../../../Assets/icn/caller.svg';
import CopyIcon from '../../../../Assets/icn/CopyIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

export interface PhoneSectionProps {
  title?: string;
  phoneNumber: string;
  iconName?: string;
  onCopy?: (phoneNumber: string) => void;
  style?: object;
}

const PhoneSection: React.FC<PhoneSectionProps> = ({
  title = 'Phone',
  phoneNumber,
  // iconName = 'call-outline',
  onCopy,
  style,
}) => {
  const handleCopy = () => {
    onCopy?.(phoneNumber);
  };

  return (
    <View style={[styles.section, style]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.container}>
        <CallerIcon width={20} height={20} fill={Colors.hex_000} style={styles.icon} />
        <Text style={styles.phoneValue}>{phoneNumber}</Text>
        <TouchableOpacity onPress={handleCopy} style={styles.copyButton}>
          <CopyIcon width={20} height={20} fill={Colors.hex_000} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 4,
    marginTop: 15,
  },
  sectionTitle: {
    fontWeight: '500',
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    marginBottom: 10,
    fontFamily: fontType.Manrope,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.hex_fAfAfA,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.hex_f0f0f0,
    ...Platform.select({
      ios: {
        shadowColor: Colors.hex_000,
        shadowOpacity: 0.03,
        shadowRadius: 3,
        shadowOffset: {width: 0, height: 1},
      },
      // android: { elevation: 1 },
    }),
  },
  icon: {
    marginRight: 10,
  },
  phoneValue: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
    // flex: 1,
  },
  copyButton: {
    marginLeft: 10,
    padding: 1,
  },
});

export default PhoneSection;
