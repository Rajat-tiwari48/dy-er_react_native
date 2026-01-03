import React, {useEffect, useRef} from 'react';
import {View, Text, FlatList, Pressable, StyleSheet} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../Theme';

const NumberTab = (props: any) => {
  const {data, onPress, selectedTab} = props;

  const flatListRef = useRef<any>(null);

  // Calculate the initial scroll index based on selectedTab
  const initialScrollIndex = data.findIndex((tab: any) => tab === selectedTab);

  // Scroll to the calculated position when the component mounts
  useEffect(() => {
    if (
      flatListRef.current &&
      initialScrollIndex >= 0 &&
      initialScrollIndex < data.length
    ) {
      flatListRef.current.scrollToIndex({
        index: initialScrollIndex,
        animated: true,
      });
    }
  }, [initialScrollIndex]);

  const renderItem = ({item, index}: any) => {
    return (
      <Pressable
        style={[
          styles.tabView,
          {
            backgroundColor:
              selectedTab == item ? colors.baseBlack : colors.callsTabBg,
          },
          index === 0 ? {marginLeft: 10} : {},
        ]}
        onPress={() => onPress(item)}>
        <Text
          style={[
            styles.tabTitle,
            {
              color:
                selectedTab == item ? colors.inputBg : colors.lightBlack,
            },
          ]}>
          {item}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.mainView}>
      <FlatList
        horizontal
        ref={flatListRef} // Attach ref to the FlatList
        showsHorizontalScrollIndicator={false}
        data={data}
        renderItem={renderItem}
        onScrollToIndexFailed={info => {
          console.warn('Scroll to index failed: ', info);
          setTimeout(() => {
            flatListRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
            });
          }, 100); // Retry after a delay
        }}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

export default NumberTab;

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginLeft:'3%'
  },
  tabView: {
    borderRadius: 20,
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 1.5) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginRight: 5,
  },
  tabTitle: {
    fontSize: fontSize.font15,
    fontFamily: fontType.NunitoRegular,
    paddingTop: '2%',
  },
});
