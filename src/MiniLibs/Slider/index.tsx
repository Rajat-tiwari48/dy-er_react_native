import React, {PureComponent} from 'react';
import {
    Animated,
    Easing,
    I18nManager,
    ImageSourcePropType,
    LayoutChangeEvent,
    PanResponder,
    PanResponderInstance,
    View,
    ViewStyle,
} from 'react-native';
import Image from '../../Component/Image';
// styles
import {defaultStyles as styles} from './styles';
import type {Dimensions, SliderProps, SliderState} from './types';
import { colors } from '../../Theme';
import Colors from "../../Theme/Colors";
import { fontSize } from "../../Theme/Fonts";

export type {SliderProps} from './types';

type RectReturn = {
    containsPoint: (nativeX: number, nativeY: number) => boolean;
    height: number;
    trackDistanceToPoint: (nativeX: number) => number;
    width: number;
    x: number;
    y: number;
};

const Rect = ({
    height,
    width,
    x,
    y,
}: {
    height: number;
    width: number;
    x: number;
    y: number;
}) => ({
    containsPoint: (nativeX: number, nativeY: number) =>
        nativeX >= x &&
        nativeY >= y &&
        nativeX <= x + width &&
        nativeY <= y + height,
    height,
    trackDistanceToPoint: (nativeX: number) => {
        if (nativeX < x) {
            return x - nativeX;
        }

        if (nativeX > x + width) {
            return nativeX - (x + width);
        }

        return 0;
    },
    width,
    x,
    y,
});

const DEFAULT_ANIMATION_CONFIGS = {
    spring: {
        friction: 7,
        tension: 100,
    },
    timing: {
        duration: 150,
        easing: Easing.inOut(Easing.ease),
        delay: 0,
    },
};

const normalizeValue = (
    props: SliderProps,
    value?: number | Array<number>,
): Array<number> => {
    if (!value || (Array.isArray(value) && value.length === 0)) {
        return [0];
    }

    const {maximumValue, minimumValue} = props;

    const getBetweenValue = (inputValue: number) =>
        Math.max(Math.min(inputValue, maximumValue), minimumValue);

    if (!Array.isArray(value)) {
        return [getBetweenValue(value)];
    }

    return value.map(getBetweenValue).sort((a, b) => a - b);
};

const updateValues = ({
    values,
    newValues = values,
}: {
    values: number | Array<number> | Animated.Value | Array<Animated.Value>;
    newValues?: number | Array<number> | Animated.Value | Array<Animated.Value>;
}): Animated.Value[] => {
    if (
        Array.isArray(newValues) &&
        Array.isArray(values) &&
        newValues.length !== values.length
    ) {
        return updateValues({values: newValues});
    }

    if (Array.isArray(values) && Array.isArray(newValues)) {
        return values?.map((value: number | Animated.Value, index: number) => {
            let valueToSet = newValues[index];
            if (value instanceof Animated.Value) {
                if (valueToSet instanceof Animated.Value) {
                    valueToSet = valueToSet.__getValue();
                }
                value.setValue(valueToSet);
                return value;
            }

            if (valueToSet instanceof Animated.Value) {
                return valueToSet;
            }

            return new Animated.Value(valueToSet);
        });
    }

    return [new Animated.Value(0)];
};

const indexOfLowest = (values: Array<number>): number => {
    let lowestIndex = 0;
    values.forEach((value, index, array) => {
        if (value < array[lowestIndex]) {
            lowestIndex = index;
        }
    });
    return lowestIndex;
};

export class Slider extends PureComponent<SliderProps, SliderState> {
    constructor(props: SliderProps) {
        super(props);
        this._panResponder = PanResponder.create({
            onStartShouldSetPanResponder:
                this._handleStartShouldSetPanResponder,
            onMoveShouldSetPanResponder: this._handleMoveShouldSetPanResponder,
            onPanResponderGrant: this._handlePanResponderGrant,
            onPanResponderMove: this._handlePanResponderMove,
            onPanResponderRelease: this._handlePanResponderEnd,
            onPanResponderTerminationRequest:
                this._handlePanResponderRequestEnd,
            onPanResponderTerminate: this._handlePanResponderEnd,
        });
        this.state = {
            allMeasured: false,
            containerSize: {
                width: 0,
                height: 0,
            },
            thumbSize: {
                width: 0,
                height: 0,
            },
            trackMarksValues: updateValues({
                values: normalizeValue(this.props, this.props.trackMarks),
            }),
            values: updateValues({
                values: normalizeValue(
                    this.props,
                    this.props.value instanceof Animated.Value
                        ? this.props.value.__getValue()
                        : this.props.value,
                ),
            }),
        };
    }

