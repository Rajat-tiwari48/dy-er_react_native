import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import mainStyle from '../../../../Theme/Styles'
import { Icons, matrics } from '../../../../Theme'
import { CustomImage } from '../../../../Component'

const SettingView = () => {
  return (
    <View style={mainStyle.topBlankView}>
       <Pressable style={styles.settingButton} onPress={()=>console.log("onPress Setting")}>
          {/* <CustomImage source={Icons.settings} style={styles.settingIcon} /> */}
       </Pressable>
    </View>
  )
}

export default SettingView

const styles = StyleSheet.create({

    settingIcon:
    {
        height: matrics.screenAverage*4/100,
        width: matrics.screenAverage*4/100,

    },
    
    settingButton:
    {
        position:"absolute",
        right:matrics.screenAverage*7/100,
        bottom:matrics.screenAverage*5/100
    }
})