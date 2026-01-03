import React, { useRef, useState } from 'react';
import { Animated, PanResponder, View, Text } from 'react-native';
import styles from '../../../Component/Styles';
import { CustomImage } from '../../../Component';
import { Icons, matrics } from '../../../Theme';

const CallButtonSmall = (props:any) => {
    const { onCall, callingSim, simInfo, onChangeSim } = props;

    // State to manage the display number
    const [displaySim, setDisplaySim] = useState(callingSim ? "1" : "2");

    const fadeAnim = useRef(new Animated.Value(1)).current; // Controls opacity
    const translateY = useRef(new Animated.Value(0)).current; // Controls vertical movement

    // Function to animate SIM number change
    const animateSimChange = (newSim:any) => {
        // Slide out and fade out
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: -30, // Move up
                duration: 200,
                useNativeDriver: true,
            })
        ]).start(() => {
            setDisplaySim(newSim); // Update the SIM number after the animation out

            translateY.setValue(30); // Reset to starting position from the opposite direction (below)

            // Slide in and fade in
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0, // Move back to original position
                    duration: 200,
                    useNativeDriver: true,
                })
            ]).start();
        });
    };

    // Define panResponder only if simInfo contains more than one SIM
    const panResponder = simInfo.length > 1 
        ? PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderRelease: (e, gestureState) => {
                const swipeThreshold = 30;

                if (gestureState.dy < -swipeThreshold) { // Swipe Up
                    const newSim = callingSim ? "2" : "1"; // Determine the new SIM based on your logic
                    animateSimChange(newSim);
                    onChangeSim(); // Update the actual SIM state
                } else if (gestureState.dy > swipeThreshold) { // Swipe Down
                    const newSim = callingSim ? "2" : "1";
                    animateSimChange(newSim);
                    onChangeSim();
                } else if (gestureState.dy < 1) { 
                    onCall();
                }
            },
        })
        : PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderRelease: (e, gestureState) => {
                if (gestureState.dy < 1) {
                    onCall(); // Perform call for single SIM
                }
            },
        });

    const animatedStyle = {
        transform: [{ translateY }],
        opacity: fadeAnim,
    };

    return (
        <View
            style={[styles.callTabViewsmall]}
            {...panResponder.panHandlers}
        >
            <CustomImage source={Icons.callIcon} style={styles.tabIcon} />
            <Animated.Text style={[styles.callCount, animatedStyle,{ right: (matrics.screenWidth * 3.5) / 100,}]}>
                {displaySim}
            </Animated.Text>
           
        </View>
    );
};

export default CallButtonSmall;
