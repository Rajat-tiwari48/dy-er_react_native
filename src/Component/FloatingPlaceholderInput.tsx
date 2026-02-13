import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';
import { fontSize } from "../Theme/Fonts";
import Colors from "../Theme/Colors";

const FloatingPlaceholderInput = ({ placeholder, value, onChangeText }) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = new Animated.Value(value ? 1 : 0);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  };

  const placeholderStyle = {
    position: 'absolute',
    left: 10,
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [15, -10], // Adjusts placeholder's vertical position
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12], // Adjusts placeholder's font size
    }),
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [Colors.hex_aaa, Colors.hex_6200ee], // Change placeholder color on focus
    }),
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={placeholderStyle}>{placeholder}</Animated.Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={styles.input}
        selectionColor={Colors.hex_6200ee}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginVertical: 10,
    borderWidth: 1,
    borderColor: Colors.hex_ccc,
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 50,
    justifyContent: 'center',
  },
  input: {
    height: 40,
    fontSize: fontSize.font16,
    color: Colors.hex_000,
    paddingTop: Platform.OS === 'android' ? 10 : 0, // Adjust padding for platform
  },
});

export default FloatingPlaceholderInput;
