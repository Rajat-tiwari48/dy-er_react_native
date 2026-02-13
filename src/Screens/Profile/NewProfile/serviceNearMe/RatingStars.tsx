import React from 'react';
import {View, TouchableOpacity, StyleSheet, Animated} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Colors from "../../../../Theme/Colors";

interface RatingProps {
  rating: number;
  setRating: (value: number) => void;
  size?: number;
}

const RatingStars: React.FC<RatingProps> = ({rating, setRating, size = 30}) => {
  const animatedScale = new Animated.Value(1);

  const handlePress = (value: number) => {
    setRating(value);

    // Small scale animation on press
    Animated.sequence([
      Animated.timing(animatedScale, {
        toValue: 1.3,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(animatedScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map(star => (
        <TouchableOpacity
          key={star}
          onPress={() => handlePress(star)}
          activeOpacity={0.6}>
          <Animated.View style={{transform: [{scale: animatedScale}]}}>
            <Icon
              name={star <= rating ? 'star' : 'star-o'}
              size={size}
              color={star <= rating ? Colors.hex_FFC107 : Colors.hex_C7C7C7}
            />
          </Animated.View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RatingStars;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
});
