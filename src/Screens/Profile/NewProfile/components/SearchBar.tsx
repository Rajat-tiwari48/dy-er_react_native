import React from "react";
import { View, TextInput, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MicIcon from "../../../../Assets/icn/mic.svg";
import SearchIcon from "../../../../Assets/icn/search.svg";

const micIcon = require("../../../../Assets/icn/mic.png");
const searchIcon = require("../../../../Assets/icn/search.png");

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onMicPress?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  value,
  onChangeText,
  onMicPress,
}) => {
  return (
    <View style={styles.container}>
      {/* <Image source={searchIcon} style={styles.icon} /> */}
      <SearchIcon width={18.33} height={18.33} fill="#3D3D3D" />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      <TouchableOpacity onPress={onMicPress}>
        {/* <Image source={micIcon} style={styles.icon} /> */}
        <MicIcon width={13.33} height={16.67} fill="#3D3D3D" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: wp(4),
    alignItems: "center",
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.8),
    marginBottom: hp(1.5),
  },
  input: {
    flex: 1,
    height: hp(5),
    color: "#141414",
    fontSize: hp(2),
    paddingHorizontal: wp(2),
  },
  icon: {
    width: wp(5),
    height: wp(5),
    tintColor: "#555",
  },
});
