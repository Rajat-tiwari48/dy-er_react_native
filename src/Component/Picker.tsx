import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { colors, fontSize, fontType, matrics } from '../Theme';
import Colors from "../Theme/Colors";

const Picker = (props) => {
  const itemHeight = 35;
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);

  const { data, selectText, defaultValue } = props;

  // Find the index of the default value
  const defaultIndex = data.findIndex((item) => item[selectText] === defaultValue);

  useEffect(() => {
    // Scroll to the default index when the component mounts
    if (defaultIndex !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ animated: true, index: defaultIndex });
      scrollY.setValue(defaultIndex * itemHeight); // Set scrollY value
    }
  }, [defaultIndex]);

  const renderItem = ({ item, index }) => {
    const inputRange = [
      (index - 2) * itemHeight,
      (index - 1) * itemHeight,
      index * itemHeight,
    ];

    const scale = scrollY.interpolate({
      inputRange,
      outputRange: [0.8, 1.2, 0.8],
    });

    return (
      <Animated.View
        style={[
          { height: itemHeight, transform: [{ scale }] },
          styles.animatedContainer,
        ]}
      >
        <Text style={styles.pickerItem}>{item[selectText]}</Text>
      </Animated.View>
    );
  };

  const modifiedItems = ['', ...data, ''];

  const momentumScrollEnd = (event) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / itemHeight);
    props.selectedItem(data[index]);
  };

  return (
    <View style={styles.view}>
      <View style={{ height: itemHeight * 3, width: '100%' }}>
        <Animated.FlatList
          ref={flatListRef}
          data={modifiedItems}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          onMomentumScrollEnd={momentumScrollEnd}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
          getItemLayout={(_, index) => ({
            length: itemHeight,
            offset: itemHeight * index,
            index,
          })}
        />
        <View style={[styles.indicatorHolder, { top: itemHeight }]}>
          <View style={[{ marginTop: itemHeight }]} />
        </View>
      </View>
    </View>
  );
};

export default Picker;

const styles = StyleSheet.create({
  pickerItem: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.hex_000,
  },
  view: {
    height: (matrics.screenAverage * 15) / 100,
    bottom: 0,
    position: 'absolute',
    width: '100%',
  },
  indicatorHolder: {
    position: 'absolute',
    width: '90%',
    zIndex: -1,
    backgroundColor: colors.color4,
    alignSelf: 'center',
    borderRadius: 10,
  },
  animatedContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  buttonText: {
    color: Colors.hex_007AFF,
    fontWeight: '600',
    fontSize: fontSize.font16,
  },
});
