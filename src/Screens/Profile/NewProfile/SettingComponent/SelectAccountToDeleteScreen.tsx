import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useSelector } from 'react-redux';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

type FormData = {
  account: string;
};

const SelectAccountToDeleteScreen = ({ navigation, route }: any) => {

  const { onPress } = route.params || {}; // delete function from parent
  
  const { control, handleSubmit, watch } = useForm<FormData>({
    defaultValues: { account: '' },
  });

  const selected = watch('account');

  const userData = useSelector((state: any) => state.user.userData);

  const options = ['User'];
  if (userData?.isBusinessUser) {
    options.push('Business');
  }

  const onSubmit = (data: FormData) => {
    if (!data.account) {
      alert("Please select an account!");
      return;
    }

    navigation.navigate("DeleteAccount", {
      selectedType: data.account === "User" ? "user" : "businessUser",
      onDelete: onPress,
    });
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Select Account to Delete</Text>

        <Controller
          control={control}
          name="account"
          render={({ field: { onChange, value } }) => (
            <>
              {options.map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.option}
                  onPress={() => onChange(option)}
                >
                  <Text style={styles.optionText}>{option} Account</Text>
                  <View
                    style={[
                      styles.radioOuter,
                      value === option && styles.radioOuterActive,
                    ]}
                  >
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
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.deleteBtn]}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.deleteText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SelectAccountToDeleteScreen;


const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor:Colors.rgba_0_0_0_06, justifyContent:'center', alignItems:'center' },
  card: { backgroundColor:Colors.hex_fff, borderRadius:16, width:'80%', padding:20 },
  title: { fontSize: fontSize.font16, fontWeight:'600', marginBottom:16 },
  option: { flexDirection:'row', justifyContent:'space-between', paddingVertical:10 },
  optionText: { fontSize: fontSize.font14, color:Colors.hex_222 },
  radioOuter: { width:20, height:20, borderRadius:10, borderWidth:1.5, borderColor:Colors.hex_ccc, justifyContent:'center', alignItems:'center' },
  radioOuterActive: { borderColor:'red' },
  radioInner: { width:10, height:10, borderRadius:5, backgroundColor:'red' },
  btnContainer: { flexDirection:'row', justifyContent:'space-between', marginTop:20 },
  btn: { flex:1, borderRadius:10, paddingVertical:12, alignItems:'center', marginHorizontal:5 },
  cancelBtn: { borderWidth:1, borderColor:Colors.hex_000 },
  deleteBtn: { backgroundColor:'red' },
  cancelText: { fontWeight:'500' },
  deleteText: { color:Colors.hex_fff, fontWeight:'500' },
});
