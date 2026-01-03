import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors, fontSize, fontType, matrics } from '../../../../Theme'

const position = matrics.screenHeight * 8.5 / 100

const StatusText = ({current , content }:any) => 
{
  const item = content[current]
  return ((item.type!=="text" && content[current].description!=="")?
    <>
      <View style={styles.container}>
        <Text style={styles.textStyle}>
         {content[current].description}
        </Text>
      </View>
    </>:null
  )
}

export default StatusText

const styles = StyleSheet.create({
  container:
  {
    position: "absolute",
    bottom: 0,
    paddingBottom:position,
    width: "100%",
    backgroundColor:'rgba(0, 0, 0, 0.4)',
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: "5%",
    paddingVertical: "2%"

  },

  textStyle:
  {
    color: colors.white,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    paddingVertical:'2%',
    textAlign: "center",
    alignSelf: "center"
  }
})