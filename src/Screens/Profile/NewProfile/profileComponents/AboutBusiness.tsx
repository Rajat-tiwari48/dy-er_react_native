import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface AboutBusinessProps {
  initialValue?: string;
  onSubmit?: (value: string) => void;
  onReset?: () => void;
}

const AboutBusiness: React.FC<AboutBusinessProps> = ({
  initialValue = '',
  onSubmit,
  onReset,
}) => {
  const [business, setBusiness] = useState(initialValue);

  const handleReset = () => {
    setBusiness('');
    onReset?.();
  };

  const handleSubmit = () => {
    console.log('Submitted value:', business);
    onSubmit?.(business);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>About Business</Text>

      <View style={styles.card}>
        <TextInput
          value={business}
          onChangeText={setBusiness}
          placeholder="Art & Entertainment Studio"
          placeholderTextColor="#888"
          style={styles.input}
          multiline
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AboutBusiness;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  card: {
    backgroundColor: '#f8f8f8',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 14,
    color: '#000',
    textAlignVertical: 'top',
    minHeight: 60,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  resetButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 6,
    backgroundColor: '#fff',
  },
  resetText: {
    color: '#000',
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: '#000',
    paddingVertical: 10,
    alignItems: 'center',
    marginLeft: 6,
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
  },
});
