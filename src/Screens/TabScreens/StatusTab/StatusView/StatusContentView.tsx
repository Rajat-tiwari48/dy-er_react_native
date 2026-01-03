import { StyleSheet, View, Image, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import TextStatus from '../StatusTypes/TextStatus';
import AudioStatus from '../StatusTypes/AudioStatus';
import VideoStatus from '../StatusTypes/VideoStatus';
import ImageStatus from '../StatusTypes/ImageStatus';


const StatusContentView = ({ onTextLoaded,  onVideoLoaded, onImageLoaded, current, isMediaPaused ,content , mainArrayIndex  , isLoginUser}: any) => {

  const onLoad = (data:any) => 
    {
          // console.log("onLoad : ",data);
         if(content[current].type === 'video')
          {
             onVideoLoaded(data)
          }
          else if(content[current].type === 'image')
          {
             onImageLoaded(data)
          }
          else
          {
             onTextLoaded()
          }
    }


  return (
    <View style={styles.mediaContainer}>
                
        
        {content[current].type == 'video' ? (
          <VideoStatus
            current={current}
            content={content}
            mainArrayIndex={mainArrayIndex}
            isMediaPaused={isMediaPaused}
            onVideoLoaded={onLoad} 
            isLoginUser={isLoginUser}
            />
        ) : content[current].type == 'image' ? (
          <ImageStatus
            current={current}
            content={content}
            mainArrayIndex={mainArrayIndex}
            isLoginUser={isLoginUser}
            onImageLoaded={onLoad} 
            />
        ) : content[current].type == 'text' ? (
          <TextStatus 
            current={current}
            content={content}
            mainArrayIndex={mainArrayIndex}
            onLoad={onLoad}
            isLoginUser={isLoginUser}
          />
        ) :
          <AudioStatus />
        }
    </View>
  )
}

export default StatusContentView

const styles = StyleSheet.create({
  mediaContainer:
  {
    flex: 1,
   
  },
})