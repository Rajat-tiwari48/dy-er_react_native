// import React, { useEffect } from "react";
// import { View, TouchableOpacity, StyleSheet, Text, Image } from "react-native";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withSpring,
//   withTiming,
// } from "react-native-reanimated";
// import { widthPercentageToDP as wp } from "react-native-responsive-screen";

// // ICONS (replace with yours)
// import CallerIcon from "../../../../Assets/icn/caller.svg";
// import SmsIcon from "../../../../Assets/icn/message.svg";
// import CloseIcon from "../../../../Assets/icn/close.svg";
// import Sim1Icon from "../../../../Assets/icn/sim1.svg";
// import Sim2Icon from "../../../../Assets/icn/sim2.svg";

// interface Props {
//   item: { profilePic?: string | null; name: string; time?: string };
//   isOpen: boolean;
//   onToggle: () => void;
//   onRowPress: () => void; // 👈 NEW: row click (for expand)
// }

// const CallRowAnimated: React.FC<Props> = ({ item, isOpen, onToggle, onRowPress }) => {
//   const slideX = useSharedValue(0);
//   const iconsOpacity = useSharedValue(0);
//   const iconsScale = useSharedValue(0.85);

//   const rowShift = item.name.length > 18 ? wp("14%") : wp("8%");

//   useEffect(() => {
//     if (isOpen) {
//       slideX.value = withSpring(-rowShift, { damping: 10 });
//       iconsOpacity.value = withTiming(1, { duration: 200 });
//       iconsScale.value = withSpring(1);
//     } else {
//       slideX.value = withTiming(0, { duration: 200 });
//       iconsOpacity.value = withTiming(0, { duration: 150 });
//       iconsScale.value = withTiming(0.85);
//     }
//   }, [isOpen]);

//   const rowAnimatedStyle = useAnimatedStyle(() => ({
//     transform: [{ translateX: slideX.value }],
//   }));

//   const iconAnimation = useAnimatedStyle(() => ({
//     opacity: iconsOpacity.value,
//     transform: [{ scale: iconsScale.value }],
//   }));

//   return (
//     <View style={styles.wrapper}>
//       {/* 🔹 Row tap → expand detail */}
//       <TouchableOpacity activeOpacity={0.9} onPress={onRowPress}>
//         <Animated.View style={[styles.row, rowAnimatedStyle]}>
//           {/* Avatar */}
//           <Image
//             source={
//               item.profilePic
//                 ? { uri: item.profilePic }
//                 : require("../../../../Assets/Images/photo1.png")
//             }
//             style={styles.profile}
//           />

//           {/* Name + Time */}
//           <View style={styles.textContainer}>
//             <Text style={styles.name} numberOfLines={1}>
//               {item.name}
//             </Text>
//             <Text style={styles.time}>{item.time ?? "--:--"}</Text>
//           </View>
//         </Animated.View>
//       </TouchableOpacity>

//       {/* 🔹 Default Call Button (before slide) */}
//       {!isOpen && (
//         <TouchableOpacity onPress={onToggle} style={styles.callButton}>
//           <CallerIcon width={22} height={22} />
//         </TouchableOpacity>
//       )}

//       {/* 🔹 Slide Action Icons (after click) */}
//       {isOpen && (
//         <Animated.View style={[styles.actions, iconAnimation]}>
//           <IconBtn>
//             <Sim1Icon width={22} height={22} />
//           </IconBtn>
//           <IconBtn>
//             <Sim2Icon width={22} height={22} />
//           </IconBtn>
//           <IconBtn>
//             <SmsIcon width={22} height={22} />
//           </IconBtn>
//           <IconBtn red onPress={onToggle}>
//             <CloseIcon width={22} height={22} fill="#fff" />
//           </IconBtn>
//         </Animated.View>
//       )}
//     </View>
//   );
// };

// const IconBtn = ({ children, red, onPress }: any) => (
//   <TouchableOpacity
//     onPress={onPress}
//     style={[styles.actionBtn, red && styles.redBtn]}
//   >
//     {children}
//   </TouchableOpacity>
// );

// export default CallRowAnimated;

// const styles = StyleSheet.create({
//   wrapper: {
//     marginBottom: 12,
//     position: "relative",
//   },
//   row: {
//     flexDirection: "row",
//     backgroundColor: "#fff",
//     padding: 7,
//     borderRadius: 14,
//     alignItems: "center",
//     width: "100%",
//   },
//   profile: {
//     width: wp("12%"),
//     height: wp("12%"),
//     borderRadius: wp("3%"),
//   },
//   textContainer: {
//     marginLeft: wp("3%"),
//     maxWidth: wp("55%"),
//   },
//   name: {
//     fontWeight: "600",
//     fontSize: wp("3.9%"),
//   },
//   time: {
//     fontSize: wp("3%"),
//     color: "#777",
//   },
//   callButton: {
//     position: "absolute",
//     right: wp("3%"),
//     backgroundColor: "#F5F5F5",
//     padding: 10,
//     borderRadius: 10,
//   },
//   actions: {
//     position: "absolute",
//     right: wp("3%"),
//     flexDirection: "row",
//     alignItems: "center",
//     gap: wp("3%"),
//   },
//   actionBtn: {
//     backgroundColor: "#F5F5F5",
//     padding: 8,
//     borderRadius: 10,
//   },
//   redBtn: { backgroundColor: "#F5F5F5" },
// });

