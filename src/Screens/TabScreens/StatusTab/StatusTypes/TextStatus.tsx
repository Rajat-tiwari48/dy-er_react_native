import React, { useEffect } from 'react';
import { StyleSheet , View , Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { DOWNLOAD_STATUS_REQUEST } from '../StatusRedux/StatusContants';
import { fontSize } from "../../../../Theme/Fonts";

interface TextStatusProps {
  isLoginUser:string
  current: number;
  mainArrayIndex:number;
  onLoad:()=>void;
  content: { content: string; }[]; // Adjust the type based on your actual content structure
}

const TextStatus: React.FC<TextStatusProps> = React.memo(({ current, content, onLoad , mainArrayIndex ,   isLoginUser}) => {
  
  const item = content[current]

  const dispatch = useDispatch()
  
  useEffect(()=>
    {
        onLoad()
    },[current])


    useEffect(()=>
      {
          if(!item?.isDownloaded)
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
             console.log("text is seen already");  
          }
      },[current])

  return(
    <View style={[styles.container,{backgroundColor:item.color}]}>
       <Text style={[styles.textStyle,{fontFamily:item.fontFamily}]}>{item.description}</Text>
    </View>
  )
});

export default TextStatus;

const styles = StyleSheet.create({
  container : 
  {
      flex:1,
      justifyContent:"center",
      paddingHorizontal:"2%"
  },

  textStyle:
  {
      fontSize: fontSize.font26,
      color:"white",
      textAlign:"center"
  }
});
