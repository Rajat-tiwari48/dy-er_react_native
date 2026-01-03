import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { matrics } from '../../Theme';
import { useSelector } from 'react-redux';
import DialPad from './Dialpad';
import DialSlider from './DialSlider';
import DialBottomView from './DialBottomView';

interface DialPadViewProps {
    onChangeSlider: (value: number) => void;
    onPressNum: (obbj:any) => void;
    onBackPress: () => void;
    onCall: () => void;
    onPressSave: () => void;
    onChangeSim: () => void;
    clearNumber: () => void;
    setCallingNumber:(number:any)=>void;
    onChatPress:(type:any)=>void;
    clearIndex:()=>void;
    setitem:(obj:any)=>void;
    callingNumber: string;
    callingSim: boolean;
    cardCalling:string,
    value:number
    isNumberSelected:any;
}

const DialPadContainer: React.FC<DialPadViewProps> = ({
    onChangeSlider,
    onPressNum,
    onBackPress,
    onCall,
    onChangeSim,
    clearNumber,
    setCallingNumber,
    onPressSave,
    onChatPress,
    clearIndex,
    setitem,
    callingNumber,
    cardCalling,
    value,
    callingSim,
    isNumberSelected
}) => {
    const filteredContacts = useSelector((state: any) => state.deviceData.filteredContacts);
    const [sliderHeight, setHeight] = useState(0);
    const [obj,setobj]=useState({})
    // console.log("valuee dialpad",value);
    
    const checkValue=(value:any)=>{
        console.log("valueee",value);
        setobj(value)
        setitem(value)
    }

    const clearValue=()=>{
        setobj({})
        clearIndex()

    }

    const onLayout = (event:any) => {
        const { height } = event.nativeEvent.layout;
        const sliderHeight = height - matrics.containerHeight * 5 / 100
        setHeight(sliderHeight)
    };

    return (
        <View style={styles.containerStyle}>
            <View style={styles.container} onLayout={onLayout}>
                <DialPad onPress={onPressNum} 
                        callingNumber={callingNumber} 
                        clearIndex={clearValue}
                        onBackPress={onBackPress} 
                        setitem={checkValue}
                        setCallingNumber={setCallingNumber}
                        cardCalling={cardCalling}
                        selectedIndex={value}
                        clearNumber={clearNumber}/>
                {sliderHeight > 0 &&
                <DialSlider
                 containerHeight={sliderHeight}
                 value={value}
                 maximumValue={filteredContacts.length < 2 ? 1 : filteredContacts.length - 1}
                 onValueChange={onChangeSlider} />}
            </View>
            <DialBottomView
                onBackPress={onBackPress}
                onCall={onCall}
                onChatPress={(type:any)=>onChatPress(type)}
                onPressSave={onPressSave}
                setitem={obj}
                onChangeSim={onChangeSim}
                callingSim={callingSim}
                callingNumber={callingNumber}
                isNumberSelected={isNumberSelected}
                clearNumber={clearNumber} />
        </View>
    )
};

export default DialPadContainer;

const styles = StyleSheet.create({
    containerStyle: {
        width: matrics.screenWidth,
        flex: 1,
        marginBottom:'10%',

    },
    container: {
        flexDirection: 'row',
    },

    buttonContainer:
    {
        flexDirection: "row",
        flexWrap: "wrap",
        width: matrics.screenWidth * 81 / 100,
        justifyContent: "center",
        marginLeft: matrics.screenWidth * 2 / 100,
        marginRight: matrics.screenWidth * 3 / 100
    },

    buttonView: {
        width: matrics.screenWidth * 22 / 100,
        marginHorizontal: matrics.screenWidth * 1.5 / 100,
        marginVertical: matrics.screenAverage * 1.5 / 100,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: matrics.screenAverage * 1 / 100
    },

    buttonStyle: {
        height: matrics.screenWidth * 7 / 100,
        width: matrics.screenWidth * 7 / 100,
    },

});
