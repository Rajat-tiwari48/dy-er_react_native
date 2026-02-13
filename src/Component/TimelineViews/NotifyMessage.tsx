import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
  NativeModules,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from '../CustomButton';
import {colors, fontSize, fontType, Icons, matrics} from '../../Theme';
import CustomImage from '../CustomImage';
import styles from './Style';
import {formatDate, getSIMInfo} from '../../Utils';
import CallButton from '../../Screens/Profile/UserProfileTabs/CallButton';
import Colors from "../../Theme/Colors";

const NotifyMessage = (props: any) => {
  const {
    item,
    type = 'global', // global || private
    localData,
  } = props;

  interface SIMInfo {
    carrierName: string;
    simSlotIndex: number;
  }

  const navigation: any = useNavigation();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);
  const [simInfoList, setSimInfoList] = useState<SIMInfo[]>([]);
  const [callingSim, setCallingSim] = useState(true);

  const onCall = () => {
    console.log('callingSim', JSON.stringify(item));

    if (Platform.OS === 'android'){
      NativeModules.DemoClass.MakeACall(item.phoneNumber, callingSim ? '0' : '1');
    }
   
  };
  const onChangeSim = () => setCallingSim(prevState => !prevState);

  useEffect(() => {
    
    const fetchSIMInfo = async () => {
      try {
        const result:any = await getSIMInfo();
        // console.log("result",JSON.stringify(result));
        
        setSimInfoList(result); // Save in state
      } catch (error) {
        console.error('Failed to fetch SIM Info:', error);
      }
    };
    fetchSIMInfo()
  }, []);
  return (
    <View
      style={{
        alignSelf: item.sender === userData?.id ? 'flex-end' : 'flex-start',
      }}>
      <View
        style={[
          styles.privateTimeline,
          {
         
            paddingBottom: (matrics.screenAverage * 2) / 100,
            backgroundColor: Colors.hex_f8f8f8,
          },
        ]}>
            <View style={{   flexDirection: 'row',}}>
        {/* Message Bubble */}
        <View style={styles2.messageBubble}>
          <Text style={styles2.messageText}>
            Hey 👋,{'\n'}I am in your city.
          </Text>
        </View>

        {/* Call Button */}
        {/* <CustomButton style={styles2.callTabView} onPress={() => CallNumber()}>
          <CustomImage source={Icons.callIcon} style={styles2.tabIcon} />
        </CustomButton> */}

        <CallButton
                onCall={onCall}
                simInfo={simInfoList}
                callingSim={callingSim}
                onChangeSim={onChangeSim}
              />
      </View>
      <Text
        style={styles2.time}>
        {formatDate(item.createdAt, 'time')}
      </Text>
      </View>
     
    </View>
  );
};

export default NotifyMessage;

const styles2 = StyleSheet.create({
  messageCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2, // Shadow effect
    shadowColor: Colors.hex_000,
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  time:{
    textAlign: 'right',
    color:Colors.hex_8d8b8b,
    marginRight: '6%',
    fontSize:fontSize.font8,
    marginTop:"5%"
  },
  messageBubble: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    marginHorizontal: '2%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    flex: 1,
    marginRight: 10,
    width: '50%',
  },
  messageText: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    color: colors.pureBlack
  },
  callButton: {
    backgroundColor: 'black',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  callTabView: {
    backgroundColor: colors.baseBlack,
    borderRadius: (matrics.screenAverage * 3) / 100,
    width: (matrics.screenWidth * 20) / 100,
    paddingVertical: (matrics.screenAverage * 2.5) / 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIcon: {
    width: (matrics.screenAverage * 3) / 100,
    height: (matrics.screenAverage * 3) / 100,
    marginBottom: (matrics.screenAverage * 0.5) / 100,
  },
  timestamp: {
    fontSize: fontSize.font12,
    color: Colors.hex_999,
    marginTop: 5,
    alignSelf: 'center',
  },
});
