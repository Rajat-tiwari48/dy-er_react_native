import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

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
        {icon && <Icon name={icon} size={18} color="#000" />}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor={value ? '#fff' : '#f4f3f4'}
        trackColor={{ false: '#ccc', true: '#34C759' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9f9f9',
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
    fontSize: 15,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
  },
});

export default SettingsToggleItem;
