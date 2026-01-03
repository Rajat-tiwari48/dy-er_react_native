import React, {useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../../Theme';
import CustomButton from '../../Component/CustomButton';
import ContactDetailCard from './ContactDetailCard';
import {useSelector} from 'react-redux';
import { JsonToExcel } from "react-json-to-excel";


const DialPad = (props: any) => {
  const {
    onPress,
    callingNumber,
    selectedIndex,
    setitem,
    setCallingNumber,
    cardCalling,
    clearIndex,
  } = props;
  const [focusedIndex, setfc] = useState(selectedIndex);
  const filteredContacts = useSelector(
    (state: any) => state.deviceData.filteredContacts,
  );
  console.log('numbber', callingNumber);

  const keyArray = [
    {id: 'key0', num: '1', alpha: ['']},
    {id: 'key1', num: '2', alpha: ['A', 'B', 'C']},
    {id: 'key2', num: '3', alpha: ['D', 'E', 'F']},
    {id: 'key3', num: '4', alpha: ['G', 'H', 'I']},
    {id: 'key4', num: '5', alpha: ['J', 'K', 'L']},
    {id: 'key5', num: '6', alpha: ['M', 'N', 'O']},
    {id: 'key6', num: '7', alpha: ['P', 'Q', 'R', 'S']},
    {id: 'key7', num: '8', alpha: ['T', 'U', 'V']},
    {id: 'key8', num: '9', alpha: ['W', 'X', 'Y', 'Z']},
    {id: 'key9', num: '*', alpha: ['']},
    {id: 'key10', num: '0', alpha: ['+']},
    {id: 'key11', num: '#', alpha: ['']},
  ];

  // console.log("selectedIndex",selectedIndex);
  // console.log("focusedIndex",focusedIndex);

  function onLongPress(item: any) {
    if (item.id === 'key10') {
      let obj = {id: 'key10', num: '+', alpha: ['+']};
      onPress(obj);
    }
  }

  const renderButtons = () => {
    return keyArray.map((item, index) => (
      <CustomButton
        key={index}
        style={styles.numButton}
        onLongPress={() => onLongPress(item)}
        onPress={() => onPress(item, index)}>
        <Text style={styles.num}>{item.num}</Text>
        <Text style={styles.alpha}>{item.alpha}</Text>
      </CustomButton>
    ));
  };

  const memoizedButtons = useMemo(() => renderButtons(), [callingNumber]);

  return (
    <>
      {selectedIndex != -1 && filteredContacts[selectedIndex] != undefined ? (




        <ContactDetailCard
          item={filteredContacts[selectedIndex]}
          setCallingNumber={setCallingNumber}
          cardCalling={cardCalling}
          setitem={setitem}
          callingNumber={callingNumber}
          onClose={() => clearIndex()}
        />
      ) : (
        <View style={[styles.container, {zIndex: 15}]}>{memoizedButtons}</View>
      )}
    </>
  );
};

export default DialPad;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: (matrics.screenWidth * 80) / 100,
    justifyContent: 'center',
    marginLeft: (matrics.screenWidth * 2) / 100,
  },

  buttonView: {
    width: (matrics.screenWidth * 22) / 100,
    marginHorizontal: (matrics.screenWidth * 1.5) / 100,
    marginVertical: (matrics.screenAverage * 1.5) / 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: (matrics.screenAverage * 1) / 100,
  },

  buttonStyle: {
    height: (matrics.screenWidth * 7) / 100,
    width: (matrics.screenWidth * 7) / 100,
  },

  numButton: {
    width: (matrics.screenWidth * 22) / 100,
    marginHorizontal: (matrics.screenWidth * 1) / 100,
    marginBottom: (matrics.containerHeight * 6) / 100,
    backgroundColor: colors.white,
    borderRadius: (matrics.screenWidth * 4) / 100,
    alignItems: 'center',
    paddingVertical: (matrics.containerHeight * 3) / 100,
  },
  num: {
    color: colors.baseBlack,
    fontSize: fontSize.font22,
    fontFamily: fontType.NunitoExtraBold,
  },
  alpha: {
    color: colors.lightBlack,
    fontSize: fontSize.font10,
    fontFamily: fontType.NunitoRegular,
    letterSpacing: 2,
  },
});
