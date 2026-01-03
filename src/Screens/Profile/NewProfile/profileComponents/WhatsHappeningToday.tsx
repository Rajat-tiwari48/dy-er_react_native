import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import InfoIcon from '../../../../Assets/icn/InfoIcon.svg';

export interface WhatsHappeningTodayProps {
  title?: string;
  infoText?: string;
  placeholder: string;
  initialValue?: string;
  onSubmit: (value: string) => void;
  onReset?: () => void;
  showInfoBox?: boolean;
}

const WhatsHappeningToday: React.FC<WhatsHappeningTodayProps> = ({
  title = "What's Happening Today?",
  infoText = "Just before calling you, let your friends see the most dynamic updates about what's happening. We call it 'The Mini Status!'",
  placeholder,
  initialValue = '',
  onSubmit,
  onReset,
  showInfoBox = true,
}) => {
  const [status, setStatus] = useState(initialValue);

  const handleReset = () => {
    setStatus('');
    onReset?.();
  };

  const handleSubmit = () => {
    onSubmit(status);
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.container}>
        {showInfoBox && (
          <View style={styles.infoBox}>
            <InfoIcon width={20} height={20} fill="#000" />

            <Text style={styles.infoText}>{infoText}</Text>
          </View>
        )}

        <TextInput
          placeholder={placeholder}
          style={styles.input}
          multiline
          placeholderTextColor="#999"
          value={status}
          onChangeText={setStatus}
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={handleReset}
            activeOpacity={0.8}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            activeOpacity={0.8}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 4,
    marginTop: 25,
  },
  sectionTitle: {
    fontWeight: '500',
    fontSize: 16,
    color: '#7A7A7A',
    marginBottom: 10,
  },
  container: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ececec',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 5,
    marginBottom: 12,
  },
  infoIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  infoText: {
    fontFamily: 'Manrope',
    flex: 1,
    fontSize: 14,
    color: '#666666',
    lineHeight: 18,
    fontWeight: '400',
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#9999',
    borderRadius: 10,
    padding: 12,
    fontSize: 13,
    color: '#333',
    minHeight: 60,
    textAlignVertical: 'top',
    marginTop: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  resetBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#bfbfbf',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  submitBtn: {
    flex: 1,
    backgroundColor: '#333',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  resetText: {
    color: '#111',
    fontWeight: '500',
    fontSize: 15,
    fontFamily: 'Manrope',
  },
  submitText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 15,
    fontFamily: 'Manrope',
  },
});

export default WhatsHappeningToday;