    static defaultProps = {
        animationType: 'timing',
        debugTouchArea: false,
        trackMarks: [],
        maximumTrackTintColor: Colors.hex_b3b3b3,
        maximumValue: 1,
        minimumTrackTintColor: Colors.hex_3f3f3f,
        minimumValue: 0,
        step: 0,
        thumbTintColor: Colors.hex_343434,
        trackClickable: true,
        value: 0,
        vertical: true,
        startFromZero: false,
    };

    static getDerivedStateFromProps(props: SliderProps, state: SliderState) {
        if (
            props.trackMarks &&
            !!state.trackMarksValues &&
            state.trackMarksValues.length > 0
        ) {
            const newTrackMarkValues = normalizeValue(props, props.trackMarks);
            const statePatch = {} as SliderState;

            if (state.trackMarksValues) {
                statePatch.trackMarksValues = updateValues({
                    values: state.trackMarksValues,
                    newValues: newTrackMarkValues,
                });
            }

            return statePatch;
        }
    }

    componentDidUpdate() {
        const newValues = normalizeValue(
            this.props,
            this.props.value instanceof Animated.Value
                ? this.props.value.__getValue()
                : this.props.value,
        );
        newValues.forEach((value, i) => {
            if (!this.state.values[i]) {
                this._setCurrentValue(value, i);
            } else if (value !== this.state.values[i].__getValue()) {
                if (this.props.animateTransitions) {
                    this._setCurrentValueAnimated(value, i);
                } else {
                    this._setCurrentValue(value, i);
                }
            }
        });
    }

    _getRawValues(
        values: Array<Animated.Value> | Array<Animated.AnimatedInterpolation>,
    ) {
        return values.map((value) => value.__getValue());
    }

    _handleStartShouldSetPanResponder = (
        e: any,
    ): /* gestureState: GestureState */
    boolean => this._thumbHitTest(e); // Should we become active when the user presses down on the thumb?

    _handleMoveShouldSetPanResponder(): /* e, gestureState: GestureState */
    boolean {
        // Should we become active when the user moves a touch over the thumb?
        return false;
    }

    _handlePanResponderGrant = (e: {nativeEvent: any}) => {
        const {thumbSize} = this.state;
        const {nativeEvent} = e;
        this._previousLeft = this.props.trackClickable
            ? nativeEvent.locationX - thumbSize.width
            : this._getThumbLeft(this._getCurrentValue(this._activeThumbIndex));

        this.props?.onSlidingStart?.(
            this._getRawValues(this.state.values),
            this._activeThumbIndex,
        );
    };

    _handlePanResponderMove = (_e: any, gestureState: any) => {
        if (this.props.disabled) {
            return;
        }

        this._setCurrentValue(
            this._getValue(gestureState),
            this._activeThumbIndex,
            () => {
                this.props?.onValueChange?.(
                    this._getRawValues(this.state.values),
                    this._activeThumbIndex,
                );
            },
        );
    };

    _handlePanResponderRequestEnd = () => /* e, gestureState: GestureState */ {
        // Should we allow another component to take over this pan?
        return false;
    };

    _handlePanResponderEnd = (_e: any, gestureState: any) => {
        if (this.props.disabled) {
            return;
        }

        this._setCurrentValue(
            this._getValue(gestureState),
            this._activeThumbIndex,
            () => {
                if (this.props.trackClickable) {
                    this.props?.onValueChange?.(
                        this._getRawValues(this.state.values),
                        this._activeThumbIndex,
                    );
                }

                this.props?.onSlidingComplete?.(
                    this._getRawValues(this.state.values),
                    this._activeThumbIndex,
                );
            },
        );

        this._activeThumbIndex = 0;
    };

    _measureContainer = (e: LayoutChangeEvent) => {
        this._handleMeasure('_containerSize', e);
    };

