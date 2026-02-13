import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { fontSize } from "../../../../../Theme/Fonts";

const StatusTextInput = ({fontFamily , onChangeText , text , fontSize , maxCharacters }:any) => {
  return (
    <View style={styles.container}>
       <TextInput
        style={[styles.textInput, { fontFamily , fontSize }]}
        placeholder="Type a status"
        autoFocus={true}
        placeholderTextColor={"lightgray"}
        value={text}
        onChangeText={onChangeText}
        multiline
        numberOfLines={10}
        maxLength={maxCharacters}/>
    </View>
  )
}

export default StatusTextInput

const styles = StyleSheet.create({

    container : 
    {
         flex:1,
         justifyContent:"center",
         paddingHorizontal:"2%"
    },

    textInput: 
    {
        height: 450,
        width: '100%',
        textAlignVertical: "center",
        textAlign:"center",
        paddingTop:0,
        paddingBottom:0,
        fontSize: fontSize.font26,
        color:"white",
      },

})