import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

type FormData = {
  group1: string;
  group2: string;
  group3: string;
  group4: string;
};

const RenameGroupsScreen = ({ navigation }: any) => {
  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      group1: 'Group 1',
      group2: 'Group 2',
      group3: 'Group 3',
      group4: 'Group 4',
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Updated Groups:', data);
    // navigation.goBack();
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Rename Groups</Text>

        {(['group1', 'group2', 'group3', 'group4'] as const).map((group, index) => (
          <View key={group} style={styles.inputContainer}>
            <Text style={styles.label}>Group {index + 1}</Text>
            <Controller
              control={control}
              name={group}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  placeholder={`Group ${index + 1}`}
                />
              )}
            />
          </View>
        ))}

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
    width: '85%',
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  inputContainer: {
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    color: '#333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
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

export default RenameGroupsScreen;
