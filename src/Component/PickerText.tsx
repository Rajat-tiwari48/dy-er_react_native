import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, Animated, FlatList } from 'react-native';
import Colors from "../Theme/Colors";
import { fontSize } from "../Theme/Fonts";

const PickerText = ({ data, selectText, defaultValue, selectedItem }) => {
  const itemHeight = 25;
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const scrollIndex = useRef(0);

  // Find the index of the default value
  const defaultIndex = data.findIndex((item) => item[selectText] === defaultValue);

  useEffect(() => {
    if (defaultIndex !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ animated: true, index: defaultIndex });
      scrollY.setValue(defaultIndex * itemHeight);
    }
  }, [defaultIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (flatListRef.current) {
        scrollIndex.current += 1;
        if (scrollIndex.current >= data.length) {
          scrollIndex.current = 0;
        }

        flatListRef.current.scrollToIndex({ animated: true, index: scrollIndex.current });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [data]);

  const renderItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * itemHeight,
      index * itemHeight,
      (index + 1) * itemHeight,
    ];

    const opacity = scrollY.interpolate({
      inputRange,
      outputRange: [0.3, 1, 0.3], // Center text is fully visible, others fade out
      extrapolate: 'clamp',
    });

    const scale = scrollY.interpolate({
      inputRange,
      outputRange: [0.8, 1.2, 0.8], // Center text is slightly enlarged
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          { height: itemHeight, transform: [{ scale }], opacity },
          styles.animatedContainer,
        ]}
      >
        <Text style={styles.pickerItem}>{item[selectText]}</Text>
      </Animated.View>
    );
  };

  return (
    <View style={styles.view}>
      <View style={{ height: itemHeight * 2, width: '100%', overflow: 'hidden' }}>
        <FlatList
          ref={flatListRef}
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          scrollEventThrottle={16}
          getItemLayout={(_, index) => ({
            length: itemHeight,
            offset: itemHeight * index,
            index,
          })}
        />
        <View style={styles.indicatorHolder} />
      </View>
    </View>
  );
};

export default PickerText;

const styles = StyleSheet.create({
  pickerItem: {
    fontSize: fontSize.font16,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.hex_000,
  },
  view: {
    height: 15,
    backgroundColor: 'transparent', // Transparent background
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorHolder: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 35, // Same as itemHeight
   
    zIndex: 100,
    borderRadius: 5,
  },
  animatedContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});
