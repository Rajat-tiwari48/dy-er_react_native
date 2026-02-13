import {Alert, Image, Text, TouchableOpacity, View} from 'react-native';
import CustomImage from '../CustomImage';
import {
  colors,
  fontSize,
  fontType,
  Icons,
  Images,
  matrics,
  url,
} from '../../Theme';
import ProfileImage from '../ProfileImage';
import styles from './Style';
import {formatDate, formatTimestamp} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

import {useState} from 'react';
import Colors from "../../Theme/Colors";

const StatusReply = (props: any) => {
  const {
    item,
    type = 'global', // global || private
  } = props;

  const navigation: any = useNavigation();
  const profileDetail = useSelector((state: any) => state.user.profileDetail);
  const userData = useSelector((state: any) => state.user.userData);
  const dispatch = useDispatch();
  const [isdelete, setDelete] = useState(false);

  console.log('item StatusReply', JSON.stringify(item));

  const viewDetails = () => {

    // navigation.navigate("StatusPagerView",{currentIndex : 0, type : "other", isViewed: item.allDownloaded })

  };

  const getProfileImageUri = (item: any) => {
    if (item?.statusInfo?.thumbnail) {
      return url.ImageURL + item.statusInfo.thumbnail; // Use thumbnail if available
    } else if (item?.statusInfo?.content) {
      if (item.statusInfo.content.endsWith('.mp4')) {
        return Icons.broken; // Use local fallback if it's a video
      }
      return url.ImageURL + item.statusInfo.content; // Use content if it's an image
    } else {
      return Icons.broken; // Final fallback if both are missing
    }
  };

  return (
    <View
      style={{
        alignSelf:
          type === 'private' && item.sender === profileDetail?.userId
            ? 'flex-start'
            : 'flex-end',
      }}>
      {type === 'global' && (
        <Text style={styles.cardTime}>{formatTimestamp(item.createdAt)}</Text>
      )}
      <View
        style={[
          type === 'global' ? styles.timelineCardView : styles.privateTimeline,
          {
            backgroundColor:
              item.sender !== userData?.id ? Colors.hex_f8f8f8 : colors.baseBlack,
          },
        ]}>
        <TouchableOpacity
          onPress={() => {
            viewDetails();
          }}
          onLongPress={() => setDelete(true)}>
          {/* <View style={[styles.cardTypeInfo,]}>
            <ProfileImage
              profileViewExt={styles.profileViewExt}
              profileImageExt={styles.profileImageExt}
              source={
                item.profile
                  ? {uri: url.ImageURL + item.profile}
                  : Images.dummy1
              }
            />
            {type === 'global' ? (
              <View style={{flexDirection: 'column'}}>
                <Text style={styles.cardTypeText}>
                  {item.firstName} {item.lastName}
                </Text>
                <Text style={[styles.post_text]}>
                  {item.designation+" at "+ item.company}
                </Text>
              </View>
            ) : (
              <Text style={styles.cardTypeText}>
                Contact{' '}
                <Text style={styles.from}>
                  {item.sender === profileDetail?.userId
                    ? 'received at'
                    : 'sent at'}
                </Text>{' '}
                {formatDate(item.createdAt, 'time')}
              </Text>
            )}
          </View> */}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cardBackground}
          onPress={() => {
            viewDetails();
          }}>
          <View style={{flex: 1}}>
            <View
              style={{
                flexDirection: 'row',
                alignContent: 'center',
                padding: '2%',
              }}>
              <CustomImage
                source={Icons.forward}
                style={styles.reply_icon}
                tintColor={Colors.hex_a6a6a6}
              />
              <Text style={styles.reply_text}>{'Reply'}</Text>
            </View>
            <Text
              style={[
                styles.content,
                {
                  paddingLeft: '5%',
                  paddingBottom: '4%',
                  color:
                    item.sender === userData?.id ? Colors.hex_cccccc : colors.pureBlack,
                },
              ]}>
              {item.eventData.callnote}
            </Text>
          </View>
          {item?.statusInfo?.type!="text" && 
          <View style={{flexDirection: 'column'}}>

            <ProfileImage
              source={
                typeof getProfileImageUri(item) === 'string'
                  ? {uri: getProfileImageUri(item)}
                  : getProfileImageUri(item)
              }
              profileViewExt={styles.profileViewExt}
              profileImageExt={styles.profileImageExt}
            />

            <Text
              style={{
                color: Colors.hex_a6a6a6,
                fontSize: fontSize.font12,
                fontFamily: fontType.NunitoRegular,
                alignSelf: 'center',
              }}>
              {'Status'}
            </Text>
          </View>
           }
        </TouchableOpacity>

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
                        ? colors.lightWhite
                        : Colors.hex_8d8b8b,
                    marginRight: item.sender === userData?.id ? '1%' : '10%',
                    marginTop: item.sender === userData?.id ? '20%' : '10%',
                  },
                ]}>
                {formatDate(item.createdAt, 'time')}
              </Text>
            )}
          </View>

        </View>
      </View>

    </View>
  );
};

export default StatusReply;