    _measureTrack = (e: LayoutChangeEvent) => {
        this._handleMeasure('_trackSize', e);
    };

    _measureThumb = (e: LayoutChangeEvent) => {
        this._handleMeasure('_thumbSize', e);
    };

    _handleMeasure = (
        name: '_containerSize' | '_trackSize' | '_thumbSize',
        e: LayoutChangeEvent,
    ) => {
        const {width, height} = e.nativeEvent.layout;
        const size = {
            width,
            height,
        };

        const currentSize = this[name];

        if (
            currentSize &&
            width === currentSize.width &&
            height === currentSize.height
        ) {
            return;
        }

        this[name] = size;

        if (this._containerSize && this._thumbSize) {
            this.setState({
                containerSize: this._containerSize,
                thumbSize: this._thumbSize,
                allMeasured: true,
            });
        }
    };
    _getRatio = (value: number) => {
        const {maximumValue, minimumValue} = this.props;
        return (value - minimumValue) / (maximumValue - minimumValue);
    };
    _getThumbLeft = (value: number) => {
        const {containerSize, thumbSize} = this.state;
        const {vertical} = this.props;

        const standardRatio = this._getRatio(value);

        const ratio = I18nManager.isRTL ? 1 - standardRatio : standardRatio;
        return (
            ratio *
            ((vertical ? containerSize.height : containerSize.width) -
                thumbSize.width)
        );
    };
    _getValue = (gestureState: {dx: number; dy: number}) => {
        const {containerSize, thumbSize, values} = this.state;
        const {maximumValue, minimumValue, step, vertical} = this.props;
        const length = containerSize.width - thumbSize.width;
        const thumbLeft = vertical
            ? this._previousLeft + gestureState.dy * -1
            : this._previousLeft + gestureState.dx;
        const nonRtlRatio = thumbLeft / length;
        const ratio = I18nManager.isRTL ? 1 - nonRtlRatio : nonRtlRatio;
        let minValue = minimumValue;
        let maxValue = maximumValue;

        const rawValues = this._getRawValues(values);

        const buffer = step ? step : 0.1;

        if (values.length === 2) {
            if (this._activeThumbIndex === 1) {
                minValue = rawValues[0] + buffer;
            } else {
                maxValue = rawValues[1] - buffer;
            }
        }

        if (step) {
            return Math.max(
                minValue,
                Math.min(
                    maxValue,
                    minimumValue +
                        Math.round(
                            (ratio * (maximumValue - minimumValue)) / step,
                        ) *
                            step,
                ),
            );
        }

        return Math.max(
            minValue,
            Math.min(
                maxValue,
                ratio * (maximumValue - minimumValue) + minimumValue,
            ),
        );
    };
    _getCurrentValue = (thumbIndex: number = 0) =>
        this.state.values[thumbIndex].__getValue();

    _setCurrentValue = (
        value: number,
        thumbIndex: number | null | undefined,
        callback?: () => void,
    ) => {
        // 
        const safeIndex = thumbIndex ?? 0;
        const animatedValue = this.state.values[safeIndex];
        // 
        if (animatedValue) {
            animatedValue.setValue(value);

            if (callback) {
                callback();
            }
        } else {
            this.setState((prevState: SliderState) => {
                const newValues = [...prevState.values];
                newValues[safeIndex] = new Animated.Value(value);
                return {
                    values: newValues,
                };
            }, callback);
        }
    };

    _setCurrentValueAnimated = (value: number, thumbIndex: number = 0) => {
        const {animationType} = this.props;
        const animationConfig = {
            ...DEFAULT_ANIMATION_CONFIGS[animationType],
            ...this.props.animationConfig,
            toValue: value,
            useNativeDriver: false,
        };
        Animated[animationType](
            this.state.values[thumbIndex],
            animationConfig,
        ).start();
    };

    _getTouchOverflowSize = (): {
        width: number;
        height: number;
    } => {
        const {allMeasured, containerSize, thumbSize} = this.state;
        const {thumbTouchSize} = this.props;
        const size = {
            width: 40,
            height: 40,
        };

        if (allMeasured) {
            size.width = Math.max(
                0,
                thumbTouchSize?.width || 0 - thumbSize.width,
            );
            size.height = Math.max(
                0,
                thumbTouchSize?.height || 0 - containerSize.height,
            );
        }

        return size;
    };

