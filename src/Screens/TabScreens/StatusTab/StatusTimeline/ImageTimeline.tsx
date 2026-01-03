import { StyleSheet, Image } from 'react-native'
import React from 'react'

const ImageTimeline = ({currentItem}: any) => {
  return (
    <Image
     source={{ uri: currentItem.path }}
     style={styles.imageStyle}  
     resizeMode='contain'/>
  )
}

export default ImageTimeline

const styles = StyleSheet.create({
  imageStyle : 
  {
     flex:1
  }
})