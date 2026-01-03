import React, { useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { DOWNLOAD_STATUS_REQUEST } from '../StatusRedux/StatusContants';
import StatusLoader from './StatusLoader';

interface ImageStatusProps {
  isLoginUser:string
  current: number;
  mainArrayIndex:number;
  onLoadStart:()=>void;
  content: { content: string; }[]; // Adjust the type based on your actual content structure
  onImageLoaded: () => void; // Adjust the type if your function receives parameters or returns something
}

const ImageStatus: React.FC<ImageStatusProps> = React.memo(({ current, content, onImageLoaded , onLoadStart , mainArrayIndex ,   isLoginUser}) => {
  
  const item = content[current]
  const dispatch = useDispatch()
  // console.log("itemmmmmmmmmmm down",JSON.stringify(item));
  
  useEffect(()=>
    {
        if(!item.isDownloaded)
        {
            let payload = 
            {
               currentStatus : content[current],
               currentStatusIndex: current,
               mainArrayIndex : mainArrayIndex,
               isLoginUser:isLoginUser
            }
            dispatch({type : DOWNLOAD_STATUS_REQUEST , data : payload }) 
        }  
        else
        {
           console.log("image is downloaded already ");  
        }
    },[current])


  return (item.isDownloaded?
    <Image
      onLoadEnd={onImageLoaded}
      source={{ uri: item.filePath }}
      style={styles.imageStyle} />:
      <StatusLoader/>
  );
});

export default ImageStatus;

const styles = StyleSheet.create({
  imageStyle: {
    width: "100%", height: "95%", resizeMode: 'contain',
    marginTop:'7%',
  }
});
