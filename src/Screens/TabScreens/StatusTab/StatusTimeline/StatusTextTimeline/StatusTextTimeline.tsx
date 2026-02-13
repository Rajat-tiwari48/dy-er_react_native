import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import StatusTimelineHeader from '../StatusTimelineHeader'
import StatusTextHeader from './StatusTextHeader'
import StatusTextInput from './StatusTextInput'
import StatusBottomView from '../../StatusView/StatusBottomView'
import StatusTimelineBottom from '../StatusTimelineBottom'
import { useDispatch } from 'react-redux'
import { SET_STATUS_TEXT } from '../../StatusRedux/StatusContants'
import Colors from "../../../../../Theme/Colors";

const StatusTextTimeline = () => {

  const dispatch = useDispatch()
  const [text, setText] = useState('');
  const [backgroundColor, setBackgroundColor] = useState(Colors.pureBlack);
  const [fontFamily, setFontFamily] = useState('Default'); // Default font family
  const [fontSize, setFontSize] = useState(26); // Initial font size
  const maxCharacters = 700;
  const maxLines = 10;

  const colors = [
    Colors.hex_0091D5, 
    Colors.hex_AC3E31, 
    Colors.hex_488A99, 
    Colors.hex_DBAE58, 
    Colors.hex_484848, 
    Colors.hex_3F2860 , 
    Colors.hex_342800 , 
    Colors.pureBlack , 
    Colors.hex_FBAB27,
    Colors.hex_E75480,
  ];

  const fonts = [
    'Default', 
    'DancingScript-Regular', 
    'Nunito-Black', 
    'Nunito-Italic' , 
    "Nunito-BoldItalic" , 
    "Nunito-LightItalic",
    "Nunito-Medium",
    "Nunito-SemiBold",
    "Nunito-Light",
  ];


  useEffect(() => {
    adjustFontSize();
  }, [text]);


  useEffect(() => 
  {
    const pickRandomColor = () => {
      const randomIndex = Math.floor(Math.random() * colors.length);
      return colors[randomIndex];
    };
    setBackgroundColor(pickRandomColor());
  }, []);


  const changeBackgroundColor = () => 
  {
    const index = colors.indexOf(backgroundColor);
    setBackgroundColor(colors[(index + 1) % colors.length]);
    let payload = { text  : text , color : colors[(index + 1) % colors.length] , fontFamily : fontFamily}
    dispatch({type : SET_STATUS_TEXT , data : payload })
  };

  const onChangeText = (text:any) => 
  {
     setText(text)
     let payload = { text  : text , color : backgroundColor , fontFamily : fontFamily}
     dispatch({type : SET_STATUS_TEXT , data : payload })
  };


  const changeFontFamily = () => {
    const index = fonts.indexOf(fontFamily);
    setFontFamily(fonts[(index + 1) % fonts.length]);
    let payload = { text  : text , color : backgroundColor , fontFamily : fonts[(index + 1) % fonts.length]}
    dispatch({type : SET_STATUS_TEXT , data : payload })
  };


  const adjustFontSize = () => 
  {
    if (text.length > 600) {
      setFontSize(16);
    } else if (text.length > 500) {
      setFontSize(18);
    } else if (text.length > 400) {
      setFontSize(20);
    } else if (text.length > 300) {
      setFontSize(22);
    } else {
      setFontSize(26);
    }
  };

  return (
    <View style={[styles.container,{backgroundColor}]}>             
       <StatusTextHeader
        onPressBackground={changeBackgroundColor}
        onPressFont={changeFontFamily}/>
       <StatusTextInput
        text={text}
        onChangeText={onChangeText}
        fontFamily={fontFamily}
        maxCharacters={maxCharacters}
        fontSize={fontSize}/>
       <StatusTimelineBottom statusType = "text"/>
    </View>
  )
}

export default StatusTextTimeline

const styles = StyleSheet.create({
    container : 
    {
       flex:1 ,
       backgroundColor:"blue"
    }
})