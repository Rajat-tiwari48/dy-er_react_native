import { Pressable, StyleSheet } from 'react-native';
import React, { useState, useRef, useEffect } from 'react';
// import Video from 'react-native-video';
import { Icons } from '../../../../Theme';
import { CustomImage } from '../../../../Component';
import VideoFrameSlider from './VideoFrameSlider';
import { UPDATE_VIDEO_PATH, UPLOADING_STATUS } from '../StatusRedux/StatusContants';
import { useDispatch, useSelector } from 'react-redux';

const VideoTimeline = ({ currentItem , paused , currentIndex }:any) => {
  const [isMediaPaused, setStatus] = useState(true);
  const [isThumbnail, setThumbnail] = useState(true);
  const [seekPosition, setSeekPosition] = useState(0);
  const videoPlayerRef = useRef(null);
  const statusMedia = useSelector((state: any) => state.StatusReducer.selectedMedia)

  const dispatch = useDispatch()

  useEffect(() => {
    if (videoPlayerRef.current) {
      // videoPlayerRef.current.seek(seekPosition);
    }
  }, [seekPosition]);


  const onPress = () => {
    setStatus(!isMediaPaused);
    if (isThumbnail) {
      setThumbnail(false);
    }
  };

  const onValueChange = (data:any) => 
  {  
     setSeekPosition(data.start);
     let endDuration = data.start + currentItem.clippedDuration
     let payload = { currentIndex :  currentIndex , startDuration : data.start , endDuration: endDuration }
     dispatch({ type : UPDATE_VIDEO_PATH , data : payload})
  };

  const onProgress = (progress:any) => 
  {
      const { currentTime } = progress
      if(currentTime>=currentItem.endDuration)
      {
         setSeekPosition(0);
         onPress()
      }
      else
      {
        //console.log("progress : ",progress);
      }
      
  }


  return (
    <Pressable style={styles.container} onPress={onPress}>
      {isThumbnail ?  <CustomImage source={{ uri: currentItem.path }} style={styles.mediaStyle} resizeMode="contain" /> :
        // <Video
        //   ref={videoPlayerRef}
        //   source={{ uri: currentItem.path }}
        //   rate={1.0}
        //   volume={1.0}
        //   resizeMode="contain"
        //   style={styles.mediaStyle}
        //   posterResizeMode={'contain'}
        //   paused={isMediaPaused}
        //   playInBackground={false}
        //   allowsExternalPlayback={false}
        //   repeat={false}
        //   onProgress={onProgress} 
        //   hideShutterView={true}
        //   minLoadRetryCount={8}
        //   reportBandwidth={true}
        //   useTextureView={true}
        //   bufferConfig={options}
        //   ignoreSilentSwitch="ignore" />

        <>  </>
      }
      <VideoFrameSlider currentItem={currentItem}  onValueChange={onValueChange} />
      {isMediaPaused &&  <CustomImage source={Icons.videoPlay} style={styles.playIcon} />}
    </Pressable>
  );
};

export default VideoTimeline;


const options = 
{
  minBufferMs: 10000,
  maxBufferMs: 50000,
  bufferForPlaybackMs: 500,
  bufferForPlaybackAfterRebufferMs: 1000
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  mediaStyle: {
    height: "100%",
    width: "100%",
    position: "absolute"
  },

  playIcon: {
    height: 50,
    width: 50,
    zIndex: 99
  }
});
