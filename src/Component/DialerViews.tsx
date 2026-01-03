import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {Alert, Animated, FlatList, NativeModules, PanResponder, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import styles from './Styles';
import CustomImage from './CustomImage';
import {Icons, Images, colors, matrics} from '../Theme';
import CustomButton from './CustomButton';
import Carousel from 'react-native-reanimated-carousel';
import ProfileImage from './ProfileImage';
import { FlashList } from '@shopify/flash-list';
import { useSelector } from 'react-redux';

const Numberkeypad = (props: any) => {
  const {
    onPress, 
    onBackPress, 
    onCall, 
    clearNumber, 
    onChangeSim, 
    callingSim,
    callingNumber
  } = props;

  const keyArray = [
    {id: 'key0', num: '1', alpha: ['']},
    {id: 'key1', num: '2', alpha: ['A','B','C']},
    {id: 'key2', num: '3', alpha: ['D','E','F']},
    {id: 'key3', num: '4', alpha: ['G','H','I']},
    {id: 'key4', num: '5', alpha: ['J','K','L']},
    {id: 'key5', num: '6', alpha: ['M','N','O']},
    {id: 'key6', num: '7', alpha: ['P','Q','R','S']},
    {id: 'key7', num: '8', alpha: ['T','U','V']},
    {id: 'key8', num: '9', alpha: ['W','X','Y','Z']},
    {id: 'key9', num: '*', alpha: ['']},
    {id: 'key10', num: '0', alpha: ['+']},
    {id: 'key11', num: '#', alpha: ['']},
  ];

  const renderButtons = () => {
    return keyArray.map(item => (
      <CustomButton
        key={item.id}
        style={styles.numButton}
        onPress={() => onPress(item)}
      >
        <Text style={styles.num}>{item.num}</Text>
        <Text style={styles.alpha}>{item.alpha}</Text>
      </CustomButton>
    ));
  };

  const memoizedButtons = useMemo(() => renderButtons(), [callingNumber]);

  return (
    <View style={[styles.numpadContainer, {marginBottom: 100,zIndex: 15,}]}>
      {memoizedButtons}
      <CustomButton style={styles.otherButton}>
        <CustomImage source={Icons.greyHeart} style={styles.optionIcon} />
      </CustomButton>
      <AnimatedButton onCall={onCall} callingSim={callingSim} onChangeSim={onChangeSim}/>
      <CustomButton style={styles.otherButton} onPress={onBackPress} onLongPress={clearNumber}>
        <CustomImage
          source={Icons.backArrow}
          style={styles.optionIcon}
          tintColor={colors.baseBlack}
        />
      </CustomButton>
    </View>
  );
};

const ContactSnapView = React.forwardRef((props: any, ref) => {

  const { focusedIndex , selectContact } = props
  
  const filteredContacts = useSelector((state: any)=> state.deviceData.filteredContacts)

  const onPressCall = (icon: any, item : any) =>
  {
      if(icon===36)
      {
        if (Platform.OS === "android") 
        {
          if (item?.phoneNumber.length > 0) NativeModules.DemoClass.MakeACall(item?.phoneNumber,"0");
        }
      }
      else
      {
          
      }
  }

  const renderItem = ({item, index}: any) => {
    const isFocused = index === focusedIndex;

    return (
      <CustomButton
        onPress={() => isFocused ? selectContact(item) : {}}
        style={isFocused ? styles.carouselFocusContainer : styles.carouselContainer}
      >
        <View style={{ width: matrics.screenAverage * 11 / 100 }}>
          {isFocused && <ProfileImage
            source={Images.dummy1}
            profileViewExt={styles.dialerProfileViewExt}
            profileImageExt={styles.dialerProfileViewExt}
          />}
        </View>
        <View style={{ flex: 1 }}>
          {isFocused ?
            <>
              <Text style={styles.carouselUsername}>{item.firstName} {item.lastName}</Text>
              {item?.currentCity?.cityName && <Text style={styles.carouselCity}>{"Lives in "+item?.currentCity?.cityName}</Text>}
              <Text style={[styles.carouselPhoneNumber, { color: isFocused ? colors.inputBg : colors.pureBlack }]}>
                {item.phoneNumber}
              </Text>
              <View style={styles.carouselOptionView}>
                {[Icons.call, Icons.resend, Icons.clock, Icons.location].map((icon, i) => (
                  <CustomButton key={i} style={styles.carouselOptionButton} onPress = {()=>onPressCall(icon,item)}>
                    <CustomImage source={icon} style={styles.carouselOptionIcon} tintColor={isFocused ? colors.inputBg : undefined} />
                  </CustomButton>
                ))}
              </View>
            </>
            :
            <>
              {index < focusedIndex && <Text style={styles.carouselCity}></Text>}
              <Text style={[styles.carouselUsername, { color: colors.pureBlack }]}>{item.firstName} {item.lastName}</Text>
              {index > focusedIndex && <Text style={styles.carouselPhoneNumber}></Text>}
            </>
          }
        </View>
      </CustomButton>
    );}

  return (
    <View style={{height: matrics.screenAverage*45/100}}>
      <FlashList
        ref={ref}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={250}
        data={filteredContacts}
        scrollEnabled={false}
        extraData={focusedIndex}
        renderItem={renderItem}
        keyExtractor={(item, index)=> index.toString()}
        scrollEventThrottle={16}/>
    </View>
  );
});

const AnimatedButton = (props: any) => {
  const { 
    onCall,
    callingSim,
    onChangeSim
  } = props

  
  const translateY = useRef(new Animated.Value(0)).current;

  const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        // Limit the movement to a maximum of 50 pixels down
        if (gestureState.dy < 50 && gestureState.dy >= 0) {
          Animated.event([null, { dy: translateY }], { useNativeDriver: false })(evt, gestureState);
        }
      },
      onMoveShouldSetPanResponderCapture: (evt, gestureState) => {
        return true;
      },
      onPanResponderRelease: (e, gestureState) => {
        // Define a threshold for the pull-down action
        const pullDownThreshold = 20;
        // Check if the button was pulled down far enough to trigger an action
        if (gestureState.dy > pullDownThreshold) {
          // Perform your state change or any other action here
          onChangeSim()
        }else if(gestureState.dy < 1){
          //Perform call when user only click on button
          onCall()
        }

        // Animate the button back to its original position
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }).start();
      },
    })

  return (
    
    <Animated.View
      style={[{
        transform: [{ translateY }],
        backgroundColor: 'blue',
        borderRadius: 10,
      }, styles.callNowButton]}
      {...panResponder.panHandlers}
    >
      <CustomImage source={Icons.callIcon} style={styles.optionIcon} />
      <Text style={styles.simNumber}>{callingSim ? "1" : "2"}</Text>
    </Animated.View>
  );
};

export {
  Numberkeypad, 
  ContactSnapView, 
  AnimatedButton
}
