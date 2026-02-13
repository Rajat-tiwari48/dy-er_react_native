import React from "react";
import { View, TextInput, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MicIcon from "../../../../Assets/icn/mic.svg";
import SearchIcon from "../../../../Assets/icn/search.svg";
import Colors from "../../../../Theme/Colors";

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
      <SearchIcon width={18.33} height={18.33} fill={Colors.hex_3D3D3D} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Colors.hex_888}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      <TouchableOpacity onPress={onMicPress}>
        {/* <Image source={micIcon} style={styles.icon} /> */}
        <MicIcon width={20} height={20} fill={Colors.hex_3D3D3D} />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F9F9F9",
    borderRadius: 15, // High radius for Pill shape like screenshot
    alignItems: "center",
    paddingHorizontal: 15,
    height: 45,
    // borderWidth: 1,
    // borderColor: Colors.hex_e0e0e0, // Light grey border as seen in screenshot
    marginBottom: hp(1.5),
    // Shadow for iOS
    // shadowColor: Colors.hex_000,
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.05,
    // shadowRadius: 5,
    // Elevation for Android
    // elevation: 2,
  },
  input: {
    flex: 1,
    height: '100%',
    color: Colors.hex_141414,
    fontSize: hp(1.8),
    paddingHorizontal: wp(2),
  },
  icon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.hex_555,
  },
});
