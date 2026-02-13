import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

interface Stat {
  icon: React.ReactNode;
  label: string;
  value: number;
}

interface ThisWeekStatsProps {
  stats: Stat[];
}

const ThisWeekStats: React.FC<ThisWeekStatsProps> = ({stats}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This Week’s Stats</Text>
      <View style={styles.grid}>
        {stats.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.leftSection}>
              <View style={styles.iconContainer}>{item.icon}</View>

              <Text style={styles.label}>{item.label}</Text>
            </View>
            <Text style={styles.value}>{item.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ThisWeekStats;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 5,
    marginBottom: 12,
  },
  title: {
    fontWeight: '500',
    color: Colors.hex_7A7A7A,
    marginBottom: 12,
    fontSize: fontSize.font16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: Colors.f5,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 80, // increased height for better spacing
  },
  leftSection: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  label: {
    fontSize: fontSize.font14,
    color: Colors.hex_3D3D3D,
    fontWeight: '600',
    marginTop: 6,
  },
  value: {
    fontSize: fontSize.font20,
    fontWeight: '600',
    color: Colors.hex_3D3D3D,
  },
  iconContainer: {
    marginBottom: 4,
  },
});
