import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
  visibility: string;
};

const BloodGroupVisibilityScreen = ({ navigation }: any) => {
  const { control, handleSubmit, watch } = useForm<FormData>({
    defaultValues: { visibility: 'All' },
  });

  const selected = watch('visibility');

  const options = ['All', 'My Contacts', 'Nobody'];

  const onSubmit = (data: FormData) => {
    console.log('Selected Visibility:', data.visibility);
    // navigation.goBack();
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Blood Group Visibility</Text>

        <Controller
          control={control}
          name="visibility"
          render={({ field: { onChange, value } }) => (
            <>
              {options.map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.option}
                  onPress={() => onChange(option)}>
                  <Text style={styles.optionText}>{option}</Text>
                  <View
                    style={[
                      styles.radioOuter,
                      value === option && styles.radioOuterActive,
                    ]}>
                    {value === option && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </>
          )}
        />

        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={[styles.btn, styles.cancelBtn]}
            onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.submitBtn]}
            onPress={handleSubmit(onSubmit)}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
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
    marginBottom: 16,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  optionText: {
    fontSize: 14,
    color: '#222',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#000',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000',
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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

export default BloodGroupVisibilityScreen;
