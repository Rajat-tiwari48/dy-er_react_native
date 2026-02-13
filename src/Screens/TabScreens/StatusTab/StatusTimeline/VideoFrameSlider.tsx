import React, { useRef, useEffect } from 'react';
import { View, Animated, PanResponder, StyleSheet, Dimensions, ScrollView, Image, Text } from 'react-native';
import { fontSize } from "../../../../Theme/Fonts";

const VideoFrameSlider = ({
    onValueChange,
    currentItem
}:any) => {
    const maximumValue = Math.round(currentItem.duration / 1000);
    const exactDuration = maximumValue > 30 ? 30 : maximumValue;
    const pan = useRef(new Animated.Value(0)).current;
    const lastXValue = useRef(0);
    const sliderWidth = frameContainerWidth;
    const thumbWidth = sliderWidth * (exactDuration / maximumValue);
    const maxDragLimit = sliderWidth - thumbWidth;
    const minDragLimit = 0;
    const maximumValueRef = useRef(maximumValue);
    const frameWidth = frameContainerWidth / (currentItem.totalFrames / 2);

    useEffect(() => {
        pan.addListener((value) => calculateProgress(value.value));
        return () => pan.removeAllListeners();
    }, []);

    useEffect(() => {
        maximumValueRef.current = maximumValue;
    }, [maximumValue]);

    const calculateProgress = (xValue) => {
        let normalizedX = xValue - minDragLimit;
        normalizedX = Math.max(0, Math.min(normalizedX, maxDragLimit)); // Clamping the value between 0 and maxDragLimit    
        const progressStart = (normalizedX / sliderWidth) * maximumValueRef.current;
        const progressEnd = ((normalizedX + thumbWidth) / sliderWidth) * maximumValueRef.current;
        const startPosition = Math.max(0, Math.min(maximumValueRef.current, Math.floor(progressStart)));
        const endPosition = Math.max(0, Math.min(maximumValueRef.current, Math.floor(progressEnd)));    
        // onValueChange({ start: startPosition, end: endPosition });
    };
    
    
    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                pan.setOffset(lastXValue.current);
                pan.setValue(0);  // Reset current pan value to 0
            },
            onPanResponderMove: (evt, gestureState) => {
                let newX = lastXValue.current + gestureState.dx;
                newX = Math.max(minDragLimit, Math.min(newX, maxDragLimit));
                pan.setValue(newX - lastXValue.current);
            },
            onPanResponderRelease: () => {
                pan.flattenOffset();
                lastXValue.current = pan._value;
                const normalizedX = Math.max(0, Math.min(lastXValue.current, maxDragLimit));
                const progressStart = (normalizedX / sliderWidth) * maximumValueRef.current;
                const progressEnd = ((normalizedX + thumbWidth) / sliderWidth) * maximumValueRef.current;
                const startPosition = Math.max(0, Math.min(maximumValueRef.current, Math.floor(progressStart)));
                const endPosition = Math.max(0, Math.min(maximumValueRef.current, Math.floor(progressEnd)));
                onValueChange({ start: startPosition, end: endPosition });
            },
        })
    ).current;
    
    

    return (
        <View style={[styles.container, { width: sliderWidth }]}>
            <View style={styles.frameContainerStyle}>
                {Array.from({ length: currentItem.totalFrames }, (_, index) => (
                    <Image
                        key={index}
                        style={[styles.frameStyle, { width: frameWidth }]}
                        source={{ uri: `${currentItem.framesPath}${index === 0 ? 1 : index + 2}.jpg` }}
                    />
                ))}
            </View>
            <Animated.View {...panResponder.panHandlers}
                style={[
                    {
                        transform: [{ translateX: pan }],
                        width: thumbWidth,
                    },
                    styles.thumb,
                ]}>
                <Text style={styles.leftDot}>⚪</Text>
                <Text style={styles.rightDot}>⚪</Text>
            </Animated.View>
        </View>
    );
};

const frameContainerWidth = Dimensions.get('window').width * 0.95;
const frameHeight = 40;
const styles = StyleSheet.create({
    container: {
        height: frameHeight,
        backgroundColor: "gray",
        justifyContent: 'flex-start',
        overflow: 'hidden',
        position: "absolute",
        top: 65,
        zIndex: 99,
        borderRadius: 3,
        flexDirection: "row",
        alignItems: "center"
    },
    thumb: {
        height: frameHeight,
        position: 'absolute',
        borderWidth: 2,
        borderColor: "white",
        borderRadius: 3,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    frameStyle: {
        height: frameHeight
    },
    frameContainerStyle: {
        flexDirection: "row",
        position: "absolute",
        width: "100%",
        height: "100%",
    },
    rightDot: {
        color: "white",
        fontSize: fontSize.font12,
        marginRight: -7
    },
    leftDot: {
        color: "white",
        fontSize: fontSize.font12,
        marginLeft: -7
    }
});

export default VideoFrameSlider;
