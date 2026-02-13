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
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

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
            <InfoIcon width={20} height={20} fill={Colors.hex_000} />

            <Text style={styles.infoText}>{infoText}</Text>
          </View>
        )}

        <TextInput
          placeholder={placeholder}
          style={styles.input}
          multiline
          placeholderTextColor={Colors.hex_999}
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
    fontSize: fontSize.font16,
    color: Colors.hex_7A7A7A,
    marginBottom: 10,
  },
  container: {
    backgroundColor: Colors.f5,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.smokeWhite,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.f5,
    padding: 5,
    marginBottom: 12,
  },
  infoIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  infoText: {
    fontFamily: fontType.Manrope,
    flex: 1,
    fontSize: fontSize.font14,
    color: Colors.hex_666666,
    lineHeight: 18,
    fontWeight: '400',
    marginLeft: 8,
  },
  input: {
    backgroundColor: Colors.hex_fff,
    borderWidth: 1,
    borderColor: Colors.hex_9999,
    borderRadius: 10,
    padding: 12,
    fontSize: fontSize.font13,
    color: Colors.hex_333,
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
    borderColor: Colors.hex_bfbfbf,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: Colors.hex_fff,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: Colors.hex_333,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  resetText: {
    color: Colors.hex_111,
    fontWeight: '500',
    fontSize: fontSize.font15,
    fontFamily: fontType.Manrope,
  },
  submitText: {
    color: Colors.hex_fff,
    fontWeight: '500',
    fontSize: fontSize.font15,
    fontFamily: fontType.Manrope,
  },
});

export default WhatsHappeningToday;
