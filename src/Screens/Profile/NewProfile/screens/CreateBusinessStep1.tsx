import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import {useForm, Controller} from 'react-hook-form';
import {Picker} from '@react-native-picker/picker';
import {useNavigation} from '@react-navigation/native';

const CreateBusinessStep1 = () => {
  const navigation = useNavigation<any>();

  const {control, handleSubmit} = useForm({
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
      <View style={styles.card}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 20}}>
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
            rules={{required: true}}
            render={({field: {onChange, value}}) => (
              <TextInput
                placeholder="Enter your business name"
                placeholderTextColor="#999"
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
              render={({field: {onChange, value}}) => (
                <Picker
                  selectedValue={value}
                  onValueChange={onChange}
                  style={styles.picker}>
                  <Picker.Item
                    label="Select business category"
                    value=""
                    color="#666666"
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
            render={({field: {onChange, value}}) => (
              <TextInput
                placeholder="About Business"
                placeholderTextColor="#999"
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
            render={({field: {onChange, value}}) => (
              <TextInput
                placeholder="Write your business speciality here"
                placeholderTextColor="#999"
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
    backgroundColor: '#bfbfbf',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 10,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 3},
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
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Manrope',
    color: '#3D3D3D',
  },
  subText: {
    fontSize: 14,
    fontFamily: 'Manrope',
    fontWeight: '500',
    color: '#3D3D3D',
    marginTop: 2,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: '#666666',
    marginBottom: 8,
    marginHorizontal: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 16,
    padding: 12,
    fontSize: 14,
    color: '#666666',
    fontFamily: 'Manrope',
    marginHorizontal: 12,
    marginBottom: 12,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius:16,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  picker: {
    height: 48,
    color: '#666666',
    fontFamily: 'Manrope',
  },
  helperText: {
    fontSize: 10,
    fontFamily: 'Manrope',
    fontWeight: '400',  
    color: '#666',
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
    borderColor: '#ddd',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  nextButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#111',
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontFamily: 'Manrope',
    color: '#fff',
    fontWeight: '500',
  },
});
