import {View, Text, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {Container} from '../../Component';
import FocusAwareStatusBar from '../../Component/FocusAwareStatusBar';
import {colors, matrics} from '../../Theme';
import {TouchableOpacity} from 'react-native-gesture-handler';
import { fontSize } from "../../Theme/Fonts";

const Settingheader = (props:any) => {

  const{children , title}=props;
 
  return (
    <>
     <FocusAwareStatusBar backgroundColor={colors.inputBg} barStyle="dark-content" />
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
    fontSize: fontSize.font22,
    fontWeight:'bold',
    paddingBottom:5
  }
 
});

export default Settingheader;
