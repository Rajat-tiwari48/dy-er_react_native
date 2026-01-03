import { StyleSheet, View } from 'react-native'
import React from 'react'
import VideoTimeline from './VideoTimeline'
import ImageTimeline from './ImageTimeline'

const StatusTimelineItem = (props :any ) => {

const { paused , onChangeIndex , currentIndex , currentItem } = props

  return (
    <View style={styles.container}>
      {currentItem.type==="video" ? 
        <VideoTimeline 
         currentItem = {currentItem} 
         paused = {paused}
         currentIndex={currentIndex}/> : 
        <ImageTimeline 
         currentItem = {currentItem}/>
      }
    </View>
  )
}

export default StatusTimelineItem

const styles = StyleSheet.create({
    container : 
    { 
       flex:1,
      
      
    }
})