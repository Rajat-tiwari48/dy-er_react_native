import React from 'react';
import {View, Text, ScrollView, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import {Icons, colors, fontSize, fontType, matrics} from '../../../../../Theme';
import {Ripple} from '../../../../../MiniLibs';
import {CommonActions} from '@react-navigation/native';
import {Button, Container} from '../../../../../Component';
import mainStyle from '../../../../../Theme/Styles';
import Image from '../../../../../Component/Image';

const CongratsBusScreen = (props: any) => {
  const {navigation} = props;

  const onNext = () => {
    // Alert.alert("We are working on next module !")
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'BottomTabNavigator'}],
      }),
    );
    // setOpen(true)
  };
return (
  <View style={styles.overlay}>
    
    <View style={styles.card}>

      <Text style={styles.title}>Congratulations..!</Text>

      <Text style={styles.subtitle}>
        Now Sky is the limit for your Business to Shine
      </Text>

      <Text style={styles.para}>
        You are now one click away from customers around you... No matter whether you are in their contact list or not.
      </Text>

      <Text style={styles.para}>
        Upload your offers and announcements in your status, and we’ll help you grow your business with better customer reach than ever.
      </Text>

      <Text style={styles.para}>
        Enjoy collaboration with new customers and get better opportunities in your profession.
      </Text>

      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.btnText}>Let's go...!</Text>
      </TouchableOpacity>

    </View>

  </View>
);


};

export default CongratsBusScreen;

const styles = StyleSheet.create({
  overlay:{
    flex:1,
    backgroundColor:"rgba(0,0,0,0.5)",
    justifyContent:"center",
    alignItems:"center",
  },

  card:{
    width:"85%",
    backgroundColor:"#fff",
    borderRadius:20,
    padding:22,
  },

  title:{                 // LEFT aligned now
    fontSize:22,
    fontWeight:"700",
    color:"#3D3D3D",
    marginBottom:12,
    fontFamily: "Manrope",   // if linked
  },

  subtitle:{              // your special line
    fontSize:14,
    color:"#3D3D3D",
    fontFamily:"Manrope",
    marginBottom:14,
    lineHeight:20,
    textAlign:"left"
  },

  para:{
    fontSize:14,
    color:"#666666",
    fontFamily:"Manrope",
    lineHeight:20,
    marginBottom:12,
    textAlign:"left"
  },

  button:{
    width:"100%",
    backgroundColor:"#2E2D2B",
    borderRadius:16,
    paddingVertical:12,
    marginTop:10,
    alignSelf:"center",
  },

  btnText:{
    color:"#fff",
    textAlign:"center",
    fontSize:15,
    fontWeight:"600",
    fontFamily:"Manrope"
  }
});


