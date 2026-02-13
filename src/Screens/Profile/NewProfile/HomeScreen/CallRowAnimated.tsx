import React, { useEffect } from "react";
import { View, TouchableOpacity, StyleSheet, Text, Image } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring } from "react-native-reanimated";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import CallerIcon from "../../../../Assets/icn/caller.svg";
import SmsIcon from "../../../../Assets/icn/message.svg";
import CloseIcon from "../../../../Assets/icn/caller.svg";
import Sim1Icon from "../../../../Assets/icn/sim1.svg";
import Sim2Icon from "../../../../Assets/icn/sim2.svg";
import VideoIcon from "../../../../Assets/icn/caller.svg";
import Colors from "../../../../Theme/Colors";

interface Props {
  item: any;
  isOpen: boolean;
  onToggle: () => void;
  isExpanded: boolean;
  onExpand: () => void;
}

const CallRowAnimated: React.FC<Props> = ({ item, isOpen, onToggle, isExpanded, onExpand }) => {
  const slideX = useSharedValue(0);

  useEffect(() => {
    slideX.value = isOpen ? withSpring(-wp("12%"), { damping: 10 }) : withTiming(0, { duration: 180 });
  }, [isOpen]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateX: slideX.value }] }));

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onExpand}>
      <View style={styles.wrapper}>
        <Animated.View style={[styles.row, animatedStyle]}>
          <Image source={{ uri: item.profilePic }} style={styles.profile} />
          <View style={styles.textContainer}>
            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </Animated.View>

        {!isOpen && !isExpanded && (
          <TouchableOpacity onPress={onToggle} style={styles.callBtn}>
            <CallerIcon width={22} height={22} />
          </TouchableOpacity>
        )}

        {isOpen && !isExpanded && (
          <Animated.View style={styles.actionRow}>
            <Sim1Icon width={22} height={22} />
            <Sim2Icon width={22} height={22} />
            <SmsIcon width={22} height={22} />
            <TouchableOpacity onPress={onToggle}>
              <CloseIcon width={22} height={22} />
            </TouchableOpacity>
          </Animated.View>
        )}

        {isExpanded && (
          <View style={styles.expanded}>
            <Text style={styles.number}>{item.number}</Text>

            {item.isUser ? (
              <Text style={styles.status}>
                Hey there, I am using DyLR App and this is a long status text!
              </Text>
            ) : (
              <View style={styles.inviteRow}>
                <Text style={styles.notUsing}>Not using DyLR App</Text>
                <TouchableOpacity style={styles.inviteBtn}>
                  <Text style={styles.inviteText}>Invite</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.bottomActions}>
              {item.isUser ? (
                <>
                  <Sim1Icon width={23} height={23} />
                  <Sim2Icon width={23} height={23} />
                  <CallerIcon width={22} height={22} />
                  <SmsIcon width={22} height={22} />
                </>
              ) : (
                <>
                  <CallerIcon width={22} height={22} />
                  <VideoIcon width={22} height={22} />
                  <SmsIcon width={22} height={22} />
                </>
              )}
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CallRowAnimated;

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  row: { flexDirection: "row", backgroundColor: Colors.hex_fff, padding: 10, borderRadius: 12, alignItems: "center" },
  profile: { width: wp("12%"), height: wp("12%"), borderRadius: 12 },
  textContainer: { marginLeft: wp("3%"), width: "65%" },
  name: { fontSize: wp("3.9%"), fontWeight: "600" },
  time: { fontSize: wp("3%"), color: Colors.hex_777 },
  callBtn: {
    position: "absolute",
    right: wp("3%"),
    backgroundColor: Colors.lightWhite,
    padding: 8,
    borderRadius: 10,
  },
  actionRow: {
    position: "absolute",
    right: wp("3%"),
    flexDirection: "row",
    gap: wp("4%"),
  },

  expanded: {
    backgroundColor: Colors.hex_fff,
    marginTop: -5,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  number: { color: Colors.hex_333, fontSize: wp("3.3%"), marginBottom: 4 },
  status: { color: Colors.hex_4A4A4A, fontSize: wp("3.1%"), marginBottom: 6 },
  inviteRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  notUsing: { color: Colors.hex_7A7A7A, fontSize: wp("3.1%") },
  inviteBtn: {
    backgroundColor: Colors.hex_E7F0FF,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  inviteText: { color: Colors.hex_1461FF, fontSize: wp("3.1%"), fontWeight: "600" },
  bottomActions: { flexDirection: "row", justifyContent: "space-between", paddingTop: 8 },
});
