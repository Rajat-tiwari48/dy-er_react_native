import React, {useEffect, useRef} from 'react';
import {View, Text, Modal, Keyboard} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../Theme';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import styles from './Styles';
import PopupContainer from './PopupContainer';
import Colors from "../Theme/Colors";

const GooglePlaces = (props: any) => {
  const {
    isOpen,
    onClosed,
    onPress
  } = props
  const searchRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      // Open keyboard when the popup opens
      setTimeout(() => {
        searchRef.current?.setAddressText(''); // Reset the input to ensure focus works
        searchRef.current?.focus();
      }, 100); // Delay to ensure modal is fully open
    } else {
      // Close keyboard when the popup is closed
      Keyboard.dismiss();
    }
  }, [isOpen]);

  const handlePress = (data: any, details: any = null) => {
    // Close the keyboard after selecting a result
    Keyboard.dismiss();
    onPress(details);
  };


  return (
    <PopupContainer isOpen={isOpen} onClosed={onClosed}>
          <GooglePlacesAutocomplete
            ref={searchRef}
            // value={this.state.location == null ? "" : this.state.location}
            placeholder="Search"
            // placeholderTextColor={colors.baseBlack}
            minLength={2} // minimum length of text to search
            autoFocus={true}
            returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
            listViewDisplayed="auto" // true/false/undefined
            fetchDetails={true}
            renderDescription={row => row.description} // custom description render
            onFail={(err) => console.log(err)}
            onPress={handlePress}
            // getDefaultValue={() => this.state.location}
            query={{
              // key: 'AIzaSyBYxQ1SMubQRnA42MzMa1p3Y8ck6gR07eM',
              key: 'AIzaSyB-3Y4pu63r87hpTDQn_ZOr0Vq4ZO45FVI',
              language: 'en', // language of the results
              // components: 'country:sa',
              // types: '(cities)',

            }}
            styles={{
              textInputContainer: {
                width: '90%',
                alignItems: 'center',
                alignSelf: "center",
                marginTop: 20,
              },
              textInput: {
                paddingLeft: 20,
                color: colors.baseBlack,
                fontSize: fontSize.font14,
                fontFamily: fontType.NunitoMedium,
                backgroundColor: colors.inputBg,
                borderRadius: 50,
              },
              description: {
                fontFamily: fontType.NunitoBold,
                color: colors.baseBlack,
              },
              predefinedPlacesDescription: {
                color: Colors.hex_1faadb,
              },
            }}
            nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
            GoogleReverseGeocodingQuery={
              {
                // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
              }
            }
            GooglePlacesSearchQuery={{
              // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
              rankby: 'distance',
              // types: 'food'
            }}
            filterReverseGeocodingByTypes={[
              'sublocality',
              'administrative_area_level_1',
            ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
            debounce={200} // debounce the requests in ms. Set to 0 to remove debounce. By default 0ms.
            enablePoweredByContainer={false}
            keepResultsAfterBlur={false}
          />
    </PopupContainer>
  );
};

export default GooglePlaces;
