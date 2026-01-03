import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ClearCallHistoryScreen = ({ navigation }: any) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Clear Call History?</Text>
        <Text style={styles.subtitle}>
          Are you sure you want to clear call history?{"\n"}This can not be undone.
        </Text>

        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={[styles.btn, styles.cancelBtn]}
            onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>No, will do later.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.submitBtn]}
            // onPress={() => navigation.goBack()}>
            onPress={() => {console.log('Call History Cleared');}}>
            <Text style={styles.submitText}>Yes, clear!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ClearCallHistoryScreen;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '80%',
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 20,
    lineHeight: 18,
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelBtn: {
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
  },
  submitBtn: {
    backgroundColor: '#000',
  },
  cancelText: {
    color: '#000',
    fontWeight: '500',
  },
  submitText: {
    color: '#fff',
    fontWeight: '500',
  },
});
