import React ,{ ReactNode }from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface Props {
  title: string;
  icon?: ReactNode;
  onPress?: () => void;
}

const SettingsItem: React.FC<Props> = ({ title, icon, onPress }) => {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={styles.left}>
        {/* <Icon name={icon} size={18} color="#000" /> */}
        {icon && <View style={styles.detailIcon}>{icon}</View>}
        <Text style={styles.title}>{title}</Text>
      </View>
      <Icon name="chevron-right" size={18} color="#aaa" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 0.4,
    borderColor: '#ddd',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 15,
    color: '#222',
  },
  detailIcon:{
    width:18,
    height:18,
  }
});

export default SettingsItem;
