// NetworkStatus.js
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import NetInfo from '@react-native-community/netinfo';
import { setNetworkStatus } from '../../Redux/Actions/NetworkActions';

const NetworkStatus = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Get initial connection status
    NetInfo.fetch().then(state => {
      dispatch(setNetworkStatus(state.isConnected));
    });

    // Subscribe to network status changes
    const unsubscribe = NetInfo.addEventListener(state => {
      dispatch(setNetworkStatus(state.isConnected));
    });

    // Cleanup subscription on component unmount
    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return null; // This is a background monitoring component
};

export default NetworkStatus;
