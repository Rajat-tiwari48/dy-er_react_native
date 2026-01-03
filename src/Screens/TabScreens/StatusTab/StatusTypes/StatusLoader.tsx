import { ActivityIndicator, StyleSheet , View } from 'react-native'
import React from 'react'
import { colors } from '../../../../Theme'

const StatusLoader = () => {
  return (
    <View style={styles.container}>
       <ActivityIndicator size={50} color={colors.gray}/>
    </View>
  )
}

export default StatusLoader

const styles = StyleSheet.create({
    container : 
    {
        position:"absolute",
        justifyContent:"center",
        alignItems:"center",
        height:"100%",
        width:"100%",
        zIndex:999
    }
})