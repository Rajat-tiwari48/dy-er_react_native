import React, { useState, useRef } from 'react';
import {  StyleSheet,  View,  Animated, StatusBar, Text } from 'react-native';
import StatusHeader from './StatusHeader';
import StatusContentView from './StatusContentView';
import Colors from "../../../../Theme/Colors";
export default function StatusDashboard() {
  
  const [content, setContent] = useState([
    {
      type: 'video',
      finish: 0,
      thumbnail: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/thumbnails/tn-2.png", 
      content: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/playlist.m3u8"
    },
    {
      content: 'https://firebasestorage.googleapis.com/v0/b/instagram-clone-f3106.appspot.com/o/3.jpg?alt=media&token=326c1809-adc2-4a23-b9c3-8995df7fcccd',
      type: 'image',
      thumbnail:null,
      finish: 0,
    },
    {
      type: 'video',
      finish: 0,
      thumbnail: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/thumbnails/tn-2.png", 
      content: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/playlist.m3u8"
    },
    {
      content:  'https://firebasestorage.googleapis.com/v0/b/instagram-clone-f3106.appspot.com/o/4.jpg?alt=media&token=e9c5bead-4d9f-40d9-b9fa-c6bc12dd6134',
      type: 'image',
      thumbnail:null,
      finish: 0,
    },
    {
      type: 'video',
      finish: 0,
      thumbnail: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/thumbnails/tn-2.png", 
      content: "https://cdn2.mogiio.com/6080388bcb75ed19f2f18402/1629031773488_/playlist.m3u8"
    },
    {
      content: 'https://firebasestorage.googleapis.com/v0/b/instagram-clone-f3106.appspot.com/o/3.jpg?alt=media&token=326c1809-adc2-4a23-b9c3-8995df7fcccd',
      type: 'image',
      thumbnail:null,
      finish: 0,
    }, 
  ]);
  const [current, setCurrent] = useState(0);
  const [load, setLoad] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;

  function start(duration : any) 
  {        
    if (content[current].type === 'video') 
    {
      Animated.timing(progress, { toValue: 1,  duration: duration , useNativeDriver : false }).start(({ finished }) => 
      {
        if (finished) { onNext() }
      });
    } else {
      Animated.timing(progress, { toValue: 1, duration: 5000, useNativeDriver:false  }).start(({ finished }) => 
      {
        if (finished) { onNext() }
      });
    }
  }

  function onNext() {
    if (current !== content.length - 1) {
      let data = [...content];
      data[current].finish = 1;
      setContent(data);
      setCurrent(current + 1);
      progress.setValue(0);
      setLoad(false);
    } else {
      close();
    }
  }

  function onPrevious() {    
    if (current - 1 >= 0) {
      let data = [...content];
      data[current].finish = 0;
      setContent(data);
      setCurrent(current - 1);
      progress.setValue(0);
      setLoad(false);
    } else {
      close();
    }
  }

  function close() {
    progress.setValue(0);
    setLoad(false);
    
  }

 const onVideoLoaded = (data : any) =>
 {
    
    setLoad(true);
    let duration = 0
    if(data.duration>30)
    {
       duration = 30000
    }
    else
    {
       duration = data.duration*1000
    }     
    start(duration)   
 }

 const onImageLoaded = () => 
 { 
    progress.setValue(0)
    start(undefined)
}


  return (
    <View style={styles.container}>
    <StatusBar backgroundColor="black" barStyle="light-content" />
        <View style={styles.tabContainer}>
          {content.map((index, key) => {
            return (
              <View  key={key} style={styles.tabItemStyle}>
                <Animated.View style={{ flex: current == key ? progress : content[key].finish, height: 2, backgroundColor: Colors.rgba_255_255_255_1, }} />
              </View>
            );
          })}
        </View>
        <StatusHeader/>
        <StatusContentView 
         current = {current}
         onPrevious={onPrevious}
         onNext={onNext}
         onImageLoaded = {onImageLoaded} 
         onVideoLoaded = {onVideoLoaded}/>
        <View style={styles.bottomView}>
          <Text style={{color :"white"}}>
            Hi there is my Hype 
          </Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.hex_000,
  },

  mediaContainer:
  {
     flex:1,
     backgroundColor:"red"
  },

  bottomView:
  {
      height:80,
      backgroundColor:"black"
  },

  backgroundContainer: {
    position: 'absolute',
    height:"100%",
    width:"100%"
  },

  tabContainer : 
  {
    flexDirection: 'row',
    paddingTop: 1,
    paddingHorizontal: 10,
  },

  tabItemStyle:
  {
    height: 2,
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.rgba_117_117_117_05,
    marginHorizontal: 2,
  },
});
