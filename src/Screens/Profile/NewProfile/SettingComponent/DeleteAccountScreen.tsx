import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const DeleteAccountScreen = ({ navigation, route }: any) => {

  const { selectedType, onDelete } = route.params || {};

  const handleDelete = () => {
    if (onDelete) {
      onDelete(selectedType); //🔥 real delete call from parent
    }
    navigation.popToTop(); // or navigate("Login");
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Delete Account?</Text>

        <Text style={styles.subtitle}>
          Are you sure you want to delete your account?{"\n"}This cannot be undone.
        </Text>

        <View style={styles.btnContainer}>

          <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={handleDelete}>
            <Text style={styles.deleteText}>Yes, Delete!</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>No, Don’t Delete</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
};

export default DeleteAccountScreen;


const styles = StyleSheet.create({
  overlay: { flex:1, backgroundColor:'rgba(0,0,0,0.6)', justifyContent:'center', alignItems:'center' },
  card: { backgroundColor:'#fff', borderRadius:16, width:'80%', padding:20 },
  title: { fontSize:16, fontWeight:'600', marginBottom:8 },
  subtitle: { fontSize:13, color:'#555', marginBottom:20, lineHeight:18 },
  btnContainer: { flexDirection:'row', justifyContent:'space-between' },
  btn: { flex:1, borderRadius:10, paddingVertical:12, alignItems:'center', marginHorizontal:5 },
  deleteBtn: { backgroundColor:'#FF3B30' },
  cancelBtn: { borderWidth:1, borderColor:'#000' },
  deleteText: { color:'#fff', fontWeight:'500' },
  cancelText: { color:'#000', fontWeight:'500' },
});
