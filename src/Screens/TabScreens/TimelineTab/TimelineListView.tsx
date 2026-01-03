import React, {useEffect, useState} from 'react';
import {
  Alert,
  Linking,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  ToastAndroid,
  View,
  Text,
} from 'react-native';
import {CallsTab} from '../../../Component';
import {useDispatch, useSelector} from 'react-redux';
import {getGlobalTimeline} from '../../../Redux/Actions/UserAction';
import LoadingView from '../../../Component/LoadingView';
import SuggestionBox from './SuggestionBox';
import {ScrollView} from 'react-native-gesture-handler';
import Geolocation, {GeoPosition} from 'react-native-geolocation-service';

const TimelineListView = React.memo((props: any) => {
  console.log('============= Timeline LISTVIEW ==============');

  const dispatch = useDispatch();
  const globalTimelineData = useSelector(
    (state: any) => state.user.globalTimelineData,
  );

  const globalTimelineCallNote = useSelector(
    (state: any) => state.user.globalTimelineCallNote,
  );
  const globalTimelineLocation = useSelector(
    (state: any) => state.user.globalTimelineLocation,
  );
  const globalTimelineContacts = useSelector(
    (state: any) => state.user.globalTimelineContacts,
  );
  const globalTimelineReminders = useSelector(
    (state: any) => state.user.globalTimelineReminders,
  );
  const globalTimelineLoading = useSelector(
    (state: any) => state.user.globalTimelineLoading,
  );
  const globalTimelineCurrentPage = useSelector(
    (state: any) => state.user.globalTimelineCurrentPage,
  );
  const isGlobalTimelineListEnd = useSelector(
    (state: any) => state.user.isGlobalTimelineListEnd,
  );
  const suggestions = useSelector((state: any) => state.user.suggestions);
  const [lat, setLat] = useState(0.0);
  const [lng, setLng] = useState(0.0);

  console.log('global' + JSON.stringify(globalTimelineReminders));

  const [selectedTab, setSelectedTab] = useState('tab0');
  // console.log("suggestions==>",JSON.stringify(suggestions));

  const tabs = [
    {id: 'tab0', title: 'Everything'},
    {id: 'tab1', title: 'Call Notes'},
    {id: 'tab2', title: 'Location'},
    {id: 'tab3', title: 'Contacts'},
    {id: 'tab4', title: 'Reminder'},
  ];

  useEffect(() => {
    console.log('selected_tab' + selectedTab);
    getLocation();
  }, [selectedTab]);

  const getLocation = async () => {
    const hasPermission = await hasLocationPermission();

    if (!hasPermission) {
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        setLat(position.coords.latitude);
        setLng(position.coords.longitude);
      },
      error => {},
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        distanceFilter: 0,
        forceRequestLocation: true,
        forceLocationManager: false,
        showLocationDialog: true,
      },
    );
  };

  const hasPermissionIOS = async () => {
    const openSetting = () => {
      Linking.openSettings().catch(() => {
        Alert.alert('Unable to open settings');
      });
    };
    const status = await Geolocation.requestAuthorization('whenInUse');

    if (status === 'granted') {
      return true;
    }

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    }

    if (status === 'disabled') {
      Alert.alert(
        `Turn on Location Services to allow TelePhone App to determine your location.`,
        '',
        [
          {text: 'Go to Settings', onPress: openSetting},
          {text: "Don't Use Location", onPress: () => {}},
        ],
      );
    }

    return false;
  };

  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const hasPermission = await hasPermissionIOS();
      return hasPermission;
    }

    if (Platform.OS === 'android' && Platform.Version < 23) {
      return true;
    }

    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (hasPermission) {
      return true;
    }

    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    if (status === PermissionsAndroid.RESULTS.DENIED) {
      ToastAndroid.show(
        'Location permission denied by user.',
        ToastAndroid.LONG,
      );
    } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      ToastAndroid.show(
        'Location permission revoked by user.',
        ToastAndroid.LONG,
      );
    }

    return false;
  };

  const onEndReached = () => {
    // if (!isGlobalTimelineListEnd)
    //   dispatch(
    //     getGlobalTimeline({
    //       page: globalTimelineCurrentPage + 1,
    //       lat: lat,
    //       long: lng,

    //     }),
    //   );
  };

  function currentdata(selectedTab: string) {
    console.log('selected_tab', selectedTab);

    switch (selectedTab) {
      case 'tab0':
        return globalTimelineData;
      case 'tab1':
        return globalTimelineCallNote;
      case 'tab2':
        return globalTimelineLocation;
      case 'tab3':
        return globalTimelineContacts;
      case 'tab4':
        return globalTimelineReminders;
    }
  }

  // function _onScroll(nativeEvent: any) {
  //   if (_isCloseToBottom(nativeEvent)) {
  //     /// your working
  //   }
  // }
  // const _isCloseToBottom = ({
  //   layoutMeasurement,
  //   contentOffset,
  //   contentSize,
  // }) => {
  //   var bool =
  //     layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
  //   return bool;
  // };

  return (
    <View style={styles.container}>
      <CallsTab
        data={tabs}
        selectedTab={selectedTab}
        onPress={(text: string) => setSelectedTab(text)}
      />
      <ScrollView style={{flex: 1}}>
        {selectedTab === 'tab0' && <SuggestionBox />}
        {/* {globalTimelineData.length === 0 && globalTimelineLoading ? (
          <LoadingView />
        ) : (
          <TimelineList
            type="global"
            data={currentdata(selectedTab)}
            onEndReached={onEndReached}
          />
        )} */}
      </ScrollView>
    </View>
  );
});

export default TimelineListView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "red"
  },
});
