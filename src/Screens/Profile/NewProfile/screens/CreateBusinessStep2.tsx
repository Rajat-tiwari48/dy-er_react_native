import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import LocationIcon from '../../../../Assets/icn/LocationIcon.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";

const CreateBusinessStep2 = () => {
  const navigation = useNavigation<any>();

  const { control, handleSubmit } = useForm({
    defaultValues: {
      officeLocation: '',
      officeAddress: '',
      officeNumber: '',
      countryCode: '+91',
    },
  });

  const [selectedCode, setSelectedCode] = useState('');

  const onSubmit = (data: any) => {
    console.log('Form Data:', data);
    navigation.navigate('BusinessSuccessScreen');
  };

  const pickLocation = () => {
    alert('Map Picker Opened');
  };

  return (
    <View style={styles.app}>
      <View style={styles.card}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}>
          
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.welcomeText}>Hi! Aman Tyagi</Text>
              <Text style={styles.subText}>Welcome to DylrApp Business</Text>
            </View>
          </View>

          {/* Office Location */}
          <Text style={styles.inputLabel}>Office Location</Text>
          <TouchableOpacity
            onPress={pickLocation}
            activeOpacity={0.7}
            style={styles.locationPicker}>
            <Controller
              control={control}
              name="officeLocation"
              render={({ field: { value } }) => (
                <Text
                  style={value ? styles.locationText : styles.placeholderText}>
                  {value || 'Pick your office location'}
                </Text>
              )}
            />
            <LocationIcon width={22} height={22} />
          </TouchableOpacity>

          {/* Office Address */}
          <Text style={styles.inputLabel}>Office Address</Text>
          <Controller
            control={control}
            name="officeAddress"
            render={({ field: { value, onChange } }) => (
              <TextInput
                placeholder="Type your office address"
                placeholderTextColor={Colors.hex_999}
                style={styles.input}
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          {/* Office Contact Number */}
          <Text style={styles.inputLabel}>Office Contact Number</Text>
          <View style={styles.phoneContainer}>
            
            {/* Country Code Dropdown */}
            <Controller
              control={control}
              name="countryCode"
              render={({ field: { onChange, value } }) => (
                <View style={styles.dropdownBox}>
                  <Picker
                    selectedValue={value}
                    dropdownIconColor={Colors.hex_111}
                    style={styles.picker}
                    onValueChange={(value) => {
                      setSelectedCode(value);
                      onChange(value);
                    }}>
                    <Picker.Item label="+1" value="+1" />
                    <Picker.Item label="+44" value="+44" />
                    <Picker.Item label="+61" value="+61" />
                    <Picker.Item label="+81" value="+81" />
                    <Picker.Item label="+91" value="+91" />
                    <Picker.Item label="+971" value="+971" />
                    <Picker.Item label="+92" value="+92" />
                  </Picker>
                </View>
              )}
            />

            {/* Phone Input */}
            <Controller
              control={control}
              name="officeNumber"
              render={({ field: { value, onChange } }) => (
                <TextInput
                  style={styles.numberInput}
                  placeholder="0 0 0 0 0 0 0 0 0 0"
                  placeholderTextColor={Colors.hex_999}
                  keyboardType="phone-pad"
                  value={value}
                  onChangeText={onChange}
                  maxLength={10}
                />
              )}
            />
          </View>

          {/* Send OTP Button */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit(onSubmit)}>
            <Text style={styles.submitText}>Send OTP</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
};

export default CreateBusinessStep2;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: Colors.hex_bfbfbf,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: Colors.hex_fff,
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 10,
    shadowColor: Colors.hex_000,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  welcomeText: {
    fontFamily: fontType.Manrope,
    fontSize: fontSize.font16,
    fontWeight: '700',
    color: Colors.hex_3D3D3D,
  },
  subText: {
    fontSize: fontSize.font14,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D,
    marginTop: 1,
  },
  inputLabel: {
    fontSize: fontSize.font14,
    color: Colors.hex_3D3D3D,
    marginBottom: 8,
    marginHorizontal: 16,
    fontWeight: '400',
    fontFamily: fontType.Manrope,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    borderRadius: 16,
    padding: 12,
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.Manrope,
    marginHorizontal: 16,
    marginBottom: 14,
  },
  locationPicker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 14,
  },
  placeholderText: {
    color: Colors.hex_999,
    fontSize: fontSize.font14,
  },
  locationText: {
    color: Colors.hex_111,
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 30,
    gap: 10,
  },
dropdownBox: {
  borderWidth: 1,
  borderColor: Colors.hex_ddd,
  borderRadius: 16,
  width: 110, // ⬅️ increased
  height: 50,
  justifyContent: 'center',
  backgroundColor: Colors.hex_f9f9f9,
},

  picker: {
    height: 50,
    width: '100%',
    color: Colors.hex_3D3D3D,
    fontFamily: fontType.Manrope,
    fontSize: fontSize.font15,
    fontWeight: '500',
    textAlign: 'center',
  },
  numberInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    borderRadius: 16,
    height: 50,
    paddingHorizontal: 12,
    fontSize: fontSize.font14,
    color: Colors.hex_333,
    fontFamily: fontType.Manrope,
  },
  submitButton: {
    backgroundColor: Colors.hex_111,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitText: {
    color: Colors.hex_fff,
    fontSize: fontSize.font15,
    fontWeight: '500',
  },
});
