import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Icons } from '../../../../Theme'
import { CustomButton, CustomImage } from '../../../../Component'
import { useDispatch } from 'react-redux'
import { CLEAR_STATUS_MEDIA, CROP_STATUS_IMAGE } from '../StatusRedux/StatusContants'
import { useNavigation } from '@react-navigation/native'
import Colors from "../../../../Theme/Colors";

const StatusTimelineHeader = ({currentItem,currentIndex}:any) => {

  const dispatch = useDispatch()
  const navigation = useNavigation()

  const onPressCrop = () => 
    {
         let payload = {index:currentIndex , item :currentItem }
         dispatch({type : CROP_STATUS_IMAGE, data : payload })
    }

  return (
    <View style={styles.header}>
    <CustomButton style={styles.closeButton} onPress={()=>{navigation.goBack(), dispatch({ type: CLEAR_STATUS_MEDIA });}}>
      <CustomImage source={Icons.back_round} style={styles.closeButtonStyle} tintColor="white" />
    </CustomButton>
    {currentItem?.type === "image" &&
     <CustomButton style={styles.closeButton} onPress = {onPressCrop}>
      <CustomImage source={Icons.crop} style={styles.closeButtonStyle} tintColor="white" />
    </CustomButton>}
  </View>
  )
}

export default StatusTimelineHeader

const styles = StyleSheet.create({
    header:
  {
    height: 65,
    width: "100%",
    position: "absolute",
    top: 15,
    zIndex: 999,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: "10%",
    justifyContent:"space-between",
   
  },

  closeButton:
  {
    height: 42,
    width: 42,
    borderRadius: 45 / 2,
    backgroundColor: Colors.rgba_0_0_0_08,
    justifyContent: "center",
    alignItems: "center",
  },

  closeButtonStyle:
  {
    height: "40%",
    width: "40%"
  },


})