import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import Colors from "../../../../Theme/Colors";
import { fontSize, fontType } from "../../../../Theme/Fonts";
import { FocusAwareStatusBar } from '../../../../Component';

const CreateBusinessStep1 = () => {
  const navigation = useNavigation<any>();

  const { control, handleSubmit } = useForm({
    defaultValues: {
      businessName: '',
      category: '',
      about: '',
      speciality: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Form Data:', data);
    navigation.navigate('CreateBusinessStep2');
  };

  const categories = [
    'Restaurant',
    'Salon',
    'Clothing Store',
    'Electronics',
    'Medical',
    'Fitness',
    'Education',
    'Grocery',
    'Other',
  ];

  return (
    <View style={styles.root}>
      <FocusAwareStatusBar
        backgroundColor={Colors.hex_bfbfbf}
        barStyle="dark-content"
        translucent={false}
      />
      <View style={styles.card}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Hi! Aman Tyagi</Text>
            <Text style={styles.subText}>Welcome to DylrApp Business</Text>
            <Image
              source={require('../../../../Assets/Images/photo1.png')}
              style={styles.profileImage}
            />
          </View>

          {/* Business Name */}
          <Text style={styles.inputLabel}>Business Name*</Text>
          <Controller
            control={control}
            name="businessName"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Enter your business name"
                placeholderTextColor={Colors.hex_999}
                style={styles.input}
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          {/* Category */}
          <Text style={styles.inputLabel}>Category</Text>
          <View style={styles.pickerContainer}>
            <Controller
              control={control}
              name="category"
              render={({ field: { onChange, value } }) => (
                <Picker
                  selectedValue={value}
                  onValueChange={onChange}
                  style={styles.picker}>
                  <Picker.Item
                    label="Select business category"
                    value=""
                    color={Colors.hex_666666}
                    fontFamily="Manrope"
                  />
                  {categories.map(cat => (
                    <Picker.Item key={cat} label={cat} value={cat} />
                  ))}
                </Picker>
              )}
            />
          </View>

          {/* About Business */}
          <Text style={styles.inputLabel}>About Business</Text>
          <Controller
            control={control}
            name="about"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="About Business"
                placeholderTextColor={Colors.hex_999}
                style={styles.input}
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          {/* Speciality */}
          <Text style={styles.inputLabel}>Speciality</Text>
          <Controller
            control={control}
            name="speciality"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Write your business speciality here"
                placeholderTextColor={Colors.hex_999}
                style={styles.input}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          <Text style={styles.helperText}>
            Your business speciality will be highlighted to your profile
          </Text>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => navigation.goBack()}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleSubmit(onSubmit)}>
              <Text style={styles.nextButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default CreateBusinessStep1;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.hex_bfbfbf,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: Colors.hex_fff,
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 10,
    elevation: 6,
    shadowColor: Colors.hex_000,
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 20,
    marginLeft: 12,
  },
  profileImage: {
    width: 72,
    height: 72,
    borderRadius: 9,
    marginTop: 10,
  },
  welcomeText: {
    fontSize: fontSize.font16,
    fontWeight: '700',
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D,
  },
  subText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.Manrope,
    fontWeight: '500',
    color: Colors.hex_3D3D3D,
    marginTop: 2,
  },
  inputLabel: {
    fontSize: fontSize.font16,
    fontWeight: '400',
    fontFamily: fontType.Manrope,
    color: Colors.hex_666666,
    marginBottom: 8,
    marginHorizontal: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.hex_e0e0e0,
    borderRadius: 16,
    padding: 12,
    fontSize: fontSize.font14,
    color: Colors.hex_666666,
    fontFamily: fontType.Manrope,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    borderRadius: 16,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  picker: {
    height: 48,
    color: Colors.hex_666666,
    fontFamily: fontType.Manrope,
  },
  helperText: {
    fontSize: fontSize.font10,
    fontFamily: fontType.Manrope,
    fontWeight: '400',
    color: Colors.hex_666,
    marginHorizontal: 12,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    marginHorizontal: 12,
    justifyContent: 'space-between',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.hex_ddd,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: fontSize.font16,
    color: Colors.hex_333,
    fontWeight: '500',
    fontFamily: fontType.Manrope,
  },
  nextButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: Colors.hex_111,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: fontSize.font16,
    fontFamily: fontType.Manrope,
    color: Colors.hex_fff,
    fontWeight: '500',
  },
});
