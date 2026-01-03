import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, fontSize, fontType, matrics} from '../../../Theme';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {updateGroupByContact} from '../../../Redux/Actions/DeviceDataAction';

const GroupsView = (props: any) => {
  const {comingFrom, localData,editable,onSaveGroup} = props;

  // console.log("local data params : ",JSON.stringify(localData.groups));

  const groups = useSelector((state: any) => state.deviceData.groups);
  const [dataArray, setState] = useState(groups);

  const dispatch = useDispatch();

  useEffect(() => {
    try {
      if (typeof localData.groups === 'string') {
        try {
          console.log("log",JSON.parse(localData.groups));
          
        } catch (error) {
          console.error('Error parsing groups:', error);
        }
      }
      
      let itemGroupArray = JSON.parse(localData.groups);
      updateSelection(itemGroupArray, groups);
    } catch (error) {
      console.log('errrrrrrrr groupview', error);
    }
  }, [localData]);

  function updateSelection(arr1: [], arr2: []) {
    const idSet = new Set(arr1.map(item => item.id));
    const updatedArray = arr2.map(item => ({
      ...item,
      isSelected: idSet.has(item.id),
    }));
    setState(updatedArray);
  }

  const onPress = (item: any, main_index: any) => {

    // alert("HELLO");
    let arr1 = [...dataArray];
    arr1[main_index].isSelected = arr1[main_index].isSelected ? false : true;
    setState(arr1);
    let payload = {groups: arr1, contactItem: localData};
    console.log("pqyloqd",JSON.stringify(payload));
    
    // onSaveGroup(payload)
    dispatch(updateGroupByContact(payload));
  };

  return comingFrom !== 'myContact' ? (
    <>
      <Text style={styles.heading}>Groups {"(Select Multiple)"}</Text>
      <View style={[styles.groupContainer]}>
        {dataArray.map((item, index) => {
          return (
            <Pressable
              style={[
                styles.groupItem,
                {backgroundColor: item.isSelected ? colors.baseBlack :colors.backColor},
              ]}
              onPress={() => editable?onPress(item, index):null}>
              <Text
                style={[
                  styles.groupLabel,
                  {color: item.isSelected ? 'white' : colors.lightBlack},
                ]}>
                {item.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  ) : null;
};

export default GroupsView;

const styles = StyleSheet.create({
  groupItem: {
    marginHorizontal: '1.5%',
    marginVertical: 6,
    backgroundColor: 'white',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
    borderRadius: 20,
  },

  heading: {
    color: colors.lightBlack,
    fontSize: fontSize.font12,
    fontFamily: fontType.NunitoRegular,
    marginLeft: (matrics.screenAverage * 8) / 100,
    marginTop: (matrics.screenAverage * 5) / 100,
    marginBottom: (matrics.screenAverage * 2) / 100,
  },

  groupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.color2,
    marginHorizontal: (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 2) / 100,
    paddingVertical: (matrics.screenAverage * 3) / 100,
    borderRadius: (matrics.screenWidth * 5) / 100,
    alignItems: 'center',
    // justifyContent:"center"
  },

  groupLabel: {
    color: colors.lightBlack,
    fontSize: fontSize.font14,
    fontFamily: fontType.NunitoRegular,
    // marginHorizontal: matrics.screenAverage * 2 / 100
  },

  selectedGroup: {
    color: colors.baseBlack,
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
    backgroundColor: colors.inputBg,
    borderRadius:
      Platform.OS === 'android'
        ? (matrics.screenAverage * 5) / 100
        : (matrics.screenAverage * 2) / 100,
    paddingHorizontal: (matrics.screenAverage * 3) / 100,
    paddingVertical: (matrics.screenAverage * 0.5) / 100,
    marginLeft: (matrics.screenAverage * 2) / 100,
    overflow: 'hidden',
  },
});