    _getTouchOverflowStyle = () => {
        const {width, height} = this._getTouchOverflowSize();

        const touchOverflowStyle = {} as ViewStyle;

        if (width !== undefined && height !== undefined) {
            const verticalMargin = -height / 2;
            touchOverflowStyle.marginTop = verticalMargin;
            touchOverflowStyle.marginBottom = verticalMargin;
            const horizontalMargin = -width / 2;
            touchOverflowStyle.marginLeft = horizontalMargin;
            touchOverflowStyle.marginRight = horizontalMargin;
        }

        if (this.props.debugTouchArea === true) {
            touchOverflowStyle.backgroundColor = 'orange';
            touchOverflowStyle.opacity = 0.5;
        }

        return touchOverflowStyle;
    };
    _thumbHitTest = (e: {nativeEvent: any}) => {
        const {nativeEvent} = e;
        const {trackClickable} = this.props;
        const {values} = this.state;
        const hitThumb = values.find((_, i) => {
            const thumbTouchRect = this._getThumbTouchRect(i);

            const containsPoint = thumbTouchRect.containsPoint(
                nativeEvent.locationX,
                nativeEvent.locationY,
            );

            if (containsPoint) {
                this._activeThumbIndex = i;
            }

            return containsPoint;
        });

        if (hitThumb) {
            return true;
        }

        if (trackClickable) {
            // set the active thumb index
            if (values.length === 1) {
                this._activeThumbIndex = 0;
            } else {
                // we will find the closest thumb and that will be the active thumb
                const thumbDistances = values.map((_value, index) => {
                    const thumbTouchRect = this._getThumbTouchRect(index);

                    return thumbTouchRect.trackDistanceToPoint(
                        nativeEvent.locationX,
                    );
                });
                this._activeThumbIndex = indexOfLowest(thumbDistances);
            }

            return true;
        }

        return false;
    };

    _getThumbTouchRect = (thumbIndex: number = 0): RectReturn => {
        const {containerSize, thumbSize} = this.state;
        const {thumbTouchSize} = this.props;
        const {height, width} = thumbTouchSize || {height: 40, width: 40};

        const touchOverflowSize = this._getTouchOverflowSize();

        return Rect({
            height,
            width,
            x:
                touchOverflowSize.width / 2 +
                this._getThumbLeft(this._getCurrentValue(thumbIndex)) +
                (thumbSize.width - width) / 2,
            y:
                touchOverflowSize.height / 2 +
                (containerSize.height - height) / 2,
        });
    };

    _activeThumbIndex: number = 0;
    _containerSize: Dimensions | null | undefined;
    _panResponder: PanResponderInstance;
    _previousLeft: number = 0;
    _thumbSize: Dimensions | null | undefined;
    _trackSize: Dimensions | null | undefined;

    _renderDebugThumbTouchRect = (
        thumbLeft: Animated.AnimatedInterpolation,
        index: number,
    ) => {
        const {height, y, width} = this._getThumbTouchRect() || {};
        const positionStyle = {
            height,
            left: thumbLeft,
            top: y,
            width,
        };
        return (
            <Animated.View
                key={`debug-thumb-${index}`}
                pointerEvents="none"
                style={[styles.debugThumbTouchArea, positionStyle]}
            />
        );
    };

    _renderThumbImage = (thumbIndex: number = 0) => {
        const {thumbImage} = this.props;

        if (!thumbImage) {
            return null;
        }

        return (
            <Image
                source={
                    (Array.isArray(thumbImage)
                        ? thumbImage[thumbIndex]
                        : thumbImage) as ImageSourcePropType
                }
            />
        );
    };

