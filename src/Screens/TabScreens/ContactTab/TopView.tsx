import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import mainStyle from '../../../Theme/Styles';
import HomeNotification from '../../../Component/HomeNotification';
import {fontSize} from '../../../Theme';
import {callApi} from '../../../Utils/ApiConfig';

const TopView = React.memo(({}) => {
  const [modal, setModal] = useState(false);
  const [type, setType] = useState('');

  useEffect(() => {
    callApi('notificationItem', 'GET', {})
      .then(response => {
        //   console.log("notificationItem",response);
        if (response.status === 'success') {
          setType(response.data);
          setModal(true);
        }
      })
      .catch(error => {});
  }, []);

  return (
    <View style={mainStyle.topBlankView}>
      {/* <HomeNotification
        isOpen={modal}
        onClosed={() => setModal(false)}
        type={type}
      /> */}
    </View>
  );
});

export default TopView;
