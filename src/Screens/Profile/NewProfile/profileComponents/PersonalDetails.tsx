import React, { ReactNode, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Platform,
} from 'react-native';
import CopyIcon from '../../../../Assets/icn/CopyIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

export interface DetailItem {
  id: string;
  icon?: ReactNode;
  label: string;
  value: any;
  copyable?: boolean;
  isAddress?: boolean;
  actionIcon?: ReactNode;
  actionType?: 'edit' | 'visit';
  onPress?: () => void;
}

export interface PersonalDetailsProps {
  title?: string;
  details: DetailItem[];
  editable?: boolean;
  onCopy?: (item: DetailItem) => void;
  onActionPress?: (item: DetailItem) => void;
  onChangeText?: (id: string, text: string) => void;
  setDropdownOpen?: (v: boolean) => void;
  style?: object;
}

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const getDisplayValue = (value: any, isAddress?: boolean) => {
  if (value === null || value === undefined) return '';
  
  const strVal = String(value);
  if (strVal === 'undefined' || strVal === 'null') return '';

  if (isAddress) {
    if (typeof value === 'object') {
      // Check all possible fields for the address string
      return value.address || value.cityName || value.formatted_address || '';
    }
    if (typeof value === 'string') return value;
  }
  
  return strVal;
};

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  title = 'Personal Details',
  details,
  editable = false,
  onCopy,
  onActionPress,
  onChangeText,
  setDropdownOpen,
  style,
}) => {

  const [localValues, setLocalValues] = useState<Record<string, string>>({});
  const [openBloodDropdown, setOpenBloodDropdown] = useState(false);

  useEffect(() => {
    const init: Record<string, string> = {};
    details.forEach(item => {
      init[item.id] = getDisplayValue(item.value, item.isAddress) || '-';
    });
    setLocalValues(init);
  }, [details]);

  const changeValue = (id: string, val: string) => {
    setLocalValues(prev => ({ ...prev, [id]: val }));
    onChangeText?.(id, val);
  };

  return (
    <View style={[styles.section, style]}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {details.map((item, index) => {
        
        return (
          <View
            key={item.id}
            style={[
              styles.detailRow,
              index === details.length - 1 && styles.lastRow,
            ]}
          >

            {/* LEFT */}
            <View style={styles.detailLeft}>
              {item.icon && <View style={styles.detailIcon}>{item.icon}</View>}
              <Text style={styles.detailLabel}>{item.label}</Text>
            </View>

            {/* RIGHT */}
            <View style={styles.detailRight}>

              {/* BLOOD DROPDOWN */}
              {editable && item.id === "bloodGroup" ? (
                <View style={{ flex: 1 }}>

                  <TouchableOpacity
                    style={styles.bloodDropdown}
                    onPress={() => {
                      setOpenBloodDropdown(val => {
                        setDropdownOpen?.(!val);
                        return !val;
                      });
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.bloodText}>
                      {localValues[item.id] === "-" ? "Select Blood Group" : localValues[item.id]}
                    </Text>
                  </TouchableOpacity>

                  {/* Dropdown Box:
                     - Relative positioning to push content down.
                     - No ScrollView.
                  */}
                  {openBloodDropdown && (
                    <View style={styles.dropdownBox}>
                      {bloodGroups.map(bg => (
                        <TouchableOpacity
                          key={bg}
                          style={styles.dropdownRow}
                          onPress={() => {
                            changeValue("bloodGroup", bg);
                            setOpenBloodDropdown(false);
                            setDropdownOpen?.(false);
                          }}
                        >
                          <Text style={styles.dropdownItem}>{bg}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}

                </View>

              ) : editable && item.isAddress ? (

                <TouchableOpacity
                  style={styles.selectCityBox}
                  onPress={() => onActionPress?.(item)}
                >
                  <Text style={styles.cityText}>
                    {localValues[item.id] === "-" ? "Select City" : localValues[item.id]}
                  </Text>
                </TouchableOpacity>

              ) : editable ? (

                <TextInput
                  style={[styles.input, { borderBottomWidth: 2, borderBottomColor: Colors.hex_1E90FF }]}
                  value={localValues[item.id] === '-' ? '' : localValues[item.id]}
                  onChangeText={v => changeValue(item.id, v)}
                />

              ) : (
               <TouchableOpacity 
                  disabled={!item.onPress || localValues[item.id] === '-'} 
                  onPress={item.onPress}
                  style={{flex: 1}} 
                >
                  <Text style={[
                      styles.detailValue, 
                      item.isAddress && styles.addressValue,
                      (item.onPress && localValues[item.id] !== '-') && styles.linkText 
                    ]}>
                    {localValues[item.id]} 
                  </Text>
                </TouchableOpacity>
              )}

              {!editable && item.copyable && (
                <TouchableOpacity onPress={() => onCopy?.(item)} style={styles.iconButton}>
                  <CopyIcon width={20} height={20} />
                </TouchableOpacity>
              )}

              {item.actionIcon && (
                <TouchableOpacity onPress={() => onActionPress?.(item)} style={styles.iconButton}>
                  {item.actionIcon}
                </TouchableOpacity>
              )}

            </View>
          </View>
        );
      })}
    </View>
  );
};

/* -------------------------------- STYLES ------------------------------*/
const styles = StyleSheet.create({
  section: { paddingHorizontal: 16, marginTop: 15 },
  sectionTitle: { fontSize: fontSize.font16, fontWeight: '500', color: Colors.hex_7A7A7A, marginBottom: 10 },

  // Changed alignItems to 'flex-start' to support expansion, 
  // but kept flex row to maintain side-by-side layout
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.hex_f0f0f0 },
  lastRow: { borderBottomWidth: 0 },

  // RESTORED: flex: 1 and layout
  // Added paddingTop: 4 to align label vertically with the text on the right (since we are using flex-start now)
  detailLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingTop: 4 },
  detailIcon: { width: 24, marginRight: 12 },
  detailLabel: { fontSize: fontSize.font14, color: Colors.hex_858585, fontWeight: '500' },

  // RESTORED: paddingLeft: 35 to maintain the original gap
  detailRight: { flexDirection: 'row', alignItems: 'flex-start', flex: 1, paddingLeft: 35 },
  detailValue: { fontSize: fontSize.font14, color: Colors.hex_3D3D3D, fontWeight: '600', paddingTop: 4 },

  /* BLOOD DROPDOWN */
  bloodDropdown: { borderBottomWidth: 2, borderBottomColor: Colors.hex_1E90FF, paddingVertical: 6, minWidth: 130 },
  bloodText: { fontSize: fontSize.font14, fontWeight: "600", color: Colors.hex_333 },

  dropdownBox: {
    marginTop: 10,
    width: '100%', 
    backgroundColor: Colors.hex_fff,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    // Relative positioning causes natural expansion
  },
  dropdownRow: { paddingVertical: 12, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: Colors.hex_f9f9f9 },
  dropdownItem: { fontSize: fontSize.font14, fontWeight: '600', color: Colors.hex_333 },

  selectCityBox: { paddingVertical: 6, paddingHorizontal: 10, minWidth: 120, borderBottomWidth: 2, borderBottomColor: Colors.hex_1E90FF },
  cityText: { fontSize: fontSize.font14, fontWeight: "600", color: Colors.hex_333 },

  input: { fontSize: fontSize.font14, fontWeight: '600', color: Colors.hex_333, paddingVertical: 4, minWidth: 120 },
  addressValue: { maxWidth: '100%', fontSize: fontSize.font13 },
  iconButton: { marginLeft: 8, padding: 6, borderRadius: 6 }
});

export default PersonalDetails;