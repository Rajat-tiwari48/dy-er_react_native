 // ReminderComponent.js
import React, {useEffect, useState} from 'react';
import {
  View,
  FlatList,
  Text,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import { getGlobalTimeline } from '../../../Redux/Actions/UserAction';

import RequestPending from '../../../Component/TimelineViews/RequestPending';
import AppHeader from '../../../Component/AppHeader';
import { colors, fontSize, fontType, matrics } from '../../../Theme';


const FriendRequest = () => {
  const [reminders, setReminders] = useState([]);

  const friendTimeline = useSelector(
    (state: any) => state.user.friendTimeline,
  );
  const dispatch = useDispatch();
  const navigation:any = useNavigation();


  useEffect(() => {
    dispatch(getGlobalTimeline({page: 1,type:"friendRequest"}))
    }, []);

  console.log(' friendRequest', JSON.stringify(friendTimeline));


  const renderReminderItem = ({item}: any) => (
        <RequestPending type ="global" item={item} />
  );

  const emptyList = () => {
    return (
      <View
        style={{
          height: (matrics.screenAverage * 50) / 100,
          alignItems: 'center',
          justifyContent:'center'
        }}>
        <Text style={{  color: colors.lightBlack,
                        fontSize: fontSize.font18,
                        fontFamily: fontType.NunitoBold}}>No request found</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1,}}>
    <AppHeader title={"Friend Request"} titleStyle={{ fontFamily: fontType.NunitoBold,}} onPressBack={() => navigation.pop()} />
    <FlatList
       data={friendTimeline}
       style={{marginBottom: '10%'}}
       keyExtractor={(item: any) => item._id.toString()}
       renderItem={renderReminderItem}
       contentContainerStyle={{paddingBottom: 40}}
       ListEmptyComponent={emptyList}
     />
  </View>
   
  );
};


export default FriendRequest;
