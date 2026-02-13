import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
} from 'react-native';

import CallIcon from '../../../../Assets/icn/caller.svg';
import CopyIcon from '../../../../Assets/icn/CopyIcon.svg';
import StarIconFilled from '../../../../Assets/icn/StarIconFilled.svg';
import StarIcon from '../../../../Assets/icn/StarIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const normalizeForCompare = (num?: string) => {
  if (!num) return '';
  return num.replace(/[^0-9]/g, '').slice(-10);
};

export interface PhoneItem {
  id: string;
  number: string;
  isPrimary?: boolean;
}

interface PhoneListProps {
  title?: string;
  phones: PhoneItem[];
  defaultNumber?: string;
  editable?: boolean;
  onCopy?: (phone: PhoneItem) => void;
  onFavouritePress?: (phone: PhoneItem) => void;
  onChange?: (phones: PhoneItem[]) => void; // 🔥 SEND BACK TO PARENT
  showFavourite?: boolean;
}

const PhoneList: React.FC<PhoneListProps> = ({
  title = 'Phone',
  phones,
  defaultNumber,
  editable = false,
  onCopy,
  onFavouritePress,
  onChange,
   showFavourite = true, 
}) => {
  const [localPhones, setLocalPhones] = useState<PhoneItem[]>([]);
  const [newNumber, setNewNumber] = useState('');

  /** Sync from parent */
 useEffect(() => {
  const cleaned = phones.filter(p => p.number && p.number.trim() !== "");
  setLocalPhones(cleaned);
}, [phones]);

  /** Update phone number */
  const updateNumber = (id: string, text: string) => {
    const updated = localPhones.map(p =>
      p.id === id ? { ...p, number: text } : p
    );
    setLocalPhones(updated);
    onChange?.(updated);
  };

  /** Add new phone */
  const addNewNumber = () => {
    if (!newNumber.trim()) return;

    const updated = [
      ...localPhones,
      {
        id: Date.now().toString(),
        number: newNumber,
      },
    ];

    setLocalPhones(updated);
    setNewNumber('');
    onChange?.(updated);
  };

  const renderItem = ({ item }: { item: PhoneItem }) => (
    <View style={styles.phoneCard}>
      {/* LEFT */}
      <View style={styles.left}>
        <TouchableOpacity>
          <CallIcon width={18} height={18} />
        </TouchableOpacity>

        {editable ? (
          <TextInput
            value={item.number}
            onChangeText={text => updateNumber(item.id, text)}
            keyboardType="phone-pad"
            style={[
       styles.input,
       editable && { borderBottomColor: Colors.hex_1E90FF, borderBottomWidth: 2 }
    ]}
            placeholder="Enter number"
          />
        ) : (
          <Text style={styles.phoneText}>{item.number}</Text>
        )}

        {!editable && (
          <TouchableOpacity onPress={() => onCopy?.(item)}>
            <CopyIcon width={18} height={18} />
          </TouchableOpacity>
        )}
      </View>

      {/* ⭐ Favourite */}
   {showFavourite && (
  <TouchableOpacity
    onPress={() => onFavouritePress?.(item)}
    style={styles.starBox}
  >
    {normalizeForCompare(item.number) === normalizeForCompare(defaultNumber)
      ? <StarIconFilled width={20} height={20} />
      : <StarIcon width={20} height={20} />}
  </TouchableOpacity>
)}

    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <FlatList
        data={localPhones}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        scrollEnabled={false}
      />

      {/* ➕ ADD NEW NUMBER */}
      {editable && (
        <View style={[styles.phoneCard, styles.addBox]}>
          <TextInput
            value={newNumber}
            onChangeText={setNewNumber}
            placeholder="Add new number"
            keyboardType="phone-pad"
            style={styles.input}
            onSubmitEditing={addNewNumber}
          />

          <TouchableOpacity onPress={addNewNumber} style={styles.addBtn}>
            <Text style={{ fontSize: fontSize.font18, fontWeight: '600' }}>＋</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default PhoneList;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  title: {
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.Manrope,
    marginBottom: 10,
  },
  phoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.hex_f0f0f0,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  phoneText: {
    fontSize: fontSize.font15,
    color: Colors.hex_2E2E2E,
    fontWeight: '600',
    fontFamily: fontType.Manrope,
  },
  starBox: {
    backgroundColor: Colors.hex_F7F7F7,
    padding: 8,
    borderRadius: 12,
  },
  input: {
  fontSize: fontSize.font15,
  color: Colors.hex_2E2E2E,
  fontWeight: '600',
  fontFamily: fontType.Manrope,
  minWidth: 140,
  paddingVertical: 4,
  
},

addBox: {
  marginTop: 14,
  justifyContent: 'space-between',
},

addBtn: {
  backgroundColor: Colors.grayDark,
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 10,
},

});
