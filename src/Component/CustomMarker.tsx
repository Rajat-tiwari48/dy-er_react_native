import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { Icons } from '../Theme';

class CustomMarker extends React.Component {
  render() {
    return (
      <Image
        style={styles.image}
        source={Icons.slide}
        resizeMode="contain"
      />
    );
  }
}

const styles = StyleSheet.create({
  image: {
    height: 32,
    width: 32,
  },
});

export default CustomMarker;