import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

interface Props {
  title: string;
  subtitle?: string;
  icon?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

const SettingsToggleItem: React.FC<Props> = ({
  title,
  subtitle,
  icon,
  value,
  onValueChange,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {icon && <Icon name={icon} size={18} color={Colors.hex_000} />}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor={value ? Colors.hex_fff : Colors.hex_f4f3f4}
        trackColor={{ false: Colors.hex_ccc, true: Colors.hex_34C759 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.hex_f9f9f9,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: fontSize.font15,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: fontSize.font12,
    color: Colors.hex_666,
  },
});

export default SettingsToggleItem;
