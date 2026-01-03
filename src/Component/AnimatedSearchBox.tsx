import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Text, Easing, StyleSheet } from 'react-native';
import { colors, fontSize, fontType, Icons, matrics } from '../Theme';
import CustomImage from './CustomImage';

const rotatingKeywords = [
  "Electrician", "Plumber", "Mechanic", "Ambulance", "Laundry",
  "Tutor",
];

const ITEM_HEIGHT = 18; // Height of each text
const ANIMATION_DURATION = 1500; // Time to move between words
const PAUSE_DURATION = 500; // 0.5 sec pause on each word

const AnimatedSearchBox = () => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const startAnimation = () => {
      Animated.sequence([
        Animated.delay(10), // Pause before moving
        Animated.timing(animatedValue, {
          toValue: -1, // Move text
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Update index to move to the next word after animation completes
        setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingKeywords.length);
        animatedValue.setValue(0); // Reset animation for next transition
        startAnimation(); // Restart animation loop
      });
    };

    startAnimation(); // Start animation loop

    return () => animatedValue.setValue(0); // Cleanup on unmount
  }, []);

  return (
    <View style={styles.container}>
      {/* Search Icon */}
      <CustomImage source={Icons.search} style={styles.searchIcon} tintColor={colors.baseBlack} />

      {/* Rotating Text Wrapper */}
      <View style={styles.textWrapper}>
        <Animated.Text style={{
          ...styles.animatedText,
          transform: [{
            translateY: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, ITEM_HEIGHT], // Moves text down instead of up
            }),
          }],
        }}>
          {rotatingKeywords[currentIndex]}
        </Animated.Text>
      </View>
    </View>
  );
};

export default AnimatedSearchBox;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    width: (matrics.screenAverage * 20) / 100,
    borderRadius: 20,
    height: (matrics.screenAverage * 4) / 100,
    elevation: 3, // Adds shadow for better UI
    overflow: 'hidden', // Ensures smooth spinner effect
  },
  searchIcon: {
    width:  (matrics.screenAverage * 2) / 100,
    height:  (matrics.screenAverage * 2) / 100,
    tintColor: colors.baseBlack,
  },
  textWrapper: {
    height: ITEM_HEIGHT, // Fixed height for smooth scrolling
    overflow: 'hidden',
    justifyContent: 'center',
    marginLeft: 10,
  },
  animatedText: {
    fontFamily: fontType.NunitoRegular,
    fontWeight: "600",
    fontSize: fontSize.font12,
    color: colors.baseBlack,
    height: ITEM_HEIGHT, // Ensures each text fits properly
    textAlignVertical: 'center',
    textAlign: 'left',
  },
});