    render() {
        const {
            containerStyle,
            debugTouchArea,
            maximumTrackTintColor,
            maximumValue,
            minimumTrackTintColor,
            minimumValue,
            renderAboveThumbComponent,
            renderBelowThumbComponent,
            renderTrackMarkComponent,
            renderThumbComponent,
            renderMinimumTrackComponent,
            renderMaximumTrackComponent,
            thumbStyle,
            thumbTintColor,
            trackStyle,
            minimumTrackStyle: propMinimumTrackStyle,
            maximumTrackStyle: propMaximumTrackStyle,
            vertical,
            startFromZero,
            step = 0,
            trackRightPadding,
            ...other
        } = this.props;
        const {
            allMeasured,
            containerSize,
            thumbSize,
            trackMarksValues,
            values,
        } = this.state;
        const rightPadding = trackRightPadding ?? thumbSize.width;
        const _startFromZero =
            values.length === 1 && minimumValue < 0 && maximumValue > 0
                ? startFromZero
                : false;
        const interpolatedThumbValues = values.map((value) =>
            value.interpolate({
                inputRange: [minimumValue, maximumValue],
                outputRange: I18nManager.isRTL
                    ? [0, -(containerSize.width - rightPadding)]
                    : [0, containerSize.width - rightPadding],
            }),
        );
        const interpolatedTrackValues = values.map((value) =>
            value.interpolate({
                inputRange: [minimumValue, maximumValue],
                outputRange: [0, containerSize.width - rightPadding],
            }),
        );
        const interpolatedTrackMarksValues =
            trackMarksValues &&
            trackMarksValues.map((v) =>
                v.interpolate({
                    inputRange: [minimumValue, maximumValue],
                    outputRange: I18nManager.isRTL
                        ? [0, -(containerSize.width - rightPadding)]
                        : [0, containerSize.width - rightPadding],
                }),
            );
        const valueVisibleStyle = {} as ViewStyle;

        if (!allMeasured) {
            valueVisibleStyle.opacity = 0;
        }

        const interpolatedRawValues = this._getRawValues(
            interpolatedTrackValues,
        );
        const minRawValue = Math.min(...interpolatedRawValues);
        const minThumbValue = new Animated.Value(minRawValue);
        const maxRawValue = Math.max(...interpolatedRawValues);
        const maxThumbValue = new Animated.Value(maxRawValue);

        const _value = values[0].__getValue();
        const sliderWidthCoefficient =
            containerSize.width /
            (Math.abs(minimumValue) + Math.abs(maximumValue));
        const startPositionOnTrack = _startFromZero
            ? _value < 0 + step
                ? (_value + Math.abs(minimumValue)) * sliderWidthCoefficient
                : Math.abs(minimumValue) * sliderWidthCoefficient
            : 0;

        const minTrackWidth = _startFromZero
            ? Math.abs(_value) * sliderWidthCoefficient - thumbSize.width / 2
            : interpolatedTrackValues[0];
        const maxTrackWidth = interpolatedTrackValues[1];
        const clearBorderRadius = {} as ViewStyle;
        if (_startFromZero && _value < 0 + step) {
            clearBorderRadius.borderBottomRightRadius = 0;
            clearBorderRadius.borderTopRightRadius = 0;
        }
        if (_startFromZero && _value > 0) {
            clearBorderRadius.borderTopLeftRadius = 0;
            clearBorderRadius.borderBottomLeftRadius = 0;
        }


        const touchOverflowStyle = this._getTouchOverflowStyle();

        return (
            <>
                <View
                    {...other}
                    style={[
                        styles.container,
                        vertical ? {transform: [{rotate: '-90deg'}]} : {},
                        containerStyle,
                        {backgroundColor: colors.color8}
                    ]}
                    onLayout={this._measureContainer}>
                  
                    {interpolatedThumbValues.map((value, i) => {
                        // 
                        return(
                        <Animated.View
                            key={`slider-thumb-${i}`}
                            style={[styles.thumb,{
                                          backgroundColor: "white",
                                          ...thumbStyle,
                                      },
                                {
                                    transform: [
                                        {
                                            translateX: value,
                                        },
                                        {
                                            translateY: 0,
                                        },
                                    ],
                                    ...valueVisibleStyle,
                                },
                            ]}
                            onLayout={this._measureThumb}>
                            {this._renderThumbImage(i)}
                        </Animated.View>
                    )})}
                    <View
                        style={[styles.touchArea, touchOverflowStyle]}
                        {...this._panResponder.panHandlers}
                        >
                        {!!debugTouchArea &&
                            interpolatedThumbValues.map((value, i) =>
                                this._renderDebugThumbTouchRect(value, i),
                            )}
                    </View>
                </View>
                
            </>
        );
    }
}


