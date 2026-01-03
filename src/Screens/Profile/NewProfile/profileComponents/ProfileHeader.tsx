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
} from 'react-native';

export interface HeaderIconConfig {
  key: string;
  Icon: React.ComponentType<any>;
  onPress?: () => void;
  visible?: boolean;
}

export interface ProfileHeaderProps {
  avatarSource: ImageSourcePropType;
  name: string;
  subtitle: string;                         // <-- RECEIVING subtitle
  isEditing: boolean;

  onEditToggle: () => void;
  onSave: (data:{name:string, designation:string, company:string}) => void;

  onAvatarPress?: ()=>void;
  onNameChange?:(name:string)=>void;
  onDesignationChange?:(designation:string)=>void;
  onCompanyChange?:(company:string)=>void;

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
  onNameChange,
  onDesignationChange,
  onCompanyChange,
  icons = [],
}) => {

  // SPLIT subtitle into two values correctly
  const extract = subtitle.split(" at ");
  const [localDesignation, setLocalDesignation] = useState(extract[0] || "");
  const [localCompany, setLocalCompany] = useState(extract[1] || "");
  const [localName, setLocalName] = useState(name);

  useEffect(() => {
    setLocalName(name);
    setLocalDesignation(extract[0] || "");
    setLocalCompany(extract[1] || "");
  }, [name, subtitle]);

 const handleSave = () => {
    onSave({
      name: localName,
      designation: localDesignation,
      company: localCompany
    });
  };

  const handleIconPress = (item: HeaderIconConfig) => {
    if (item.key === 'edit') {
      isEditing ? handleSave() : onEditToggle();
    } else {
      item.onPress?.();
    }
  };


  return (
    <View style={styles.headerContainer}>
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
            <Image source={avatarSource} style={styles.avatarImage} />
          </View>
        </TouchableOpacity>
      </View>


      <View style={styles.headerTextArea}>

        {isEditing ? (
            <>
            <TextInput
              value={localName}
              onChangeText={(t)=>{ setLocalName(t); onNameChange?.(t); }}
              style={styles.nameInput}
            />

            <TextInput
              value={localDesignation}
              placeholder="Designation"
              onChangeText={(t)=>{ setLocalDesignation(t); onDesignationChange?.(t); }}
              style={styles.subtitleInput}
            />

            <TextInput
              value={localCompany}
              placeholder="Organization"
              onChangeText={(t)=>{ setLocalCompany(t); onCompanyChange?.(t); }}
              style={styles.subtitleInput}
            />
          </>
        ) : (
          <>
            <Text style={styles.name}>{name}</Text>

            {/* --- ONE LINE: Actor at Emma Studio --- */}
              {/* final single line display */}
            <Text style={styles.subtitle}>
              {localDesignation && localCompany
                ? `${localDesignation} at ${localCompany}`
                : localDesignation || localCompany || " "}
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
    backgroundColor: '#fff',
    paddingBottom: 20,
  },

  headerCover: {
    height: 90,
    backgroundColor: '#f5f5f5',
  },

  iconsRow: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 36 : 70,
    flexDirection: 'row',
    zIndex: 10,
  },

  iconBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 8,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: { elevation: 4 },
    }),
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
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
      },
      android: { elevation: 6 },
    }),
  },

  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 32,
  },

  headerTextArea: {
    marginTop: 50,
    paddingTop: 8,
    marginLeft: 20,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3D3D',
    marginBottom: 4,
    fontFamily: 'Manrope',
  },

  nameInput: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3D3D3D',
    borderBottomWidth: 2,
    borderBottomColor: '#1E90FF',
    marginBottom: 4,
    fontFamily: 'Manrope',
  },

  subtitle: {
    color: '#6A6A6A',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Manrope',
  },

  subtitleInput: {
    fontSize: 15,
    color: '#6A6A6A',
    borderBottomWidth: 2,
    borderBottomColor: '#1E90FF',
    fontWeight: '500',
    marginTop: 6
  },
});

export default ProfileHeader;
