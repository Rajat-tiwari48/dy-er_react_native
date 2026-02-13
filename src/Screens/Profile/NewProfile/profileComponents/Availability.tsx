import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
  TouchableOpacity,
  Animated,
  Easing,
  Pressable,
} from 'react-native';
import { fontSize, fontType } from "../../../../Theme/Fonts";
import Colors from "../../../../Theme/Colors";

const ITEM_HEIGHT = 36;
const VISIBLE_ITEMS = 3;
const SCROLL_PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;

// ---------- Shared Types ----------
export interface AvailabilityProps {
  title?: string;
  available: boolean; // Controlled state
  statusOptions: string[];
  selectedStatus: string; // Controlled state
  date: Date; // Controlled state
  onAvailabilityChange: (available: boolean) => void;
  onStatusChange: (status: string) => void;
  onDateChange: (date: Date) => void;
  onSave?: () => void; // Trigger for the Update button
}

const formatValue = (num: number) => String(num).padStart(2, '0');

// ---------- Custom Toggle Switch (Unchanged) ----------
const ToggleSwitch = ({
  value,
  onValueChange,
}: {
  value: boolean;
  onValueChange: (val: boolean) => void;
}) => {
  const [anim] = useState(new Animated.Value(value ? 1 : 0));

  useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 250,
      easing: Easing.out(Easing.circle),
      useNativeDriver: false,
    }).start();
  }, [value]);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  const backgroundColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.hex_e0e0e0, Colors.hex_4ABD96],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onValueChange(!value)}
      style={styles.switchWrapper}
    >
      <Animated.View style={[styles.switchTrack, { backgroundColor }]}>
        <Animated.View style={[styles.thumb, { transform: [{ translateX }] }]} />
      </Animated.View>
    </TouchableOpacity>
  );
};

