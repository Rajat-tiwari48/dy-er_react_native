import * as React from 'react';
import { StatusBar, StatusBarProps, Platform } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

const FocusAwareStatusBar = (props: StatusBarProps) => {
    const isFocused = useIsFocused();

    return isFocused ? (
        <StatusBar 
            translucent={Platform.OS === 'android'} 
            backgroundColor={Platform.OS === 'android' ? 'transparent' : props.backgroundColor}
            {...props} 
        />
    ) : null;
};

export default FocusAwareStatusBar;
