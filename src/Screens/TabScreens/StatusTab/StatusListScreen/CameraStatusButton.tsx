import { Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { CustomImage } from '../../../../Component'
import { colors, Icons } from '../../../../Theme'
import { useDispatch } from 'react-redux'
import { CLEAR_STATUS_MEDIA, GET_STATUS_DATA } from '../StatusRedux/StatusContants'

const CameraStatusButton = () => {

  const navigation:any = useNavigation()
  const dispatch = useDispatch()

  const onPress = () =>
    {

            dispatch({ type: CLEAR_STATUS_MEDIA });
            navigation.navigate("StatusCameraScreen") 
    }

  return (
    <Pressable style={styles.container} onPress={onPress}>
        <CustomImage source={Icons.camera} style={styles.imageStyle} />
    </Pressable>
  )
}

export default CameraStatusButton

const styles = StyleSheet.create({
    container : 
    {
        height:50,
        width:50,
        borderRadius:50/2,
        backgroundColor:colors.baseBlack,
        elevation:10,
        zIndex:999,
        position:"absolute",
        bottom:100,
        right:30,
        justifyContent:"center",
        alignItems:"center",
        shadowOffset: {
                  width: 40,
                  height: 40,
                },
        shadowOpacity: Platform.OS === 'android' ? 15 : 0,
        shadowRadius: Platform.OS === 'android' ? 15 : 0,
        shadowColor: 'black',
    },

    imageStyle : 
    {
        height:22,
        width:22,
       
    }
})