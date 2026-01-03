import {View, Text, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {Container} from '../../Component';
import {colors, matrics} from '../../Theme';
import {TouchableOpacity} from 'react-native-gesture-handler';

const Settingheader = (props:any) => {

  const{children , title}=props;
 
  return (
    <>
     <Text style={styles.header}>{title}</Text>
       <Container>
        <View style={styles.container}>
        {children}
        </View>
      </Container>
 
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%'
  },
  header:{
    color:'black',backgroundColor:colors.inputBg,
    paddingLeft:(matrics.screenHeight * 8) / 100,
    paddingTop:(matrics.screenHeight * 5) / 100,
    fontSize:22,
    fontWeight:'bold',
    paddingBottom:5
  }
 
});

export default Settingheader;
