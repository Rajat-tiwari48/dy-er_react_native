import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

interface TabSelectorProps {
  tabs: string[];
  selectedTab: string;
  onTabPress: (tab: string) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ tabs, selectedTab, onTabPress }) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, selectedTab === tab && styles.activeTab]}
          onPress={() => onTabPress(tab)}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === tab && styles.activeTabText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabSelector;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: hp(1),
  },
  tab: {
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(4),
    borderRadius: wp(10),
    backgroundColor: Colors.f5,
    marginRight: wp(2),
  },
  activeTab: {
    backgroundColor: Colors.hex_141414,
  },
  tabText: {
    fontFamily: fontType.Manrope,
    color: Colors.hex_141414,
    fontSize: hp(1.6),
  },
  activeTabText: {
    fontFamily: fontType.Manrope,
    color: Colors.f5,
  },
});

