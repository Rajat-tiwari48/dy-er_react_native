import React, { useContext } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { NotificationContext } from './NotificationContext';
import Colors from "../Theme/Colors";

const NotificationPopup = () => {
  const { notificationVisible, notificationMessage, hideNotification } = useContext(NotificationContext);

  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={notificationVisible}
      onRequestClose={hideNotification}
    >
      <View style={styles.container}>
        <View style={styles.notification}>
          <Text style={styles.message}>{notificationMessage}</Text>
          <TouchableOpacity onPress={hideNotification} style={styles.button}>
            <Text style={styles.buttonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.rgba_0_0_0_05,
  },
  notification: {
    width: 300,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  message: {
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.hex_2196F3,
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
  },
});

export default NotificationPopup;
