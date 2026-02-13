import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HeaderBack from '../components/HeaderBack';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

const MyBusinessClients = () => {
  const navigation = useNavigation<any>();

  const clients = [
    { id: '1', name: 'Aman Verma', phone: '+91 8889997770' },
    { id: '2', name: 'Pooja Sharma', phone: '+91 9998887770' },
    { id: '3', name: 'Ravi Kumar', phone: '+91 7776665550' },
  ];

  return (
    <View style={styles.app}>
      <HeaderBack title="My Clients" />

      <FlatList
        data={clients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.phone}>{item.phone}</Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('MyBusinessProfile')}
      >
        <Text style={styles.addButtonText}>Back to Business</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MyBusinessClients;

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: Colors.hex_fff },
  list: { padding: 16 },
  card: {
    backgroundColor: Colors.hex_fafafa,
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.hex_eee,
  },
  name: { fontSize: fontSize.font16, fontWeight: '600', color: Colors.hex_333 },
  phone: { fontSize: fontSize.font14, color: Colors.hex_666, marginTop: 4 },
  addButton: {
    backgroundColor: Colors.hex_333,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: { color: Colors.hex_fff, fontSize: fontSize.font14, fontWeight: '500' },
});