import React, {useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  Linking,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

// ICONS
import CallerIcon from '../../../../Assets/icn/caller.svg';
import SmsIcon from '../../../../Assets/icn/message.svg';
import CloseIcon from '../../../../Assets/icn/close.svg';
import Sim1Icon from '../../../../Assets/icn/sim1.svg';
import Sim2Icon from '../../../../Assets/icn/sim2.svg';

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

interface Props {
  item: {
    profilePic?: any;
    name: string;
    time?: string;
    phoneNumber: string;
  };
  isOpen: boolean;
  onToggle: () => void;
  onRowPress: () => void;
  onCall: (item: any, sim: number) => void;
  simInfoList: SIMInfo[];
}

const CallRowAnimated: React.FC<Props> = ({
  item,
  isOpen,
  onToggle,
  onRowPress,
  onCall,
  simInfoList,
}) => {
  const slideX = useSharedValue(0);
  const iconsOpacity = useSharedValue(0);
  const iconsScale = useSharedValue(0.85);

  const rowShift = item.name.length > 18 ? wp('14%') : wp('8%');

  useEffect(() => {
    if (isOpen) {
      slideX.value = withSpring(-rowShift, {damping: 10});
      iconsOpacity.value = withTiming(1, {duration: 200});
      iconsScale.value = withSpring(1);
    } else {
      slideX.value = withTiming(0, {duration: 200});
      iconsOpacity.value = withTiming(0, {duration: 150});
      iconsScale.value = withTiming(0.85);
    }
  }, [isOpen]);

  const rowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: slideX.value}],
  }));

  const iconAnimation = useAnimatedStyle(() => ({
    opacity: iconsOpacity.value,
    transform: [{scale: iconsScale.value}],
  }));

  /* =========================================================
     MESSAGE HANDLER
  ========================================================= */

  const onMessage = () => {
    const url = `whatsapp://send?phone=${item.phoneNumber}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL(`sms:${item.phoneNumber}`);
    });
  };

  /* =========================================================
     CALL HANDLERS
  ========================================================= */

  const handleCallSim1 = () => {
    onCall(item, 1);
    onToggle(); // Close the slide
  };

  const handleCallSim2 = () => {
    onCall(item, 2);
    onToggle(); // Close the slide
  };

  const handleMessage = () => {
    onMessage();
    onToggle(); // Close the slide
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <View style={styles.wrapper}>
      {/* Row tap → expand detail */}
      <TouchableOpacity activeOpacity={0.9} onPress={onRowPress}>
        <Animated.View style={[styles.row, rowAnimatedStyle]}>
          {/* Avatar */}
          <Image
            source={
              typeof item.profilePic === 'object' && item.profilePic?.uri
                ? item.profilePic
                : item.profilePic || require('../../../../Assets/Images/photo1.png')
            }
            style={styles.profile}
          />

          {/* Name + Time */}
          <View style={styles.textContainer}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.time}>{item.time ?? '--:--'}</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      {/* Default Call Button (before slide) */}
      {!isOpen && (
        <TouchableOpacity onPress={onToggle} style={styles.callButton}>
          <CallerIcon width={22} height={22} />
        </TouchableOpacity>
      )}

      {/* Slide Action Icons (after click) */}
      {isOpen && (
        <Animated.View style={[styles.actions, iconAnimation]}>
          {/* SIM 1 Button */}
          <IconBtn onPress={handleCallSim1}>
            <View style={styles.simButtonContent}>
              <Sim1Icon width={22} height={22} />
              {simInfoList.length > 1 && (
                <Text style={styles.simBadge}>1</Text>
              )}
            </View>
          </IconBtn>

          {/* SIM 2 Button (only if dual SIM) */}
          {simInfoList.length > 1 && (
            <IconBtn onPress={handleCallSim2}>
              <View style={styles.simButtonContent}>
                <Sim2Icon width={22} height={22} />
                <Text style={styles.simBadge}>2</Text>
              </View>
            </IconBtn>
          )}

          {/* Message Button */}
          <IconBtn onPress={handleMessage}>
            <SmsIcon width={22} height={22} />
          </IconBtn>

          {/* Close Button */}
          <IconBtn red onPress={onToggle}>
            <CloseIcon width={22} height={22} fill="#fff" />
          </IconBtn>
        </Animated.View>
      )}
    </View>
  );
};

const IconBtn = ({children, red, onPress}: any) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.actionBtn, red && styles.redBtn]}>
    {children}
  </TouchableOpacity>
);

export default CallRowAnimated;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
    position: 'relative',
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 7,
    borderRadius: 14,
    alignItems: 'center',
    width: '100%',
  },
  profile: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('3%'),
  },
  textContainer: {
    marginLeft: wp('3%'),
    maxWidth: wp('55%'),
  },
  name: {
    fontWeight: '600',
    fontSize: wp('3.9%'),
  },
  time: {
    fontSize: wp('3%'),
    color: '#777',
  },
  callButton: {
    position: 'absolute',
    right: wp('3%'),
    top: '50%',
    transform: [{translateY: -20}],
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 10,
  },
  actions: {
    position: 'absolute',
    right: wp('3%'),
    top: '50%',
    transform: [{translateY: -20}],
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
  },
  actionBtn: {
    backgroundColor: '#F5F5F5',
    padding: 8,
    borderRadius: 10,
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redBtn: {
    backgroundColor: '#F5F5F5',
  },
  simButtonContent: {
    position: 'relative',
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simBadge: {
    position: 'absolute',
    top: -4,
    right: -6,
    fontSize: 9,
    fontWeight: 'bold',
    color: '#000',
    backgroundColor: '#fff',
    borderRadius: 8,
    width: 14,
    height: 14,
    textAlign: 'center',
    lineHeight: 14,
  },
});