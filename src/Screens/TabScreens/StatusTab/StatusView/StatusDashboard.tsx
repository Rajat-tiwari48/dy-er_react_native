import React, {useState, useRef, useEffect} from 'react';
import {StyleSheet, View, Animated, StatusBar, Pressable} from 'react-native';
import StatusHeader from './StatusHeader';
import StatusContentView from './StatusContentView';
import StatusText from './StatusText';
import StatusBottomView from './StatusBottomView';
import {matrics} from '../../../../Theme';
import {useDispatch, useSelector} from 'react-redux';
import {REPOST_USER_STATUS} from '../StatusRedux/StatusContants';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import {useNavigation} from '@react-navigation/native';
import {
  checkContactInLocalDBNum,
  getContactInLocalDB,
  getContactInLocalDBWithNumber,
} from '../../../../LocalDB/ContactDB';
import {normalizePhoneNumber} from '../../../../Utils';
import Colors from "../../../../Theme/Colors";
export default function StatusDashboard({
  onBack,
  currentIndex,
  paused,
  onChangeIndex,
  type,
  isViewed,
}: any) {
  const statusData = isViewed
    ? useSelector((state: any) => state.StatusReducer.viewedStatusData)
    : useSelector((state: any) => state.StatusReducer.statusData);
  const arr = statusData[currentIndex]?.stories?JSON.parse(JSON.stringify(statusData[currentIndex]?.stories)):[];
  const [content, setContent] = useState(arr);
  const [current, setCurrent] = useState(0);
  const [isMediaPaused, setIsMediaPaused] = useState(false);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [remainingDuration, setRemainingDuration] = useState(null);
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const progress = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();
  const navigation: any = useNavigation();

  // console.log('arrr==> ', JS sON.stringify(arr));

  // useEffect(() =>
  // {

  // },[])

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
      if (currentIndex !== statusData.length - 1) {
        onChangeIndex(currentIndex + 1);
      } else {
        onBack();
      }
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
      if (currentIndex > 0) onChangeIndex(currentIndex - 1);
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

  const onLongPress = (type: string) => {
    if (type !== 'fromMenu') {
      setIsOverlayVisible(false);
    }
    progress.stopAnimation(currentProgress => {
      const duration =
        content[current].type === 'video' ? currentDuration : 5000;
      const remaining = (1 - currentProgress) * duration;
      setRemainingDuration(remaining);
    });
    toggleMediaPlayback();
  };

  const onPressOut = () => {
    setIsOverlayVisible(true);
    if (isMediaPaused) {
      toggleMediaPlayback();
      start(remainingDuration);
    }
  };

  const onRepost = () => {
    dispatch({
      type: REPOST_USER_STATUS,
      data: {statusId: content[current]._id},
    });
  };


  const onSelectOption = (type: any) => {
    let arr = [...content];
    let index = current;
    let item = arr[index];
    if (type === 'share') {
      console.log(' share ', item);
      let options = {
        title: 'Share via',
        url: item.type === 'text' ? undefined : item.filePath,
        message: 'This is status in Alpha Dialer App',
        type:
          item.type === 'image'
            ? 'image/jpeg'
            : item.type === 'video'
            ? 'video/mp4'
            : undefined,
      };

      Share.open(options)
        .then(res => {
          console.log('response of share ', res);
        })
        .catch(err => {
          console.log('error in share ', err);
        });
    } else if (type === 'profile') {
      // console.log("item profile click",statusData[currentIndex].phoneNumber);

      let numb = checkAllNumbersInDB(statusData[currentIndex].phoneNumber);

      let data = getContactInLocalDBWithNumber(numb);
      console.log('data', JSON.stringify(data));

      if (data.profileType == 2) {
        navigation.navigate('BusinessProfile', {
          data: data,
          comingFrom: 'savedContact',
          keyboard: '',
          timeline: false,
        });
      } else {
        navigation.navigate('CompleteProfile', {
          data: data,
          comingFrom: 'savedContact',
          timeline: false,
        });
      }
    }
  };


  const checkAllNumbersInDB = (data: any) => {
    const normalizedNumber = normalizePhoneNumber(data);
    // Only normalize once
    const numbersToCheck = [
        normalizedNumber, 
        `+91${normalizedNumber}`, 
        `0${normalizedNumber}`
    ];
    
    // Check if any of the numbers exist in the local DB
    for (const number of numbersToCheck) {
        if (checkContactInLocalDBNum(number)) {
            return number;
        }
    }

    return false;
  };

  const getNameforContact = (item: any) => {
    let numbr = checkAllNumbersInDB(item.phoneNumber);
    
    let data = getContactInLocalDBWithNumber(numbr);
    
    if (data != undefined) {
        if (data.firstName && data.firstName.length > 0) {
            return data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;
        }
        return data.phoneNumber;
    } else {
        return item.name === '' || !item.name ? item.phoneNumber : item.name;
    }
};


  return !paused ? (
    <View style={styles.container}>
      <StatusBar backgroundColor="black" barStyle="light-content" />
      <StatusContentView
        content={content}
        current={current}
        isMediaPaused={isMediaPaused}
        onPrevious={onPrevious}
        onNext={onNext}
        isLoginUser={false}
        mainArrayIndex={currentIndex}
        onImageLoaded={onImageLoaded}
        onVideoLoaded={onVideoLoaded}
        onTextLoaded={onTextLoaded}
      />
      <StatusText content={content} current={current} />
      <Pressable
        onPress={handlePress}
        onLongPress={() => onLongPress('')}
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
                        flex: current == key ? progress : content[key].finish,
                        height: 3,
                        borderRadius:20,
                        backgroundColor: Colors.rgba_255_255_255_1,
                      }}
                    />
                  </View>
                );
              })}
            </View>
        {statusData[currentIndex].stories[current] && 
            <StatusHeader
              onBack={onBack}
              type={type}
              onOpenMenu={() => onLongPress('fromMenu')}
              onCloseMenu={onPressOut}
              onSelectOption={onSelectOption}
              name={getNameforContact(statusData[currentIndex])}
              date={statusData[currentIndex].stories[current].createdAt}
              image={statusData[currentIndex].user_image}
            />
          }
            <StatusBottomView
              current={current}
              content={content}
              onRepost={onRepost}
              onFocus={() => onLongPress('fromMenu')}
              onBlur={onPressOut}
              isLoginUser={false}
            />
          </>
        )}
      </Pressable>
    </View>
  ) : null;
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
