import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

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
    backgroundColor: Colors.rgba_0_0_0_06,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: Colors.hex_fff,
    borderRadius: 16,
    width: '80%',
    padding: 20,
  },
  title: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: fontSize.font13,
    color: Colors.hex_555,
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
    borderColor: Colors.hex_000,
    backgroundColor: Colors.hex_fff,
  },
  submitBtn: {
    backgroundColor: Colors.hex_000,
  },
  cancelText: {
    color: Colors.hex_000,
    fontWeight: '500',
  },
  submitText: {
    color: Colors.hex_fff,
    fontWeight: '500',
  },
});
