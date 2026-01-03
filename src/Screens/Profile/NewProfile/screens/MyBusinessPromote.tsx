import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import HeaderBack from '../components/HeaderBack';
import { useNavigation } from '@react-navigation/native';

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
  app: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 16, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 20 },
  statCard: {
    width: '90%',
    backgroundColor: '#fafafa',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  statNumber: { fontSize: 22, fontWeight: '700', color: '#333' },
  statLabel: { fontSize: 14, color: '#666', marginTop: 4 },
  button: {
    backgroundColor: '#333',
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 8,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '500' },
});
