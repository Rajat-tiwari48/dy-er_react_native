import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MultiRingAvatar from "./MultiRingAvatar";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Colors from "../../../../Theme/Colors";
import { fontType } from "../../../../Theme/Fonts";

interface HypeCardProps {
  image: string;
  name: string;
  time: string;
  total: number;
  viewed: number;
  onPress?: () => void;
}

const HypeCard: React.FC<HypeCardProps> = ({
  image,
  name,
  time,
  total,
  viewed,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.row}>
      <MultiRingAvatar image={image} total={total} viewed={viewed} />
      <View style={styles.textContainer}>
        <Text
          style={styles.nameText}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {name}
        </Text>
        <Text style={styles.timeText}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: wp("3%"),
  },
  textContainer: {
    marginLeft: wp("3%"),
    flex: 1, // allows text to shrink properly within row
  },
  nameText: {
    fontSize: wp("4.2%"),
    fontWeight: "700",
    fontFamily: fontType.Manrope,
    color: Colors.hex_3D3D3D,
    marginBottom: wp("1%"),
  },
  timeText: {
    fontSize: wp("3.7%"),
    color: "gray",
    fontFamily: fontType.Manrope,
    fontWeight: "400",
  },
});

export default HypeCard;