// ---------- Scroll Picker (Slightly optimized for props) ----------
const ScrollPicker = ({
  options,
  selectedValue,
  onValueChange,
  isStatus = false,
  disabled = false,
}: {
  options: (string | number)[];
  selectedValue: string | number;
  onValueChange: (value: string | number) => void;
  isStatus?: boolean;
  disabled?: boolean;
}) => {
  const scrollRef = useRef<ScrollView>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Sync scroll position when prop changes
  useEffect(() => {
    const index = options.findIndex((o) => o === selectedValue);
    if (index >= 0 && index !== selectedIndex) {
        setSelectedIndex(index);
        // Small timeout to ensure layout is ready
        setTimeout(() => {
            scrollRef.current?.scrollTo({
                y: index * ITEM_HEIGHT,
                animated: true,
            });
        }, 100);
    }
  }, [selectedValue]); // Dependency on prop

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (disabled) return;
    const y = e.nativeEvent.contentOffset.y;
    const newIndex = Math.round(y / ITEM_HEIGHT);
    
    // Only trigger change if index actually changed
    if (newIndex >= 0 && newIndex < options.length && options[newIndex] !== selectedValue) {
       setSelectedIndex(newIndex);
       onValueChange(options[newIndex]);
    }
  };

  return (
    <View
      style={[
        styles.scrollPickerContainer,
        {
          width: isStatus ? 120 : 45,
          height: SCROLL_PICKER_HEIGHT,
          opacity: disabled ? 0.5 : 1,
        },
      ]}
    >
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={handleScroll} // Use momentum end for smoother final value selection
        onScrollEndDrag={handleScroll}
        scrollEventThrottle={16}
        nestedScrollEnabled
        scrollEnabled={!disabled}
        contentContainerStyle={{
          paddingVertical: ITEM_HEIGHT,
        }}
      >
        {options.map((item, idx) => {
          const display = isStatus ? item : formatValue(Number(item));
          const selected = idx === selectedIndex;
          return (
            <View
              key={`${item}-${idx}`}
              style={{
                height: ITEM_HEIGHT,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={
                  selected
                    ? isStatus
                      ? styles.statusTextSelected
                      : styles.timeTextSelected
                    : isStatus
                    ? styles.statusTextFaded
                    : styles.timeTextFaded
                }
              >
                {display}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

// ---------- Main Generic Component ----------
const Availability: React.FC<AvailabilityProps> = ({
  title = 'Availability',
  available,
  statusOptions,
  selectedStatus,
  date,
  onAvailabilityChange,
  onStatusChange,
  onDateChange,
  onSave,
}) => {
  
  const OPTIONS_HOUR = Array.from({ length: 24 }, (_, i) => i);
  const OPTIONS_MINUTE = Array.from({ length: 60 }, (_, i) => i);

  // Extract hour/minute from the Date object passed via props
  const currentHour = date.getHours();
  const currentMinute = date.getMinutes();

  const handleHourChange = (val: number | string) => {
    const newDate = new Date(date);
    newDate.setHours(Number(val));
    onDateChange(newDate);
  };

  const handleMinuteChange = (val: number | string) => {
    const newDate = new Date(date);
    newDate.setMinutes(Number(val));
    onDateChange(newDate);
  };

  return (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
        <ToggleSwitch value={available} onValueChange={onAvailabilityChange} />
      </View>

      {/* Card */}
      <View
        style={[
          styles.card,
          { opacity: available ? 1 : 0.6 },
        ]}
        pointerEvents={available ? 'auto' : 'none'}
      >
        <View style={styles.innerCard}>
          <Text style={styles.label}>I’m</Text>

          <ScrollPicker
            options={statusOptions}
            selectedValue={selectedStatus}
            onValueChange={(v) => onStatusChange(v as string)}
            isStatus
            disabled={!available}
          />

          <Text style={styles.label}>till</Text>

          <ScrollPicker
            options={OPTIONS_HOUR}
            selectedValue={currentHour}
            onValueChange={handleHourChange}
            disabled={!available}
          />

          <Text style={styles.colon}>:</Text>

          <ScrollPicker
            options={OPTIONS_MINUTE}
            selectedValue={currentMinute}
            onValueChange={handleMinuteChange}
            disabled={!available}
          />
        </View>

        {/* Update Button (Only visible if available and onSave is provided) */}
        {available && onSave && (
          <Pressable style={styles.saveButton} onPress={onSave}>
             <Text style={styles.saveTitle}>Update</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default Availability;

// ---------- Styles ----------
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 6,
    marginTop: 12,
  },
  headerTitle: {
    fontSize: fontSize.font16,
    fontWeight: '500',
    color: Colors.hex_7A7A7A,
    fontFamily: fontType.Manrope,
    paddingLeft: 3,
  },
  card: {
    backgroundColor: Colors.f5,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginHorizontal: 15,
  },
  innerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 110,
  },
  label: {
    fontSize: fontSize.font16,
    fontWeight: '500',
    color: Colors.hex_555,
    marginHorizontal: 6,
  },
  colon: {
    fontSize: fontSize.font20,
    fontWeight: '700',
    color: Colors.hex_333,
    marginHorizontal: 2,
  },
  scrollPickerContainer: {
    position: 'relative',
    marginHorizontal: 2,
    overflow: 'hidden',
    alignItems: 'center',
    borderRadius: 10,
    // height handled dynamically
  },
  timeTextSelected: {
    fontSize: fontSize.font16,
    fontWeight: '600',
    textAlign: 'center',
    color: Colors.hex_3D3D3D,
    backgroundColor: Colors.hex_fff,
    borderRadius: 6,
    borderColor: Colors.hex_EBEBEB,
    borderWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 2,
    width: 30,
  },
  timeTextFaded: {
    fontSize: fontSize.font12,
    fontWeight: '500',
    textAlign: 'center',
    color: Colors.hex_B0B0B0,
  },
  statusTextSelected: {
    fontSize: fontSize.font14,
    fontWeight: '600',
    textAlign: 'center',
    color: Colors.hex_3D3D3D,
    backgroundColor: Colors.hex_fff,
    borderRadius: 6,
    borderColor: Colors.hex_EBEBEB,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 100,
  },
  statusTextFaded: {
    fontSize: fontSize.font12,
    fontWeight: '500',
    textAlign: 'center',
    color: Colors.hex_B0B0B0,
  },
  switchWrapper: {
    padding: 4,
  },
  switchTrack: {
    width: 46,
    height: 26,
    borderRadius: 20,
    justifyContent: 'center',
    padding: 2,
  },
  thumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.hex_fff,
    elevation: 2,
    shadowColor: Colors.hex_000,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 1 },
  },
  saveButton: {
    marginTop: 10,
    backgroundColor: Colors.hex_000,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  saveTitle: {
    color: Colors.hex_fff,
    fontSize: fontSize.font14,
    fontWeight: '600',
    fontFamily: fontType.Manrope,
  },
});