import {FlashList} from '@shopify/flash-list';
import React, {useEffect} from 'react';
import {View, Text, FlatList} from 'react-native';
import ContactView from './ContactView';
import LocationView from './LocationView';
import CallNoteView from './CallNoteView';
import ReminderView from './ReminderView';
import {useDispatch} from 'react-redux';
import {matrics} from '../../Theme';
import socket from '../../Utils/socket';
import {updateProfileTimeline} from '../../Redux/Actions/UserAction';
import EmptyListView from '../EmptyListView';
import RequestPending from './RequestPending';
import NotificationView from './NotificationView';
import SuggestionBox from '../../Screens/TabScreens/TimelineTab/SuggestionBox';
import CallerCityView from './CallerCityView';
import ContactExchange from './ContactExchange';
import StatusReply from './StatusReply';
import ReminderViewNew from './RemiderViewNew';
import styles from './Style';
import NotifyMessage from './NotifyMessage';

const TimelineList = (props: any) => {
  const {data, type, onEndReached,localData,conversationID} = props;

  // console.log("type",type);
  
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("check messageReceived");
    // Use a flag to ensure we don't process the message multiple times
    const handleMessageReceived = (data: any) => {
      console.log("messageReceived", JSON.stringify(data));
      console.log("dataaa", JSON.stringify(data.conversationId));
      console.log("localData", JSON.stringify(localData));
      console.log("conversationID", conversationID);
      // alert(conversationID)

      // Check if the message is from the correct conversation
      if (conversationID === data.conversationId) {
        console.log("into convo");
        
        // Dispatch the action if the condition is true
        dispatch(updateProfileTimeline(data));
      }
    };

    console.log("check messageReceived");
    // Subscribe to the socket event
    socket.on('messageReceived', handleMessageReceived);
    console.log("check messageReceived");
    
    socket.on("disconnect", (reason) => 
      {
       console.log("disconnect",reason);
         
      });
 
      socket.on('connect_error', function(error)
      {
        console.log("connect_error",error.message);
      });

    // Cleanup function to remove the listener when the component unmounts
    return () => {
      socket.off('messageReceived', handleMessageReceived);
    };
  }, [socket, conversationID, dispatch, localData]); // Dependencies to ensure that effect runs when relevant values change


  

  const renderItem = ({item, index}: any) => {
    // console.log("item",item.type);
    
    
    switch (item.type) {
      case 'footer': 
      return <Text style={styles.cardTime}>{item.footer}</Text>

      case 'contact':
        return <ContactView item={item} type={type} localData={localData}/>;

      case 'location':
        return <LocationView item={item} type={type} localData={localData}/>;

      case 'callnote':
        return <CallNoteView item={item} type={type} localData={localData}/>;

      case 'friendRequest':
        return <RequestPending item={item} type={type} localData={localData}/>;

      case 'notification':
        return <NotificationView item={item} type={type} localData={localData}/>;

      case 'statusReply':
        return <StatusReply item={item} type={type} localData={localData}/>;

      case 'exchangeRequest':
        return <ContactExchange item={item} type={type} localData={localData}/>;

      case 'reminder':
        return <ReminderViewNew item={item} type={type} localData={localData} />;

        case 'notificationRecieved':
          return <NotifyMessage item={item} type={type} localData={localData} />;

      default:
        return <ReminderViewNew item={item} type={type} localData={localData} />;
    }
  };
  

  const separator = () => {
    return <View style={{height: (matrics.screenAverage * 4) / 100}} />;
  };

  if (data.length < 1) {
    return <EmptyListView title="Your Timeline is Empty" />;
  }

  return (
    <View style={{ flex: 1 }}>
      {/* <SuggestionBox /> */}
      {/* {console.log("data lengtg")    } */}
      <FlatList
       style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        data={data}
        extraData={data}
        inverted={type === 'global' ? false : true}
        renderItem={renderItem}
        // ListHeaderComponent={<SuggestionBox/>}
        estimatedItemSize={200}
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        removeClippedSubviews={false}
keyboardDismissMode="on-drag"
keyboardShouldPersistTaps="handled"
  contentContainerStyle={{
        paddingTop: type === 'global' ? 10 : 80,
        paddingBottom: type === 'global' ? 80 : 10,
      }}
        keyExtractor={(item, index) => item._id ? item._id.toString() : index.toString()}
      />
    </View>
  );
};

export default TimelineList;
