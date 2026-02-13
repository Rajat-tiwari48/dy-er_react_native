import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
  ImageSourcePropType,
  StatusBar,
} from 'react-native';
import { fontSize, fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

export interface HeaderIconConfig {
  key: string;
  Icon: React.ComponentType<any>;
  onPress?: () => void;
  visible?: boolean;
}

export interface ProfileHeaderProps {
  avatarSource: ImageSourcePropType;
  name: string;
  subtitle: string;
  isEditing: boolean;

  onEditToggle: () => void;
  // Make onSave optional or keep as is, but we handle live updates mostly
  onSave?: (data: { name: string, designation: string, company: string }) => void;

  onAvatarPress?: () => void;

  // Change Handlers
  onNameChange?: (name: string) => void;
  onDesignationChange?: (designation: string) => void;
  onCompanyChange?: (company: string) => void;

  // New Props to fix Input issues
  namePlaceholder?: string;
  designationValue?: string;
  companyValue?: string;
  designationPlaceholder?: string;
  companyPlaceholder?: string;

  icons?: HeaderIconConfig[];
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  avatarSource,
  name,
  subtitle,
  isEditing,
  onEditToggle,
  onSave,
  onAvatarPress,

  // Handlers
  onNameChange,
  onDesignationChange,
  onCompanyChange,

  // Direct Values (Fixes 1-char bug)
  designationValue,
  companyValue,

  // Placeholders (Fixes blank space issue)
  namePlaceholder = "Enter Name",
  designationPlaceholder = "Designation",
  companyPlaceholder = "Company",

  icons = [],
}) => {

  // We rely on parent props for state to avoid synchronization bugs
  // But we fallback to splitting subtitle if direct values aren't passed (backward compatibility)
  const extract = subtitle ? subtitle.split(" at ") : ["", ""];

  // If isEditing, use designationValue passed from parent, else use the extracted or local fallback
  const displayDesignation = designationValue !== undefined ? designationValue : extract[0];
  const displayCompany = companyValue !== undefined ? companyValue : (extract[1] || "");

  const handleIconPress = (item: HeaderIconConfig) => {
    if (item.key === 'edit') {
      onEditToggle();
    } else {
      item.onPress?.();
    }
  };

  return (
    <View style={styles.headerContainer}>
      <StatusBar
        backgroundColor={Colors.f5}
        barStyle="dark-content"
        translucent={false}
      />
      <View style={styles.headerCover} />

      <View style={styles.iconsRow}>
        {icons.map((item) =>
          item.visible === false ? null : (
            <TouchableOpacity
              key={item.key}
              onPress={() => handleIconPress(item)}
              style={styles.iconBox}
            >
              {item.Icon && <item.Icon width={22} height={22} />}
            </TouchableOpacity>
          )
        )}
      </View>

      <View style={styles.avatarWrapper}>
        <TouchableOpacity
          activeOpacity={isEditing ? 0.8 : 1}
          onPress={isEditing ? onAvatarPress : undefined}
        >
          <View style={styles.avatarCircle}>
            {/* Added default image fallback in style or logic if source is null */}
            <Image source={avatarSource} style={styles.avatarImage} />
            {isEditing && (
              <View style={styles.editBadge}>
                {/* Optional: Small camera icon or plus icon could go here */}
                <Text style={{ color: Colors.hex_fff, fontSize: fontSize.font10 }}>+</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.headerTextArea}>
        {isEditing ? (
          <>
            {/* NAME INPUT */}
            <TextInput
              value={name}
              onChangeText={onNameChange}
              placeholder={namePlaceholder}
              placeholderTextColor={Colors.hex_999}
              style={styles.nameInput}
            />

            {/* DESIGNATION INPUT */}
            <TextInput
              value={displayDesignation}
              onChangeText={onDesignationChange}
              placeholder={designationPlaceholder}
              placeholderTextColor={Colors.hex_999}
              style={styles.subtitleInput}
            />

            {/* COMPANY INPUT */}
            <TextInput
              value={displayCompany}
              onChangeText={onCompanyChange}
              placeholder={companyPlaceholder}
              placeholderTextColor={Colors.hex_999}
              style={styles.subtitleInput}
            />
          </>
        ) : (
          <>
            {/* NAME DISPLAY */}
            <Text style={styles.name}>{name || namePlaceholder}</Text>

            {/* SUBTITLE DISPLAY */}
            <Text style={styles.subtitle}>
              {subtitle && subtitle.trim().length > 0 ? subtitle : "No details available"}
            </Text>
          </>
        )}
      </View>
    </View>
  );
};

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  headerContainer: {
    position: 'relative',
    backgroundColor: Colors.hex_fff,
    paddingBottom: 20,
  },
  headerCover: {
    height: 90,
    backgroundColor: Colors.f5,
  },
  iconsRow: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 36 : 70,
    flexDirection: 'row',
    zIndex: 10,
  },
  iconBox: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 16,
    padding: 8,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: Colors.f5,
    elevation: 4,
    shadowColor: Colors.hex_000,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  avatarWrapper: {
    position: 'absolute',
    left: 16,
    top: 48,
    zIndex: 5,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 32,
    backgroundColor: Colors.hex_fff,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.hex_fff,
    elevation: 6,
    shadowColor: Colors.hex_000,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 32,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.hex_000,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.hex_fff
  },
  headerTextArea: {
    marginTop: 50,
    paddingTop: 8,
    marginLeft: 20,
    marginRight: 20,
  },
  name: {
    fontSize: fontSize.font18,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    marginBottom: 4,
    fontFamily: fontType.Manrope,
  },
  nameInput: {
    fontSize: fontSize.font18,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_e0e0e0,
    marginBottom: 8,
    paddingVertical: 4,
    fontFamily: fontType.Manrope,
  },
  subtitle: {
    color: Colors.hex_6A6A6A,
    fontSize: fontSize.font15,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
  },
  subtitleInput: {
    fontSize: fontSize.font15,
    color: Colors.hex_333,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_e0e0e0,
    fontWeight: '500',
    marginTop: 6,
    paddingVertical: 4,
    fontFamily: fontType.Manrope,
  },
});

export default ProfileHeader;