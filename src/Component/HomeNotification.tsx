import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Animated, Dimensions} from 'react-native';
import {Easing} from 'react-native-reanimated';
import {TapGestureHandler, State} from 'react-native-gesture-handler';
import {Icons, colors, fontSize, fontType, matrics} from '../Theme';
import CustomImage from './CustomImage';
import FastImage from 'react-native-fast-image';
import { Gifs } from '../Theme/Constants';
import Colors from "../Theme/Colors";

const {height} = Dimensions.get('window');
const TOP_MARGIN = 30; // Adjust this value as needed

const HomeNotification = (props: any) => {
  const {isOpen, onClosed, type} = props;
  const [translateY] = useState(new Animated.Value(-height));

  // console.log("type",type);
  
  useEffect(() => {
    if (isOpen) {
      Animated.timing(translateY, {
        toValue: TOP_MARGIN,
        duration: 800, // Increase duration for slower animation
        easing: Easing.out(Easing.quad), // Adjust easing for smoothness
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          Animated.timing(translateY, {
            toValue: -height,
            duration: 800, // Increase duration for slower animation
            easing: Easing.in(Easing.quad), // Adjust easing for smoothness
            useNativeDriver: true,
          }).start(onClosed);
        }, 2000);
      });
    }
  }, [isOpen]);

  return (
    <TapGestureHandler
      onHandlerStateChange={event => {
        if (event.nativeEvent.state === State.END) {
          // onClosed();
        }
      }}>
         
      <Animated.View style={[styles.modal, {transform: [{translateY}]}]}>
      {/* <Text style={styles.invite}>{type}</Text> */}
        <View style={styles.container}>
          {type === 1 && (
            <View
              style={styles.typeView}>
              <Text style={styles.message}>
                {'More Your Contact use DialerApp,'}
                {'\n'}
                {'More the Fun for you!'}
              </Text>
              <Text style={styles.invite}>{'Invite Now'}</Text>
            </View>
          )}
          {type === 2 && (
            <View
              style={styles.typeView2}>
              <Text style={styles.message}>
                {'Congratulations! your Circle is growing.'}
                {'\n'}
                {'Your 10 Contacts now using DialerApp'}
              </Text>
              <Text style={styles.invite}>{'Invite More'}</Text>
            </View>
          )}
           {type === 3 && (
            <View
            style={styles.typeView}>
              <Text style={styles.message}>
                {'Add your old numbers to find your old friends'}
              </Text>
              <Text style={styles.invite}>{'Add Now'}</Text>
            </View>
          )}
          {type === 4 && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
            {/* <CustomImage source={Icons.clock} style={styles.alarm_Icon} /> */}
            <FastImage
                  style={styles.alarm_Icon}
                  source={Gifs.clock}
                  resizeMode={FastImage.resizeMode.contain}
                />
            <View
              style={{
                flex:1,marginLeft:'3%'
              }}>
              <Text style={[styles.message,{}]}>
                {'Marketing channel partners are updating..'}
              </Text>
              <View
              style={styles.contact_view}>

              <Text style={[styles.message,{flex:0.5,color:colors.lightBlack}]}>
                {'In 3h 21mins'}
              </Text>
              <CustomImage source={Icons.shareContact} style={styles.msgIcon} tintColor={colors.lightBlack}/>
             

              <Text style={[styles.message,{flex:0.5,color:colors.lightBlack}]}>

              {'Sandeep Chaudhary'}</Text>
            </View>
            </View>
              
            </View>
          )}
          {type === 5 && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
          
              <Text style={[styles.message,{}]}>
                {'Faster version with new features '}{"\n"}{"available now "}
              </Text>
              <FastImage
                  style={styles.alarm_Icon}
                  source={Gifs.update}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <Text style={styles.invite}>{'Update'}</Text>
            </View>
          )}
        </View>
      </Animated.View>
    </TapGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.pureBlack,
    padding: 20,
    borderRadius: 20,
    shadowColor: Colors.hex_000,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modal: {
    position: 'absolute',
    top: 0,
    left: '4%',
    right: '4%',
    backgroundColor: colors.pureBlack,
    borderRadius: 20,
    elevation: 5,
    zIndex: 1000,
  },
  message: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoLight,
    color: colors.white,
    flex:0.7
  },
  invite: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.white,
    textAlign:'center',
    flex:0.3,
   
  },
  alarm_Icon: {
    width: (matrics.screenAverage * 6) / 100,
    height: (matrics.screenAverage * 6) / 100,
    marginBottom: (matrics.screenAverage * 0.5) / 100,
    marginRight: (matrics.screenAverage * 2) / 100,
  },
  msgIcon: {
    height: (matrics.screenAverage * 2.5) / 100,
    width: (matrics.screenAverage * 2.5) / 100,
    marginRight: (matrics.screenAverage * 1) / 100,
    tintColor:colors.white
  },
  contact_view:{
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop:'2%',
    paddingBottom:'2%',
    flex:1,
    justifyContent: 'space-evenly',
  },
  typeView2:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeView:{
    flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
  }
});

export default HomeNotification;
