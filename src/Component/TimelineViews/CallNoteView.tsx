import React, {useState} from 'react';
import {
  View,
  Text,
  Linking,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import styles from './Style';
import CustomImage from '../CustomImage';
import {Icons, colors} from '../../Theme';
import {
  formatDate,
  formatTimestamp,
  formatTimestamp2,
  isValidUrl,
} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import TextWithLinks from './TextWithLinks';
import {callApi} from '../../Utils/ApiConfig';
import {
  getGlobalTimeline,
  getProfileTimeline,
} from '../../Redux/Actions/UserAction';
import {useNavigation} from '@react-navigation/native';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';

const CallNoteView = (props: any) => {
  const {type, item} = props;
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [isdelete, setDelete] = useState(false);
  const userData = useSelector((state: any) => state.user.userData);
  // console.log('userData call note', JSON.stringify(userData));

  // const profileDetail = useSelector((state: any) => state.user.profileDetail);

  const DeleteItem = () => {
    let body = {timelineId: item._id};
    // console.log("body : ",body);

    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        console.log('response : ', response);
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
  const handleLongPress = () => {
    Alert.alert(
      'Confirmation', // Title
      'Are you sure you want to delete this?', // Message
      [
        {
          text: 'OK',
          onPress: () => DeleteItem(),
        },
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
      ],
      {cancelable: true}, // This allows for the dialog to be dismissed by clicking outside
    );
  };

  const viewDetails = () => {
    // Alert.alert("We are working on it.Contact")
    navigation.navigate('CompleteProfile', {
      data: item,
      comingFrom: 'savedContact',
      timeline: true,
    });
    // navigation.push("SharedContactProfile", {data: item.eventData, comingFrom: "timeline"})
  };

  return (
    <View
      style={{
        alignSelf: item.sender === userData?.id ? 'flex-end' : 'flex-start',
      }}>
      {/* {type === 'global' && ( */}
      {/* )} */}
      <TouchableOpacity
        onPress={() => {
          type === 'global' ? viewDetails() : undefined;
        }}
        onLongPress={() => setDelete(true)}
        style={
          type === 'global'
            ? styles.timelineCardView
            : [
                styles.privateTimeline,
                {
                  backgroundColor:
                    item.sender !== userData?.id
                      ?    "#f8f8f8"
                      : colors.baseBlack,
                },
              ]
        }>
           {type === 'private' ? (
            item.sender === userData?.id && item.eventData?.type === 'save' ? (
              <Text style={[styles.savedText]}>Saved for Yourself</Text>
            ) :null
          ) : null}
        <TextWithLinks
          text={item.eventData.callnote}
          ifsender={item.sender !== userData?.id}
        />
        <View style={{flexDirection: 'row', flex: 1, alignSelf: 'flex-end'}}>
          <View style={styles.cardTypeInfo}>
            {type === 'global' ? (
              <Text style={styles.cardTypeText}>
                {item.firstName} {item.lastName}
              </Text>
            ) : (
              <Text
                style={[
                  styles.timetext,
                  {
                    textAlign: item.sender === userData?.id ? 'left' : 'right',
                    color:
                      item.sender === userData?.id
                        ? "#cccccc"
                        : "#8d8b8b",
                        marginRight: item.sender === userData?.id? "1%":"6%"
                  },
                ]}>
                {formatDate(item.createdAt, 'time')}
              </Text>
            )}
          </View>
          {type === 'private' ? (
            item.sender === userData?.id && item.eventData?.type === 'save' ? (
              <View style={styles.saveView}>
                <Image source={Icons.bookmark} style={styles.savedIcon} tintColor={"#cccccc"} />
                {/* <Text style={[styles.cardTypeText,{color:colors.white}]}>Saved for Yourself</Text> */}
                
              </View>
            ) : item.sender === userData?.id ? (
              <Image
                source={item.seen ? Icons.doubletick : Icons.tick}
                style={styles.icon2}
                tintColor={"#cccccc"}
              />
            ) : null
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
