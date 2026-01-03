import React, {useState} from 'react';
import {View, Text, Pressable} from 'react-native';
import styles from './Style';
import CustomImage from '../CustomImage';
import {Icons, colors, matrics} from '../../Theme';
import {formatDate, formatDateTimeline, showMessage} from '../../Utils';
import {useDispatch, useSelector} from 'react-redux';
import socket from '../../Utils/socket';
import ContactNotified from '../ContactNotified';
import {callApi} from '../../Utils/ApiConfig';
import {getGlobalTimeline} from '../../Redux/Actions/UserAction';
import LongPressDeleteAlert from '../PopUp/LongPressDeleteAlert';

const NotificationView = (props: any) => {
  const {type, item} = props;

  console.log("item",JSON.stringify(item));
  const [isdelete,setDelete] =useState(false)

  const userData = useSelector((state: any) => state.user.userData);
  const [status, setStatus] = useState(item.eventData.status);
  // const [item,setItem]=useState(props.)
  const [select, setSelect] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(false);

  // console.log("NotificationView",JSON.stringify(item.eventData));

  const allowReq = () => {
    setLoading(true);
    if (!socket.connected) {
      showMessage('Oops, Socket not connected');
      return;
    }
    const body = {
      type: 'notification',
      timeline_id: item._id,
      status: 'notify',
      token: userData.token,
    };

    socket.emit('updateLocationStatus', body, acceptRes);
  };
  const acceptRes = (response: any) => {
    console.log('ddddddddd', JSON.stringify(response));
    setData(response.data);
    setLoading(false);
    setStatus('accept');
    setSelect(true);
  };
  const rejectReq = () => {
    const body = {
      type: 'notification',
      timeline_id: item._id,
      status: 'ignore',
      token: userData.token,
    };

    console.log("bodyyyy",JSON.stringify(body));
    
    socket.emit('updateLocationStatus', body, rejectRes);
  };

  const SendIdtoWeb = (data: any) => {
    setSelect(false);

    //  if (!socket.connected) {
    //   showMessage('Oops, Socket not connected');
    //   return;
    // }
    // const body = {
    //   notification_id: item._id ,
    //   recievers:data,
    //   status: 'notify',
    //   token: userData.token,
    // };

    // socket.emit('updateLocationStatus', body, acceptRes);
  };

  const rejectRes = (response: any) => {
    console.log("resssonse location",JSON.stringify(response));
    
    showMessage(response.message)
    setStatus('ignore');
    //  showMessage("Oops, Socket not connected")
  };

  const NotifiedList = () => {
    console.log("itemmmmm",JSON.stringify(item));
    
    let list = item.eventData.notifiedList;
    console.log('list', JSON.stringify(list));

    // if(list.length>0){
    setData(list);
    setLoading(false);
    setSelect(true);
    // }
  };
  const dispatch = useDispatch();

  const DeleteItem = () => {
    let body = {timelineId: item._id};
    // console.log("body : ",body);

    callApi('deleteTimeline', 'POST', body)
      .then(response => {
        console.log('response : ', response);

        if (response.status === 'success') {
          dispatch(getGlobalTimeline({page: 1, type: 'locationNotification'}));
        }

        // dispatch(getGlobalTimeline({page: 1}));
      })
      .catch(error => {
        console.log('error : ', error);
      });
  };

  return (
    <>
      <View>
        {type === 'list' && 
      <Text style={styles.time}>
              {formatDateTimeline(item.createdAt)}
            </Text>
            }
        <View
          style={
            type === 'global' || 'list'
              ? [
                  styles.timelineCardView,
                  {marginVertical: (matrics.screenWidth * 2) / 100},
                ]
              : styles.privateTimeline
          }>
              
          <View style={[styles.cardTypeInfo, {alignItems: 'flex-start'}]}>
            
            <CustomImage
              source={Icons.bell}
              style={[styles.msgIcon, {marginTop: '2%'}]}
            />
            <View style={{}}>
              <Text style={styles.notification_text}>
                {'You are in '}
                {item.eventData.cityname}
                {' now.'}
              </Text>
              <Text style={styles.notification_text}>
                {'Want to notify your friends ?'}
              </Text>
            </View>
            {type !== 'global' && (
              <Pressable
                onPress={() => setDelete(true)}
                style={[styles.msgIcon, {marginTop: '2%', marginLeft: '25%'}]}>
                <CustomImage source={Icons.delete} style={[styles.msgIcon]} />
              </Pressable>
            )}
          </View>
          {status === 'pending' ? (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginHorizontal: '8%',
              }}>
              <Text style={styles.viewSaveButton} onPress={allowReq}>
                {loading ? 'Loading...' : 'Notify'}
              </Text>
              <Text style={styles.viewSaveButton} onPress={rejectReq}>
                Ignore
              </Text>
            </View>
          ) : (
            <>
           
            {status !== 'ignore' ? 
            <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginHorizontal: '8%',
            }}>
            <Text style={[styles.viewSaveButton, {color: colors.gray}]}
                  >
              {'Notified'}
            </Text>
            <Text style={styles.viewSaveButton} 
            onPress={()=>  NotifiedList()}>
              {"View List"}
            </Text>
          </View>
          :
              <Text
                style={[styles.viewSaveButton, {color: colors.gray}]}
                onPress={() => {
                  status === 'ignore' ? null : NotifiedList();
                }}>
                {status === 'ignore' ? 'Ignored' : 'Notifed'}
              </Text>
          }

            </>
          )}
         
        </View>
       
      </View>

      <ContactNotified
        isOpen={select}
        data={data}
        onClosed={() => setSelect(false)}
        onPress={(data: any) => SendIdtoWeb(data)}
      />

          <LongPressDeleteAlert
              visible={isdelete}
              onClosed={()=>setDelete(false)}    
              onPress={() => DeleteItem()}
                />
    </>
  );
};

export default NotificationView;
