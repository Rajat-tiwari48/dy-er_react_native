import React from "react";
import { View, Image, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Colors from "../../../../Theme/Colors";

interface MultiRingAvatarProps {
  image: string;
  total: number;
  viewed: number;
  size?: number;
  activeColor?: string;
  viewedColor?: string;
}

const MultiRingAvatar = ({
  image,
  total,
  viewed,
  size = wp("12%"),
  activeColor = Colors.hex_21C02E,
  viewedColor = Colors.lightGray,
}: MultiRingAvatarProps) => {
  const stroke = wp("0.7%");
  const gap = wp("1%");

  const ringSize = size + gap * 2;
  const containerSize = ringSize + stroke * 2;

  const radius = ringSize / 2;
  const cx = containerSize / 2;
  const cy = containerSize / 2;

  const circumference = 2 * Math.PI * radius;

  const segmentGap = wp("1%");
  const dash = (circumference - total * segmentGap) / total;

  return (
    <View
      style={{
        width: containerSize,
        height: containerSize,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* CIRCULAR SEGMENTED RINGS */}
      <Svg
        width={containerSize}
        height={containerSize}
        style={StyleSheet.absoluteFill}
      >
        {[...Array(total)].map((_, i) => (
          <Circle
            key={i}
            cx={cx}
            cy={cy}
            r={radius}
            stroke={i < viewed ? viewedColor : activeColor}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${dash} ${segmentGap}`}
            strokeDashoffset={-(dash + segmentGap) * i}
            strokeLinecap="round"
          />
        ))}
      </Svg>

      {/* AVATAR IMAGE */}
      <Image
        source={{ uri: image }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          position: "absolute",
        }}
      />
    </View>
  );
};

export default MultiRingAvatar;
