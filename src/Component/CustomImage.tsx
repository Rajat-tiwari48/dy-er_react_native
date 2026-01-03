import React, { useState } from "react";
import { Pressable, Text } from "react-native"
import { colors, fontSize, fontType, matrics } from "../Theme";
import Image from "./Image";

const CustomImage=(props: any)=>{

  const {
    type = "image",
    source,
    style,
    tintColor,
    onPress,
    title = "",
    resizeMode
  } = props

  const [item_type , setType ] = useState(true)
  
  const onError = ()=>
    {
        setType(false)
    }

  
  return type == 'image' ? (
    item_type?
    <Image 
      {...props} 
      type={source?.uri===undefined?"1":""} 
      source={source} style={style} 
      tintColor={tintColor}
      onError={onError}
      resizeMode={resizeMode}
      onPress={onPress}/>:
      <Text style={style}>{title?.toUpperCase()}</Text>

  ) : (
    <Text style={style}>{source?.toUpperCase()}</Text>
  )
}

export default CustomImage