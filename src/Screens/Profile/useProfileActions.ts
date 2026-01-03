import {NativeModules, Platform, Linking} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  UPDATE_SPAM_STATUS,
  UPDATE_BLOCK_STATUS,
  SET_CONTACTS,
} from '../../Redux/Constants';
import {
  convertToTimestamp,
  showMessage,
  hasLocationPermission,
} from '../../Utils';
import Geolocation from 'react-native-geolocation-service';
import socket from '../../Utils/socket';

const {CallModule, AlarmModule, DemoClass} = NativeModules;

export const useProfileActions = (
  localData: any,
  dialNumber: string | null,
  navigation: any,
) => {
  const dispatch = useDispatch();
  const contactData = useSelector((s: any) => s.deviceData.contactData);
  const userData = useSelector((s: any) => s.user.userData);

  /* ---------------- CALL ---------------- */
  const onCall = (callingSim = true) => {
    if (!dialNumber) return showMessage('Phone number not available');
    if (Platform.OS === 'android') {
      DemoClass.MakeACall(dialNumber, callingSim ? '0' : '1');
    } else {
      Linking.openURL(`tel:${dialNumber}`);
    }
  };

  /* ---------------- DELETE ---------------- */
  const deleteContact = () => {
    CallModule.deleteContact(
      String(localData?.recordID),
      String(dialNumber),
      () => {
        const index = contactData.findIndex(
          (v: any) => v.phoneNumber === dialNumber,
        );
        if (index !== -1) {
          const arr = [...contactData];
          arr.splice(index, 1);
          dispatch({type: SET_CONTACTS, data: arr});
        }
        showMessage('Contact Deleted');
        navigation.goBack();
      },
      (err: any) => showMessage(err),
    );
  };

  /* ---------------- SPAM ---------------- */
  const spamUser = (type: 'spam' | 'unspam') => {
    const payload = {
      token: userData.token,
      spamNumber: dialNumber,
      data: {...localData, isSpam: type === 'spam'},
      type,
    };
    socket.emit('createSpamNumber', payload, (res: any) => {
      dispatch({
        type: UPDATE_SPAM_STATUS,
        data: {...localData, isSpam: type === 'spam'},
      });
      showMessage(res.message || 'Updated');
    });
  };

  /* ---------------- BLOCK ---------------- */
  const blockUser = (type: 'block' | 'unblock') => {
    dispatch({
      type: UPDATE_BLOCK_STATUS,
      data: {...localData, isBlock: type === 'block'},
    });
    showMessage(`User ${type}ed`);
  };

  /* ---------------- REMINDER ---------------- */
  const setReminder = (note: string, time: any) => {
    const triggerAt = convertToTimestamp(time);
    AlarmModule.setReminder(
      localData.firstName,
      note,
      triggerAt,
      dialNumber,
    );
    showMessage('Reminder set');
  };

  /* ---------------- LOCATION ---------------- */
  const shareLocation = async () => {
    const granted = await hasLocationPermission();
    if (!granted) return showMessage('Permission denied');

    Geolocation.getCurrentPosition(pos => {
      const url = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
      Linking.openURL(`sms:${dialNumber}?body=${url}`);
    });
  };

  return {
    onCall,
    deleteContact,
    spamUser,
    blockUser,
    setReminder,
    shareLocation,
  };
};
