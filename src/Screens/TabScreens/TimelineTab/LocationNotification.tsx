 // ReminderComponent.js
 import React, {useCallback, useEffect, useState} from 'react';
 import { FlatList, Text } from 'react-native';
 import {useDispatch, useSelector} from 'react-redux';
 import { getGlobalTimeline } from '../../../Redux/Actions/UserAction';
 import NotificationView from '../../../Component/TimelineViews/NotificationView';
import { View } from 'react-native';
import AppHeader from '../../../Component/AppHeader';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { colors, fontSize, fontType, matrics } from '../../../Theme';
 
 
 const LocationNotification = () => {
 
   const locationTimeline = useSelector(
     (state: any) => state.user.locationTimeline,
   );
   const dispatch = useDispatch();
   const navigation:any = useNavigation();


 useFocusEffect(
  useCallback(() => {
    dispatch(getGlobalTimeline({page: 1,type:"locationNotification"}))
  }, []),
);
 
  //  console.log(' locationNotification', JSON.stringify(locationTimeline));
 
 
   const renderReminderItem = (itemmm: any) => (
   
    
         <NotificationView type ="list" item={itemmm} />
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
                        fontFamily: fontType.NunitoBold}}>No Data Found</Text>
      </View>
    );
  };
 
   return (
    <View style={{ flex: 1,}}>
    <AppHeader title={"Location Notification"}
    titleStyle={{ fontFamily: fontType.NunitoBold,}} onPressBack={() => navigation.pop()} />
    <FlatList
       data={locationTimeline}
       style={{marginBottom: '10%'}}
       keyExtractor={(item: any) => item._id.toString()}
       renderItem={({ item }) => renderReminderItem(item)} // Pass only `item`, not entire object
       contentContainerStyle={{paddingBottom: 40}}
       ListEmptyComponent={emptyList}
       extraData={locationTimeline}
     />
  </View>
   
   );
 };
 
 
 export default LocationNotification;
 