import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import { NativeModules } from 'react-native';
import contactSync from '../Utils/contactSync';
import Colors from "../Theme/Colors";
import { fontSize } from "../Theme/Fonts";

const { ContactsModule } = NativeModules;

const ContactSyncDemo: React.FC = () => {
  const [contactName, setContactName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [syncStatus, setSyncStatus] = useState('Not Started');

  useEffect(() => {
    // Start contact sync when component mounts
    contactSync.startObserving();
    setSyncStatus('Observing');

    return () => {
      // Stop observing when component unmounts
      contactSync.stopObserving();
      setSyncStatus('Stopped');
    };
  }, []);

  const createContact = () => {
    if (!contactName.trim() || !phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter both name and phone number');
      return;
    }

    const phoneNumbers = [phoneNumber];
    const contactData = {
      firstName: contactName.split(' ')[0],
      lastName: contactName.split(' ')[1] || '',
      phoneNumber: phoneNumber,
    };

    ContactsModule.createContact(
      contactName,
      phoneNumbers,
      contactData,
      (success: string) => {
        Alert.alert('Success', success);
        setContactName('');
        setPhoneNumber('');
      },
      (error: string) => {
        Alert.alert('Error', error);
      }
    );
  };

  const syncContacts = async () => {
    setSyncStatus('Syncing...');
    try {
      await contactSync.syncContacts();
      setSyncStatus('Sync Complete');
    } catch (error) {
      setSyncStatus('Sync Failed');
      Alert.alert('Error', 'Failed to sync contacts');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact Sync Demo</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Sync Status: </Text>
        <Text style={styles.statusValue}>{syncStatus}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Create New Contact</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Contact Name"
          value={contactName}
          onChangeText={setContactName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />
        
        <TouchableOpacity style={styles.button} onPress={createContact}>
          <Text style={styles.buttonText}>Create Contact</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sync Operations</Text>
        
        <TouchableOpacity style={styles.button} onPress={syncContacts}>
          <Text style={styles.buttonText}>Manual Sync</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.infoText}>
          This demo shows bidirectional contact synchronization:
          {'\n\n'}
          • Create contacts in this app - they appear in Android contacts
          {'\n'}
          • Edit contacts in Android contacts - changes sync to this app
          {'\n'}
          • Delete contacts in either place - changes sync both ways
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.f5,
  },
  title: {
    fontSize: fontSize.font24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: Colors.hex_333,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    padding: 10,
    backgroundColor: Colors.hex_e8f4f8,
    borderRadius: 8,
  },
  statusLabel: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    color: Colors.hex_333,
  },
  statusValue: {
    fontSize: fontSize.font16,
    color: Colors.hex_007AFF,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: fontSize.font18,
    fontWeight: '600',
    marginBottom: 15,
    color: Colors.hex_333,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    fontSize: fontSize.font16,
  },
  button: {
    backgroundColor: Colors.hex_007AFF,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: fontSize.font16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: fontSize.font14,
    color: Colors.hex_666,
    lineHeight: 20,
  },
});

export default ContactSyncDemo; 