import React, {useState} from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import styles from './Style'; 
import {Icons, colors} from '../../Theme';
import {formatDate} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import TextWithLinks from './TextWithLinks';
import {callApi} from '../../Utils/ApiConfig';
import {
  getGlobalTimeline,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import {useNavigation} from '@react-navigation/native';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';
import Colors from "../../Theme/Colors";
import { fontSize } from "../../Theme/Fonts";

const CallNoteView = (props: any) => {
  const {type, item} = props;
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isdelete, setDelete] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);

  const isMyMessage = item.sender === userData?.id;

  // ... (Keep your existing DeleteItem and helper functions here) ...
  const DeleteItem = () => {
    let body = {timelineId: item._id};
    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        setDelete(false);
        if (type === 'private') {
          dispatch(getProfileTimeline({userId: item.reciever}));
        } else {
          dispatch(getGlobalTimeline({page: 1}));
        }
      })
      .catch(error => {
        console.log('error : ', error);
      });
  };

  const viewDetails = () => {
    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline: true,
    });
  };

  return (
    <View
      style={{
        // 1. Make this container full width so we can control alignment inside
        width: '100%', 
        // 2. Align children: 'flex-end' pushes bubble to right, 'flex-start' to left
        alignItems: isMyMessage ? 'flex-end' : 'flex-start',
        marginBottom: 10,
        paddingHorizontal: 10,
      }}>
      
      <TouchableOpacity
        onPress={() => {
            type === 'global' ? viewDetails() : undefined;
        }}
        onLongPress={() => setDelete(true)}
        activeOpacity={0.9}
        style={{
            // 3. Max Width ensures it doesn't touch the screen edges
            maxWidth: '75%',
            
            // 4. MIN Width: Optional, prevents it from being impossibly small
            minWidth: 80, 

            // 5. Background & Shape
            backgroundColor: isMyMessage ? Colors.pureBlack : Colors.hex_f0f0f0,
            borderTopLeftRadius: 18,
            borderTopRightRadius: 18,
            borderBottomLeftRadius: isMyMessage ? 18 : 0,
            borderBottomRightRadius: isMyMessage ? 0 : 18,
            
            // 6. Padding inside the bubble
            paddingVertical: 8,
            paddingHorizontal: 12,
        }}>
        
        {/* Saved Label */}
        {type === 'private' && isMyMessage && item.eventData?.type === 'save' ? (
           <Text style={{color: Colors.hex_888, fontSize: fontSize.font10, marginBottom: 4}}>Saved for Yourself</Text>
        ) : null}

        {/* Message Text */}
        {/* IMPORTANT: Ensure TextWithLinks doesn't have width: '100%' inside it */}
        <View>
             <TextWithLinks
              text={item.eventData.callnote}
              textStyle={{ 
                  color: isMyMessage ? Colors.white : Colors.pureBlack, 
                  fontSize: fontSize.font16,
                  // This ensures text wraps if long, but doesn't force width if short
                  textAlign: 'left' 
              }} 
              ifsender={!isMyMessage}
            />
        </View>

        {/* Footer: Time & Status */}
        <View style={{
            flexDirection: 'row', 
            justifyContent: 'flex-end', // Pushes time to the right edge of the bubble
            alignItems: 'center',
            marginTop: 4,
            // If message is super short ("Hi"), this footer determines the minimum width
        }}>
          <Text style={{
              fontSize: fontSize.font11,
              color: isMyMessage ? Colors.hex_999999 : Colors.hex_8d8b8b,
          }}>
             {formatDate(item.createdAt, 'time')}
          </Text>

          {type === 'private' && isMyMessage ? (
             <View style={{flexDirection:'row', alignItems:'center', marginLeft: 4}}>
                <Text style={{fontSize: fontSize.font11, color: Colors.hex_999999, marginRight: 2}}>·</Text>
                {item.seen ? (
                    <Text style={{fontSize: fontSize.font11, color: Colors.hex_999999}}>Read</Text>
                ) : (
                    <Image
                        source={Icons.tick}
                        style={{width: 14, height: 14, tintColor: Colors.hex_999999}}
                        resizeMode="contain"
                    />
                )}
             </View>
          ) : null}
        </View>

      </TouchableOpacity>

      <LongPressDeleteAlert
        visible={isdelete}
        onClosed={() => setDelete(false)}
        onPress={() => DeleteItem()}
      />
    </View>
  );
};

export default CallNoteView;