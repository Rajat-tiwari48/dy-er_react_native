// import React, { useEffect, useRef, useState } from 'react';
// import { View, Animated, Text, Easing, StyleSheet } from 'react-native';
// import { colors, fontSize, fontType, Icons, matrics } from '../Theme';
// import CustomImage from './CustomImage';

// const rotatingKeywords = [
//   "Electrician", "Plumber", "Mechanic", "Ambulance", "Laundry",
//   "Tutor",
// ];

// const ITEM_HEIGHT = 18; // Height of each text
// const ANIMATION_DURATION = 1500; // Time to move between words
// const PAUSE_DURATION = 500; // 0.5 sec pause on each word

// const AnimatedSearchBox = () => {
//   const animatedValue = useRef(new Animated.Value(0)).current;
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const startAnimation = () => {
//       Animated.sequence([
//         Animated.delay(10), // Pause before moving
//         Animated.timing(animatedValue, {
//           toValue: -1, // Move text
//           duration: 1500,
//           easing: Easing.inOut(Easing.ease),
//           useNativeDriver: true,
//         }),
//       ]).start(() => {
//         // Update index to move to the next word after animation completes
//         setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingKeywords.length);
//         animatedValue.setValue(0); // Reset animation for next transition
//         startAnimation(); // Restart animation loop
//       });
//     };

//     startAnimation(); // Start animation loop

//     return () => animatedValue.setValue(0); // Cleanup on unmount
//   }, []);

//   return (
//     <View style={styles.container}>
//       {/* Search Icon */}
//       <CustomImage source={Icons.search} style={styles.searchIcon} tintColor={colors.baseBlack} />

//       {/* Rotating Text Wrapper */}
//       <View style={styles.textWrapper}>
//         <Animated.Text style={{
//           ...styles.animatedText,
//           transform: [{
//             translateY: animatedValue.interpolate({
//               inputRange: [0, 1],
//               outputRange: [0, ITEM_HEIGHT], // Moves text down instead of up
//             }),
//           }],
//         }}>
//           {rotatingKeywords[currentIndex]}
//         </Animated.Text>
//       </View>
//     </View>
//   );
// };

// export default AnimatedSearchBox;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.hex_fff,
//     paddingHorizontal: 10,
//     width: (matrics.screenAverage * 20) / 100,
//     borderRadius: 20,
//     height: (matrics.screenAverage * 4) / 100,
//     elevation: 3, // Adds shadow for better UI
//     overflow: 'hidden', // Ensures smooth spinner effect
//   },
//   searchIcon: {
//     width:  (matrics.screenAverage * 2) / 100,
//     height:  (matrics.screenAverage * 2) / 100,
//     tintColor: colors.baseBlack,
//   },
//   textWrapper: {
//     height: ITEM_HEIGHT, // Fixed height for smooth scrolling
//     overflow: 'hidden',
//     justifyContent: 'center',
//     marginLeft: 10,
//   },
//   animatedText: {
//     fontFamily: fontType.NunitoRegular,
//     fontWeight: "600",
//     fontSize: fontSize.font12,
//     color: colors.baseBlack,
//     height: ITEM_HEIGHT, // Ensures each text fits properly
//     textAlignVertical: 'center',
//     textAlign: 'left',
//   },
// });


import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Text, StyleSheet, TouchableOpacity, Easing } from 'react-native';
// Keep your existing imports for Icons, Navigation, etc.
// import { SearchIcon, MicIcon } from '...path/to/icons'; 
// import { fontType, fontSize, colors } from '../Theme'; 
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SearchIcon from '../Assets/icn/search.svg';
import MicIcon from '../Assets/icn/mic.svg';
import { useNavigation } from '@react-navigation/native';
import Colors from "../Theme/Colors";
import { fontType, fontSize, colors } from '../Theme';

const rotatingKeywords = [
  "Electrician", "Plumber", "Mechanic", "Ambulance", "Laundry", "Tutor"
];

const TEXT_HEIGHT = 20; // Needs to match the font size/line height approximate

// 1. The Inner Animation Component
const RotatingPlaceholder = () => {
  const navigation = useNavigation<any>();
  const [index, setIndex] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startLoop = () => {
      Animated.sequence([
        Animated.delay(1500), // Wait 1.5s on the word
        Animated.timing(translateY, {
          toValue: -TEXT_HEIGHT, // Slide UP by one word height
          duration: 500, // Speed of the slide
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Animation finished:
        // 1. Update index to the next word
        setIndex((prev) => (prev + 1) % rotatingKeywords.length);
        // 2. Instantly reset position to 0 (user won't notice because the words swapped)
        translateY.setValue(0);
        // 3. Restart
        startLoop();
      });
    };

    startLoop();
  }, []);

  // Determine current and next word
  const currentWord = rotatingKeywords[index];
  const nextWord = rotatingKeywords[(index + 1) % rotatingKeywords.length];

  return (
    <View style={styles.textWrapper}>
      <Animated.View
        style={{
          transform: [{ translateY }],
        }}
      >
        {/* Render Current Word */}
        <Text style={styles.animatedText}>Search "{currentWord}"</Text>
        {/* Render Next Word (positioned below) */}
        <Text style={styles.animatedText}>Search "{nextWord}"</Text>
      </Animated.View>
    </View>
  );
};

// 2. Your Main Component Integration
const MySearchComponent = ({ navigation }: { navigation: any }) => {

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() =>
        navigation.navigate('ServiceSelectionScreen', {
          searchText: '',
        })
      }
      style={styles.searchContainer}
    >
      {/* 1. Existing Search Icon */}
      <SearchIcon width={20} height={20} />

      {/* 2. REPLACED TextInput with RotatingPlaceholder */}
      <View style={{ flex: 1, paddingHorizontal: 10 }} pointerEvents="none">
        <RotatingPlaceholder />
      </View>

      {/* 3. Existing Mic Icon */}
      <MicIcon width={18.33} height={18.33} />
    </TouchableOpacity>
  );
};

export default MySearchComponent;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp('4%'),
    borderWidth: 1.5,
    borderColor: Colors.hex_E5E5E5,
    marginBottom: hp('1%'),
    paddingHorizontal: wp('3%'),
    height: hp('5.5%'),
  },
  textWrapper: {
    height: TEXT_HEIGHT, // Limits view to show only one line
    overflow: 'hidden',  // Hides the "Next Word" until it slides in
    justifyContent: 'flex-start',
  },
  animatedText: {
    height: TEXT_HEIGHT, // Fixed height for calculation
    lineHeight: TEXT_HEIGHT, // Centers text vertically in its slot
    // Your Font Styles:
    fontFamily: fontType.NunitoRegular, // fontType.NunitoRegular
    fontSize: fontSize.font14, // fontSize.font12 or 14
    color: Colors.hex_A3A3A3, // The placeholder color you wanted
    textAlignVertical: 'center',
  },
});