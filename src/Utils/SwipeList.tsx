import React, { useState, useRef } from 'react';
import { View, Text, FlatList, Animated, TouchableOpacity, StyleSheet, PanResponder } from 'react-native';
import Colors from "../Theme/Colors";
import { fontSize } from "../Theme/Fonts";

const SwipeList: React.FC = () => {
  const [data, setData] = useState([
    { id: '1', text: 'Item 1' },
    { id: '2', text: 'Item 2' },
    { id: '3', text: 'Item 3' },
  ]);

  const rowRefs = useRef<any[]>([]);  // To store references for all rows
  const [activeRow, setActiveRow] = useState<number | null>(null);

  // Gesture handler for the swipe action
  const createPanResponder = (index: number) => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (e, gestureState) => Math.abs(gestureState.dx) > 10, // Start swipe if dx is large
      onPanResponderMove: (e, gestureState) => {
        const currentX = gestureState.dx;
        // Only allow the row to move within a certain range
        if (rowRefs.current[index]) {
          rowRefs.current[index].setValue(currentX);
        }
      },
      onPanResponderRelease: (e, gestureState) => {
        // If the row is swiped more than 150px, show the hidden content (button)
        const shouldOpen = gestureState.dx < -150; // Threshold for showing hidden content
        if (shouldOpen) {
          setActiveRow(index);  // This row is the active one that has the button revealed
        } else {
          rowRefs.current[index].setValue(0);  // Reset the row to original position
        }
      },
    });
  };

  // Render each row
  const renderItem = ({ item, index }: { item: { text: string }, index: number }) => {
    const slideAnim = useRef(new Animated.Value(0)).current;  // Each row gets its own animated value

    return (
      <View style={styles.itemContainer}>
        <Animated.View
          {...createPanResponder(index).panHandlers}
          style={[styles.row, { transform: [{ translateX: slideAnim }] }]}
        >
          <Text style={styles.itemText}>{item.text}</Text>
        </Animated.View>

        {/* Hidden content (button) to the right */}
        {activeRow === index && (
          <Animated.View
            style={[
              styles.hiddenContentContainer,
              { opacity: slideAnim.interpolate({ inputRange: [-150, 0], outputRange: [1, 0] }) },  // Fade in/out based on swipe
            ]}
          >
            <TouchableOpacity
              onPress={() => alert(`Button for ${item.text} clicked!`)}
              style={styles.hiddenButton}
            >
              <Text style={styles.hiddenButtonText}>Action</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>
    );
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hex_ccc,
    flexDirection: 'row', // Ensure row and hidden content are horizontal
  },
  row: {
    padding: 10,
    backgroundColor: Colors.hex_f0f0f0,
    flex: 1,  // Takes available space
    justifyContent: 'center',
  },
  itemText: {
    fontSize: fontSize.font18,
  },
  hiddenContentContainer: {
    width: 120, // Adjust the width of the hidden content
    backgroundColor: Colors.hex_e1e1e1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -120, // Initially hidden behind the row
  },
  hiddenButton: {
    backgroundColor: Colors.hex_808080,
    padding: 10,
    borderRadius: 5,
  },
  hiddenButtonText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default SwipeList;
