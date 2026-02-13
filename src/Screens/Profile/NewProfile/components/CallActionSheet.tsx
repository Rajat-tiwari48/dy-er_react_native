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

// --- YOUR ICONS ---
import CallerIcon from '../../../../Assets/icn/caller.svg';
import SmsIcon from '../../../../Assets/icn/message.svg';
import CloseIcon from '../../../../Assets/icn/close.svg';
import Sim1Icon from '../../../../Assets/icn/sim1.svg';
import Sim2Icon from '../../../../Assets/icn/sim2.svg';
import Colors from "../../../../Theme/Colors";
import { fontSize } from "../../../../Theme/Fonts";

// --- HELPER FOR DEFAULT PROFILE IMAGE ---
const DEFAULT_AVATAR = require('../../../../Assets/Images/dummy1.png');

interface SIMInfo {
  carrierName: string;
  simSlotIndex: number;
}

interface Props {
  item: any;
  isOpen: boolean;
  onToggle: () => void;
  onRowPress: () => void;
  onCall: (item: any, sim: number) => void;
  onMessage: (item: any) => void;
  simInfoList: SIMInfo[];
  getNameforContact: (item: any) => string;
  callIcon: any;
  profileImage: any; // <--- ADDED: To receive resolved profile image
}

const CallRowAnimated: React.FC<Props> = ({
  item,
  isOpen,
  onToggle,
  onRowPress,
  onCall,
  onMessage,
  simInfoList,
  getNameforContact,
  callIcon,
  profileImage, // <--- Destructure
}) => {
  const slideX = useSharedValue(0);
  const iconsOpacity = useSharedValue(0);
  const iconsScale = useSharedValue(0.85);

  const displayName = getNameforContact(item);

  // --- 1. CALCULATE SWIPE DISTANCE DYNAMICALLY ---
  // Button width (40) + Gap (wp(2%))
  const BTN_WIDTH = 40;
  const GAP = wp('2%');
  
  // Count buttons: SIM1 + (SIM2?) + Message + Close
  const buttonCount = simInfoList.length > 1 ? 4 : 3;
  
  // Exact width needed to show icons + a little padding (15)
  const rowShift = (buttonCount * BTN_WIDTH) + ((buttonCount - 1) * GAP) + 15;

  useEffect(() => {
    if (isOpen) {
      slideX.value = withSpring(-rowShift, {damping: 14, stiffness: 120}); // Adjusted physics for shorter swipe
      iconsOpacity.value = withTiming(1, {duration: 200});
      iconsScale.value = withSpring(1);
    } else {
      slideX.value = withTiming(0, {duration: 200});
      iconsOpacity.value = withTiming(0, {duration: 150});
      iconsScale.value = withTiming(0.85);
    }
  }, [isOpen, rowShift]);

  const rowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: slideX.value}],
  }));

  const iconAnimation = useAnimatedStyle(() => ({
    opacity: iconsOpacity.value,
    transform: [{scale: iconsScale.value}],
  }));

  const handleCallSim1 = () => {
    onCall(item, 1);
    onToggle();
  };

  const handleCallSim2 = () => {
    onCall(item, 2);
    onToggle();
  };

  const handleMessage = () => {
    onMessage(item);
    onToggle();
  };

  // --- 2. RESOLVE IMAGE SOURCE ---
  // Use the passed profileImage if available, otherwise fall back to item.profile (if local), else default
  const displayImage = profileImage 
    ? profileImage 
    : (item.profile ? {uri: item.profile} : DEFAULT_AVATAR);

  const displayTime = item.dateTime || item.time || '';

  return (
    <View style={styles.wrapper}>
      {/* --- Row Content (Slides Left) --- */}
      <TouchableOpacity activeOpacity={0.9} onPress={onRowPress}>
        <Animated.View style={[styles.row, rowAnimatedStyle]}>
          <Image source={displayImage} style={styles.profile} />

          <View style={styles.textContainer}>
            <Text style={styles.name} numberOfLines={1}>
              {displayName}
            </Text>

            <View style={styles.timeRow}>
              {callIcon && (
                <Image
                  source={callIcon}
                  style={styles.callTypeIcon}
                  resizeMode="contain"
                />
              )}
              <Text style={styles.time}>
                {displayTime ? ` • ${displayTime}` : ''}
              </Text>
            </View>
          </View>
        </Animated.View>
      </TouchableOpacity>

      {/* --- Default Call Button (Visible when closed) --- */}
      {!isOpen && (
        <TouchableOpacity onPress={onToggle} style={styles.callButton}>
          <CallerIcon width={22} height={22} />
        </TouchableOpacity>
      )}

      {/* --- Slide Action Icons (Visible when open) --- */}
      <Animated.View
        style={[styles.actions, iconAnimation, {zIndex: isOpen ? 1 : -1}]}>
        
        {/* SIM 1 */}
        <IconBtn onPress={handleCallSim1}>
          <View style={styles.simButtonContent}>
            <Sim1Icon width={22} height={22} />
            {simInfoList.length > 1 && <Text style={styles.simBadge}>1</Text>}
          </View>
        </IconBtn>

        {/* SIM 2 (Only if dual sim) */}
        {simInfoList.length > 1 && (
          <IconBtn onPress={handleCallSim2}>
            <View style={styles.simButtonContent}>
              <Sim2Icon width={22} height={22} />
              <Text style={styles.simBadge}>2</Text>
            </View>
          </IconBtn>
        )}

        {/* Message */}
        <IconBtn onPress={handleMessage}>
          <SmsIcon width={22} height={22} />
        </IconBtn>

        {/* Close */}
        <IconBtn red onPress={onToggle}>
          <CloseIcon width={30} height={30} fill={Colors.hex_fff} />
        </IconBtn>
      </Animated.View>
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

export default React.memo(CallRowAnimated);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 0,
    position: 'relative',
    backgroundColor: Colors.hex_fff,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.hex_fff,
  },
  row: {
    flexDirection: 'row',
    backgroundColor: Colors.hex_fff,
    padding: 12,
    alignItems: 'center',
    width: '100%',
    zIndex: 2,
  },
  profile: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('3%'),
    backgroundColor: Colors.hex_eee,
  },
  textContainer: {
    marginLeft: wp('3%'),
    maxWidth: wp('55%'),
    justifyContent: 'center',
  },
  name: {
    fontWeight: '600',
    fontSize: wp('3.9%'),
    color: Colors.hex_292929,
    marginBottom: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  callTypeIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
    tintColor: Colors.hex_777,
  },
  time: {
    fontSize: wp('3%'),
    color: Colors.hex_777,
  },
  callButton: {
    position: 'absolute',
    right: wp('3%'),
    top: '50%',
    marginTop: -20,
    backgroundColor: Colors.f5,
    padding: 10,
    borderRadius: 10,
    zIndex: 3,
  },
  actions: {
    position: 'absolute',
    right: wp('2%'),
    top: '50%',
    marginTop: -20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  actionBtn: {
    backgroundColor: Colors.f5,
    padding: 0,
    borderRadius: 10,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redBtn: {
    backgroundColor: Colors.f5,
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
    top: -6,
    right: -8,
    fontSize: fontSize.font9,
    fontWeight: 'bold',
    color: Colors.hex_000,
    backgroundColor: Colors.hex_fff,
    borderRadius: 8,
    width: 14,
    height: 14,
    textAlign: 'center',
    lineHeight: 14,
    overflow: 'hidden',
  },
});