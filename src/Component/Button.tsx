import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, fontSize, fontType, matrics } from "../Theme";


const Button=(props: any)=>{
  const {
    title,
    buttonExtStyle,
    titleExtStyle,
    onPress
  } = props

  return(
    <Pressable style={[styles.buttonView, buttonExtStyle]} onPress={onPress}>
      <Text style={[styles.buttonTitle, titleExtStyle]}>{title}</Text>
    </Pressable>
  )
}

export default Button

const styles = StyleSheet.create({
  buttonView: {
    backgroundColor: colors.baseBlack,
    alignItems: "center",
    justifyContent: "center",
    width: matrics.screenWidth*70/100,
    borderRadius: matrics.screenWidth*10/100,
    minHeight: matrics.screenWidth*10/100,
    marginVertical: matrics.screenWidth*3/100
  },
  buttonTitle: {
    color: colors.lightWhite,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoExtraBold
  }
})