import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import PagerView from 'react-native-pager-view';
import { colors, fontSize, fontType } from '../Theme';
import Colors from "../Theme/Colors";

const TabView = ({ children, tabNames, tabIndex, onTabChange, disableTabSwitching }) => {
  const pagerView = useRef();
  console.log("tabIndex",tabIndex);
  
  
  const [state, setState] = useState({
    index: tabIndex
  });

  //
  useEffect(() => {
    setState({ index: tabIndex });
    // console.log("tabbindex",tabIndex);

    
  
    const timer = setTimeout(() => {
      if (pagerView) {
         
          index = 0;
          // pagerView.current.setPageWithoutAnimation(0);
      }
  }, 1000);
  
    
    
  }, [tabIndex]);

  const onPageSelected = (event) => {
    const index = event.nativeEvent.position;
    setState({ index });
    if (onTabChange) {
      onTabChange(index);
    }
  };

  const handlePress = (index) => {
    if (!disableTabSwitching) {
      setState({ index });
      if (pagerView.current) {
        pagerView.current.setPage(index);
      }
      if (onTabChange) {
        onTabChange(index);
      }
    }
  };

  return (
    <View style={styles.containerStyle}>
      <View style={styles.tabHeader}>
        {tabNames.map((item, index) => (
          <Pressable key={index} onPress={() => handlePress(index)} style={styles.tabStyle}>
            <Text style={index === state.index ? styles.activeTextStyle : styles.textStyle}>{item}</Text>
            {index === state.index && <View style={styles.indicator}></View>}
          </Pressable>
        ))}
      </View>
      <PagerView
        style={styles.pagerViewStyle}
        orientation="horizontal"
        ref={pagerView}
        transitionStyle="scroll"
        initialPage={state.index}
        offscreenPageLimit={2}
        scrollEnabled={!disableTabSwitching}
        onPageSelected={onPageSelected}
      >
        {children.map((item, index) => (
          <View key={index} style={styles.tabContainer}>
            {item}
          </View>
        ))}
      </PagerView>
    </View>
  );
};

TabView.defaultProps = {
  onTabChange: () => {},
  disableTabSwitching: false,
};

export default TabView;

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
  },
  pagerViewStyle: {
    flex: 1,
  },
  tabContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  tabHeader: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,      // Optional: Adds a line under the tabs
    borderBottomColor: Colors.hex_eee, // Optional
    zIndex: 10,                // ✅ Ensures tabs sit on top
    elevation: 2,
  },
  tabStyle: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.hex_fff,
  },
  activeTextStyle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.baseBlack,
  },
  textStyle: {
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoBold,
    color: colors.lightBlack,
  },
  indicator: {
    height: 3,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: colors.dimBlack,
    borderRadius: 2,
  },
});
