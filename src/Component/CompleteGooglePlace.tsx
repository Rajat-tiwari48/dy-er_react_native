import React, { useRef, useState } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Alert, Platform, PermissionsAndroid, ToastAndroid, ActivityIndicator } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Geolocation from 'react-native-geolocation-service';
import { Linking ,Modal } from 'react-native';
import axios from 'axios';
import { colors, fontSize, fontType, Icons } from '../Theme';
import PopupContainer from './PopupContainer';
import Colors from "../Theme/Colors";

const CompleteGooglePlace = (props: any) => {
  const { isOpen, onClosed, onPress } = props;
  const searchRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const getCityName = async (latitude: number, longitude: number) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyB-3Y4pu63r87hpTDQn_ZOr0Vq4ZO45FVI`
      );
      console.log("result",JSON.stringify(response));
      const data = response.data;
      
      if (data.status === 'OK' || data.status === 200) {
        // Extract city name from the response
        let details = data.results[0]
       
        
           onPress(details)
        // if (cityComponent) {
        //   const cityName = cityComponent.long_name;
        //   console.log('City Name:', cityName);
        //   return cityName;
        // } else {
        //   console.warn('Locality not found in address components.');
        // }
      }
    } catch (error) {
      console.error('Error fetching city name:', error);
    } finally {
      setLoading(false);
    }
    return '';
  };

  const getLocation = async () => {
    if (await hasLocationPermission()) {
      setLoading(true);
      Geolocation.getCurrentPosition(
        async (position) => {
          console.log("pos",JSON.stringify(position));
          
          await getCityName(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          setLoading(false);
          console.error('Error detecting location:', error);
        },
        {
          accuracy: { android: 'high', ios: 'best' },
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
          distanceFilter: 0,
          forceRequestLocation: true,
          forceLocationManager: false,
          showLocationDialog: true,
        }
      );
    }
  };

  const hasPermissionIOS = async () => {
    const status = await Geolocation.requestAuthorization('whenInUse');
    if (status === 'granted') return true;

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    } else if (status === 'disabled') {
      Alert.alert(
        'Turn on Location Services to allow this app to determine your location.',
        '',
        [
          { text: 'Go to Settings', onPress: () => Linking.openSettings().catch(() => Alert.alert('Unable to open settings')) },
          { text: "Don't Use Location" },
        ]
      );
    }
    return false;
  };

  const hasLocationPermission = async () => {
    if (Platform.OS === 'ios') return await hasPermissionIOS();
    if (Platform.OS === 'android' && Platform.Version < 23) return true;

    const hasPermission = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
    if (hasPermission) return true;

    const status = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
    if (status === PermissionsAndroid.RESULTS.GRANTED) return true;

    ToastAndroid.show(
      status === PermissionsAndroid.RESULTS.DENIED
        ? 'Location permission denied by user.'
        : 'Location permission revoked by user.',
      ToastAndroid.LONG
    );
    return false;
  };

  return (
    <PopupContainer isOpen={isOpen} onClosed={onClosed}>
      <View style={styles.searchContainer}>
      <GooglePlacesAutocomplete
          ref={searchRef}
          placeholder="Search"
          minLength={2}
          returnKeyType="search"
          listViewDisplayed="auto"
          fetchDetails={true}
           avoidKeyboard={true} 
          
          renderDescription={row => row.description}
          onFail={(err) => console.log(err)}
          onPress={(data, details = null) => {
            if (details) {
              // const { lat, lng } = details.geometry.location;
              // console.log('Latitude:', lat, 'Longitude:', lng);
              onPress(details);
            }
          }}
          query={{
            key: 'AIzaSyB-3Y4pu63r87hpTDQn_ZOr0Vq4ZO45FVI',
            language: 'en',
          }}
          styles={autoCompleteStyles}
          nearbyPlacesAPI="GooglePlacesSearch"
          GoogleReverseGeocodingQuery={{}}
           keyboardShouldPersistTaps="always" 
          GooglePlacesSearchQuery={{ rankby: 'distance' }}
          debounce={200}
          enablePoweredByContainer={false}
          keepResultsAfterBlur={false}
        />
        <TouchableOpacity onPress={getLocation} style={styles.locationButton}>
          {loading ? (
            <ActivityIndicator size="small" color={colors.lightBlue} />
          ) : (
            <Image source={Icons.target} style={styles.locationIcon} />
          )}
        </TouchableOpacity>
      </View>
    </PopupContainer>
  );
};

export default CompleteGooglePlace;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    marginTop: '3%',
  },
  locationButton: {
    padding: 4,
    marginTop: '7%',
    marginRight: '5%',
  },
  locationIcon: {
    width: 24,
    height: 24,
    tintColor: colors.baseBlack,
  },
});

const autoCompleteStyles = {
  textInputContainer: {
    flexDirection: 'row',
    width: '90%',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: '5%',
    backgroundColor: colors.inputBg,
    borderRadius: 50,
  },
  textInput: {
    flex: 1,
    paddingLeft: 20,
    color: colors.baseBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoMedium,
    backgroundColor: 'transparent',
  },
  description: {
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
  },
  predefinedPlacesDescription: {
    color: Colors.hex_1faadb,
  },
};
