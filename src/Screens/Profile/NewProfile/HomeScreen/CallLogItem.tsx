import React, { useEffect, useMemo } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Icons, colors, fontType } from '../../../../Theme';
import SmsIcon from '../../../../Assets/icn/message.svg';
import CloseIcon from '../../../../Assets/icn/close.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

const ACTION_BTN_WIDTH = 46;

// Use React.memo so rows that didn't change don't re-render
const CallLogItem = React.memo(({ item, isOpen, onToggle, onRowPress, simCount = 1 }) => {
  
  // 1. Calculate how far we need to slide based on number of buttons
  const buttonsCount = simCount > 1 ? 4 : 3; // Sim1, Sim2?, Sms, Close
  const slideDistance = buttonsCount * ACTION_BTN_WIDTH;

  const translateX = useSharedValue(0);

  // 2. Handle Animation Trigger
  useEffect(() => {
    if (isOpen) {
      translateX.value = withSpring(-slideDistance, { damping: 15, stiffness: 120 });
    } else {
      translateX.value = withTiming(0, { duration: 250 });
    }
  }, [isOpen, slideDistance]);

  // 3. Animated Styles
  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const backIconsStyle = useAnimatedStyle(() => ({
    // Fade in icons as we slide
    opacity: interpolate(translateX.value, [0, -slideDistance/2], [0, 1]),
    // Scale them up slightly
    transform: [
        { scale: interpolate(translateX.value, [0, -slideDistance], [0.8, 1]) }
    ]
  }));

  return (
    <View style={styles.rowContainer}>
      
      {/* --- BACKGROUND ACTIONS (Revealed on slide) --- */}
      <Animated.View style={[styles.hiddenLayer, { width: slideDistance }, backIconsStyle]}>
        
        {/* SIM 1 Button */}
        <Pressable style={styles.actionBtn} onPress={() => console.log("Call Sim 1")}>
             <Image source={Icons.call} style={styles.actionIcon} />
             {simCount > 1 && <Text style={styles.simBadge}>1</Text>}
        </Pressable>

        {/* SIM 2 Button (Conditional) */}
        {simCount > 1 && (
            <Pressable style={styles.actionBtn} onPress={() => console.log("Call Sim 2")}>
                <Image source={Icons.call} style={styles.actionIcon} />
                <Text style={styles.simBadge}>2</Text>
            </Pressable>
        )}

        {/* SMS Button */}
        <Pressable style={styles.actionBtn} onPress={() => console.log("SMS")}>
           <SmsIcon width={20} height={20} color={colors.baseBlack} />
        </Pressable>

        {/* Close Button */}
        <Pressable style={[styles.actionBtn, styles.closeBtn]} onPress={onToggle}>
            <CloseIcon width={16} height={16} color={colors.baseBlack} />
        </Pressable>
      </Animated.View>

      {/* --- FOREGROUND CONTENT (Slides Left) --- */}
      <Animated.View style={[styles.frontLayer, frontStyle]}>
        <Pressable style={styles.contentClickArea} onPress={onRowPress}>
            {/* Avatar */}
            <Image 
                source={item.avatar || Icons.profile} 
                style={styles.avatar} 
                resizeMode="cover"
            />
            
            {/* Text Info */}
            <View style={styles.infoWrapper}>
                <Text style={styles.nameText} numberOfLines={1}>{item.displayName}</Text>
                <View style={styles.statusRow}>
                    {/* You can map your call type icons here */}
                    <Image source={Icons.call} style={styles.smallIcon} /> 
                    <Text style={styles.timeText}> • {item.displayTime}</Text>
                </View>
            </View>
        </Pressable>

        {/* The Toggle Button (Caller Icon) */}
        {/* We hide this button when the row is open using opacity to prevent double clicking while open */}
        <Pressable 
            style={[styles.toggleBtn, { opacity: isOpen ? 0 : 1 }]} 
            onPress={onToggle}
            disabled={isOpen}
        >
            <Image source={Icons.call} style={styles.toggleIcon} />
        </Pressable>
      </Animated.View>

    </View>
  );
});

export default CallLogItem;

const styles = StyleSheet.create({
  rowContainer: {
    height: 75,
    width: '100%',
    backgroundColor: colors.white,
    justifyContent: 'center', // Align items vertically
    overflow: 'hidden', // Hide actions if they slide too far? Usually not needed if z-index is correct
  },
  // Visible Layer
  frontLayer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    width: '100%',
    height: '100%',
    zIndex: 2, // Keeps it on top
    paddingLeft: 15,
  },
  // Hidden Layer (Positioned Absolute to the Right)
  hiddenLayer: {
    position: 'absolute',
    right: 0,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 10,
    zIndex: 1, // Behind front layer
  },
  contentClickArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: Colors.hex_f0f0f0,
    marginRight: 12,
  },
  infoWrapper: { flex: 1, justifyContent: 'center' },
  nameText: { fontSize: fontSize.font16, fontFamily: fontType.NunitoBold, color: Colors.hex_111, marginBottom: 4 },
  timeText: { fontSize: fontSize.font12, fontFamily: fontType.NunitoRegular, color: Colors.hex_888 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  smallIcon: { width: 12, height: 12, tintColor: Colors.hex_888, marginRight: 4 },

  // Buttons
  toggleBtn: {
    width: 46,
    height: 46,
    backgroundColor: Colors.hex_F7F8FA,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  toggleIcon: { width: 22, height: 22, tintColor: Colors.hex_111 },

  // Action Buttons (Hidden)
  actionBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.hex_F7F8FA,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  closeBtn: {
      backgroundColor: Colors.hex_fff,
      borderWidth: 1,
      borderColor: Colors.hex_eee
  },
  actionIcon: { width: 20, height: 20, tintColor: colors.baseBlack },
  simBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    fontSize: fontSize.font8,
    fontWeight: 'bold',
  },
});