import React from "react";
import { View, Text, Pressable } from "react-native"


const CustomButton=(props: any)=>{

  const {
    style,
    onPress,
    onLongPress,
    children
  } = props

  return(
    <Pressable style={style} onPress={onPress} onLongPress={onLongPress}> 
      {children}
    </Pressable>
  )
}

export default CustomButton