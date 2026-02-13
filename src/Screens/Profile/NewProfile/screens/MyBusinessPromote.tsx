import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import HeaderBack from '../components/HeaderBack';
import { useNavigation } from '@react-navigation/native';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

const MyBusinessPromote = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.app}>
      <HeaderBack title="Promote Business" />

      <View style={styles.container}>
        <Text style={styles.title}>Promotion Stats</Text>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>1.2K</Text>
          <Text style={styles.statLabel}>Views</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>480</Text>
          <Text style={styles.statLabel}>Leads</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('MyBusinessProfile')}
        >
          <Text style={styles.buttonText}>Back to Business</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MyBusinessPromote;

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: Colors.hex_fff },
  container: { padding: 16, alignItems: 'center' },
  title: { fontSize: fontSize.font18, fontWeight: '600', color: Colors.hex_333, marginBottom: 20 },
  statCard: {
    width: '90%',
    backgroundColor: Colors.hex_fafafa,
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_eee,
  },
  statNumber: { fontSize: fontSize.font22, fontWeight: '700', color: Colors.hex_333 },
  statLabel: { fontSize: fontSize.font14, color: Colors.hex_666, marginTop: 4 },
  button: {
    backgroundColor: Colors.hex_333,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 8,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: { color: Colors.hex_fff, fontSize: fontSize.font14, fontWeight: '500' },
});
