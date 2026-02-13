import React, {useState, useRef, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Animated,
  StatusBar,
  Pressable,
  Alert,
} from 'react-native';
import StatusHeader from './StatusHeader';
import StatusContentView from './StatusContentView';
import StatusText from './StatusText';
import StatusBottomView from './StatusBottomView';
import {matrics} from '../../../../Theme';
import {useDispatch, useSelector} from 'react-redux';
import StatusCountModal from './StatusCountModal';
import { navigationRef } from '../../../../Navigation/NavigationService';
import socket from '../../../../Utils/socket';
import { showMessage } from '../../../../Utils';
import { GET_STATUS_DATA } from '../StatusRedux/StatusContants';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import Colors from "../../../../Theme/Colors";
export default function MyStatusDashboard({
  onBack,
  currentIndex,
  type,
}: any) {
  const statusData = useSelector((state: any) => state.StatusReducer.myStatusData);
  const dispatch = useDispatch()

  const arr = JSON.parse(JSON.stringify(statusData?.stories));
  
  const [content, setContent] = useState(arr);
  const [current, setCurrent] = useState(currentIndex);
  const [isMediaPaused, setIsMediaPaused] = useState(false);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [remainingDuration, setRemainingDuration] = useState(null);
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const progress = useRef(new Animated.Value(0)).current;
  const [isShowCount, setCountList] = useState(false);
  const userData = useSelector((state: any)=> state.user.userData)

  useEffect(() => {}, []);

  const toggleMediaPlayback = () => setIsMediaPaused(prevState => !prevState);

  function start(optionalDuration: any) {
    const duration =
      optionalDuration ??
      (content[current].type === 'video' ? optionalDuration : 5000);
    Animated.timing(progress, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start(({finished}) => {
      if (finished) {
        onNext();
      }
    });
    setRemainingDuration(null);
  }

  function onNext() {
    if (current !== content.length - 1) {
      let data = [...content];
      data[current].finish = 1;
      setContent(data);
      setCurrent(current + 1);
      progress.setValue(0);
    } else {
      onBack();
    }
  }

  function onPrevious() {
    if (current - 1 >= 0) {
      let data = [...content];
      data[current].finish = 0;
      setContent(data);
      setCurrent(current - 1);
      progress.setValue(0);
    } else {
    }
  }

  function close() {
    progress.setValue(0);
  }

  const onVideoLoaded = (data: any) => {
    let duration = 0;
    if (data.duration > 30) {
      duration = 30000;
    } else {
      duration = data.duration * 1000;
    }
    setCurrentDuration(duration);
    start(duration);
  };

  const onImageLoaded = () => {
    progress.setValue(0);
    start(undefined);
  };

  const onTextLoaded = () => {
    progress.setValue(0);
    start(undefined);
  };

  const handlePress = (event: any) => {
    const touchLocation = event.nativeEvent.locationX;
    if (touchLocation < matrics.screenWidth / 2) {
      onPrevious();
    } else {
      onNext();
    }
  };

  const onLongPress = (type:string) =>
    {
      if(type!=="fromMenu")
      {
        setIsOverlayVisible(false);
      }
      progress.stopAnimation((currentProgress) => 
        {
          const duration = content[current].type === 'video' ? currentDuration : 5000;
          const remaining = (1 - currentProgress) * duration;
          setRemainingDuration(remaining);
        });
        toggleMediaPlayback();
  
    }

  const onPressOut = () => {
    setIsOverlayVisible(true);
    if (isMediaPaused) {
      toggleMediaPlayback();
      start(remainingDuration);
    }
  };

  const onOpenCount = () => {
    setCountList(true);
    onLongPress("");
  };

  const onCloseCount = () => {
    setCountList(false);
    onPressOut();
  };


  const onSelectOption = (type:any) =>
  {
      let arr = [...content]
      let index = current
      if (type === 'delete') {
        arr.splice(index, 1);
        let new_index = index - 1;
        if (new_index === -1) {
          navigationRef.goBack();
        }
        setContent(arr);
        setCurrent(new_index);
        if (socket.connected) {
          const body = {
            statusId: content[index]._id,
            token: userData.token,
          };
          socket.emit('deleteStatus', body, onDelete);
        } else {
          console.log('socket  not connected ');
        }
      } else if (type === 'share') 
      {
        let item = arr[index]
        console.log(" share ",item); 
        let options = 
        {
          title: 'Share via',
          url: item.type==="text"?undefined:item.filePath,
          message: 'This is status in Alpha Dialer App',
          type:item.type==="image"?"image/jpeg":item.type==="video"?"video/mp4":undefined
        };

        console.log("options : ",options);
        
        Share.open(options)
          .then(res => {
             console.log("response of share ",res); 
          })
          .catch(err => {
            console.log("error in share ",err);
          });
      }
  }

  const onDelete = (response:any) =>
    {
        if(response.status)
        {
           showMessage(response.message)
           dispatch({type : GET_STATUS_DATA, data : {type : "hide"}})
        }    
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="black" barStyle="light-content" />
      <StatusContentView
        content={content}
        current={current}
        isMediaPaused={isMediaPaused}
        onPrevious={onPrevious}
        onNext={onNext}
        isLoginUser={true}
        mainArrayIndex={currentIndex}
        onImageLoaded={onImageLoaded}
        onVideoLoaded={onVideoLoaded}
        onTextLoaded={onTextLoaded}
      />
      <StatusText content={content} current={current} />
      <Pressable
        onPress={handlePress}
        onLongPress={onLongPress}
        onPressOut={onPressOut}
        style={styles.overlapView}>
        {isOverlayVisible && (
          <>
            <View style={styles.tabContainer}>
              {content.map((item, key) => {
                return (
                  <View key={key} style={styles.tabItemStyle}>
                    <Animated.View
                      style={{
                        flex: current == key ? progress : key < current ? 1 : 0,
                        height: 2,
                        backgroundColor: Colors.rgba_255_255_255_1,
                      }} />
                  </View>
                );
              })}
            </View>
            <StatusHeader
              onBack={onBack}
              type={type}
              onOpenMenu={()=>onLongPress("fromMenu")}
              onCloseMenu={onPressOut}
              onSelectOption={onSelectOption}
              name={statusData.user_name}
              date={statusData.stories[current].createdAt}
              image={statusData.user_image} />
            <StatusBottomView
              current={current}
              content={content}
              onPressCount={onOpenCount}
              isLoginUser={true} />
          </>
        )}
      </Pressable>
      {isShowCount && 
       <StatusCountModal 
       current={current}
       content={content}
       onClose={onCloseCount} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
  },

  overlapView: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },

  tabContainer: {
    flexDirection: 'row',
    paddingTop: 1,
    paddingHorizontal: 10,
  },

  tabItemStyle: {
    height: 2,
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.rgba_117_117_117_05,
    marginHorizontal: 2,
  },
});
