import React, { useEffect } from 'react';
import { StyleSheet  } from 'react-native';
// import Video from 'react-native-video';
import { useDispatch } from 'react-redux';
import { DOWNLOAD_STATUS_REQUEST } from '../StatusRedux/StatusContants';
import StatusLoader from './StatusLoader';

interface VideoStatusProps {
  content: { content: string; thumbnail?: string }[]; // Adjust types as necessary
  current: number;
  onVideoLoaded: () => void;
  isMediaPaused: boolean;
  onLoadStart: () => void;
  mainArrayIndex:number;
  isLoginUser:string
  
}

const VideoStatus: React.FC<VideoStatusProps> = React.memo(({ content, current, onVideoLoaded, isMediaPaused , onLoadStart , mainArrayIndex ,  isLoginUser}) => {

  const item = content[current]
  const dispatch = useDispatch()

  useEffect(()=>
  {
      // if(!item.isDownloaded)
      // {
      //     let payload = 
      //     {
      //        currentStatus : content[current],
      //        currentStatusIndex: current,
      //        mainArrayIndex : mainArrayIndex,
      //        isLoginUser:isLoginUser
      //     }
      //     dispatch({type : DOWNLOAD_STATUS_REQUEST , data : payload }) 
      // }  
      // else
      // {
      //    console.log("file downloaded already ");
      // }
  },[current])


  return (true? <StatusLoader/>
    // <Video
    //   source={{ uri: item?.filePath }}
    //   rate={1.0}
    //   volume={1.0}
    //   resizeMode="contain"
    //   onLoad={onVideoLoaded}
    //   style={{ height: "100%", width: "100%" }}
    //   posterResizeMode={'contain'}
    //   poster={content[current].thumbnail}
    //   paused={isMediaPaused}
    //   playInBackground={false}
    //   allowsExternalPlayback={false}
    //   repeat={true}
    //   hls={true}
    //   hideShutterView={true}
    //   minLoadRetryCount={8}
    //   reportBandwidth={true}
    //   useTextureView={true}
    //   bufferConfig={{
    //     minBufferMs: 10000,
    //     maxBufferMs: 50000,
    //     bufferForPlaybackMs: 500,
    //     bufferForPlaybackAfterRebufferMs: 1000
    //   }}
    //   ignoreSilentSwitch="ignore"
    //   onError={(err)=>console.log("errr in video : ",err)}
    // />
    :
    <StatusLoader/>
  );
});

export default VideoStatus;

const styles = StyleSheet.create({});