// import React, { useState } from 'react';
// import { Button, StyleSheet, TextInput, View } from 'react-native';
// import { PanGestureHandler } from 'react-native-gesture-handler';
// import Animated, {
//   measure,
//   runOnJS,
//   runOnUI,
//   useAnimatedGestureHandler,
//   useAnimatedProps,
//   useAnimatedRef,
//   useAnimatedStyle,
//   useSharedValue,
//   withSpring,
// } from 'react-native-reanimated';
// import { colors } from '../../Theme';

// const size = 40;

// const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

// const springConfig = () => {
//   'worklet';
//   return {
//     stiffness: 1000,
//     damping: 500,
//     mass: 2,
//     overshootClamping: true,
//     restDisplacementThreshold: 0.01,
//     restSpeedThreshold: 0.01,
//   };
// };

// function Slider({ initialvalue=0, animationEnabled=true, onProgress }) {
//   const layoutDetails = useSharedValue();
//   const animation = useSharedValue(0);
//   const progress = useSharedValue(initialvalue.toString());
//   const aRef = useAnimatedRef();

//   const onLayoutBar = () => {
//     runOnUI(getLayoutDetails)();
//   };

//   const getLayoutDetails = () => {
//     'worklet';
//     layoutDetails.value = measure(aRef);
//     animation.value = ((layoutDetails.value.height - layoutDetails.value.pageY) / 100) * initialvalue;
//   };

//   const eventHandler = useAnimatedGestureHandler({
//     onStart: (event) => {
//         // 
//       const newVal = Math.max(
//         0,
//         Math.min(
//           event.absoluteY - size / 2 - layoutDetails.value.pageY,
//           layoutDetails.value.height - size
//         )
//       );
//       animation.value = animationEnabled ? withSpring(newVal, springConfig()) : newVal;
//     },
//     onActive: (event) => {
//         // 
//       const newVal = Math.max(
//         0,
//         Math.min(
//           event.absoluteY - size / 2 - layoutDetails.value.pageY,
//           layoutDetails.value.height - size
//         )
//       );
//       animation.value = animationEnabled ? withSpring(newVal, springConfig()) : newVal;
//     },
//   });

//   const _style = useAnimatedStyle(() => {
//     if (layoutDetails.value) {
//       const newProgress = Math.round(
//         (animation.value / (layoutDetails.value.height - layoutDetails.value.pageY)) * 100
//       ).toString();
//       if (newProgress !== progress.value) {
//         progress.value = newProgress;
//         runOnJS(onProgress)(progress.value);
//       }
//     }
//     return {
//       transform: [{ translateY: animation.value }],
//     };
//   });

//   const animatedProps = useAnimatedProps(() => {
//     return {
//       text: progress.value,
//     };
//   });

//   return (
//     <PanGestureHandler onGestureEvent={eventHandler}>
//       <Animated.View style={[styles.bar]} ref={aRef} onLayout={onLayoutBar}>
//         <Animated.View style={[styles.moveDownBar, _style]} />
//         <Animated.View style={[styles.dot, _style]}>
//           <View pointerEvents="none">
//             <AnimatedTextInput
//               style={[styles.txt]}
//               defaultValue={initialvalue.toString()}
//               editable={false}
//               {...{ animatedProps }}
//             />
//           </View>
//         </Animated.View>
//       </Animated.View>
//     </PanGestureHandler>
//   );
// }

// export default Slider

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     // paddingHorizontal: 30,
//     justifyContent: 'space-evenly'
//   },
//   bar: {
//     height: '100%',
//     width: 40,
//     backgroundColor: colors.color8,
//     borderRadius: size,
//     overflow: 'hidden',
//   },
//   dot: {
//     height: size,
//     width: size,
//     borderRadius: size,
//     backgroundColor: colors.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   txt: {
//     fontSize: fontSize.font10,
//     color: Colors.hex_000,
//     padding: 0,
//     textAlign: 'center',
//   },
//   moveDownBar: {
//     height: '100%',
//     width: '100%',
//     backgroundColor: colors.color8,
//     position: 'absolute',
//     marginTop: size / 2,
//   },
// });