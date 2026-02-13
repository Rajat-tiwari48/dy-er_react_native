import {Pressable, StatusBar, StyleSheet, Text, View, Modal} from 'react-native';
import React, { useEffect, useState } from 'react';
import AppHeader from '../../../../Component/AppHeader';
import {FlashList} from '@shopify/flash-list';
import {useDispatch, useSelector} from 'react-redux';
import {Icons, Images, colors, fontSize, fontType, matrics} from '../../../../Theme';
import {CustomButton, CustomImage, EmptyListView} from '../../../../Component';
import {useNavigation} from '@react-navigation/native';
import { UPDATE_STATUS_GROUPS } from '../StatusRedux/StatusContants';
import Colors from "../../../../Theme/Colors";

const StatusPrivacyModal = (props:any) => {
  const { visible, onClose, } = props; // Props for modal visibility and close function
  const groups = useSelector((state: any) => state.deviceData.groups);
  const selectedGroups = useSelector((state: any) => state.StatusReducer.selectedGroups);
  const [data , setData ] = useState(JSON.parse(JSON.stringify(groups))); 

  useEffect(() => {    
    // updateList();
  },[visible]);

  function updateList() {
    let arr = [...data];
    selectedGroups.map((item:any,index:number) => {
      const findIndex = arr.findIndex(i => item.id === i.id);
      if(findIndex !== -1) {
        arr[findIndex].isSelected = true;
      }
    });
    console.log("arrr",JSON.stringify(arr));
    
    setData(arr);
  }

  const navigation = useNavigation();
  const dispatch = useDispatch();

  function onPress(item:any, index : number) {
    let dataArray = [...data];  
    dataArray[index].isSelected = !item.isSelected;
    setData(dataArray);
    const newSelectedItems = dataArray.filter(item => item.isSelected);
    dispatch({type : UPDATE_STATUS_GROUPS , data :newSelectedItems });
  }

  const renderItem = ({item , index}:any) => {  
    const selected = item.isSelected;  
    return(
      <Pressable style={styles.groupsItem} onPress={() => onPress(item, index)}>
        <CustomImage 
          source={selected ? Icons.mark : Icons.uncheck} 
          style={[styles.itemImage, {tintColor: selected ? undefined : "black"}]} />
        <Text style={styles.statusText}>{item.name}</Text>
      </Pressable>
    ); 
  };

  const onPressUpload = () => {
    onClose("true"); // Close modal
    // navigation.goBack();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <StatusBar backgroundColor={colors.white} barStyle={'dark-content'} />
          <Text style={[styles.titleStyle]}>{"Select Groups"}</Text> 
          <View style={styles.divider} />

          <View style={styles.container1}>
            {data?.length > 0 ? (
              <FlashList
                showsVerticalScrollIndicator={false}
                data={data}
                scrollEnabled={false}
                estimatedItemSize={10}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()} />
            ) : (
              <EmptyListView title="No Data Found" />
            )}
          </View>
          {/* <CustomButton style={styles.shareButton} onPress={onPressUpload}>
            <CustomImage source={Icons.share} style={styles.closeButtonStyle} tintColor="white" />
          </CustomButton> */}

        <Pressable style={styles.itemView} onPress={() => onPressUpload()}>
                <Text style={styles.posttext}>{"Done"}</Text>
            </Pressable>  
        </View>
      </View>
    </Modal>
  );
};

export default StatusPrivacyModal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: Colors.rgba_0_0_0_09, // Semi-transparent background for modal
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    height:'72%',
    backgroundColor: Colors.rgba_255_255_255_08, // Adjust the alpha value (0.0 to 1.0)
    borderRadius: 20,
    padding: 10,
  },
  itemView: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 25,
    width:'35%',
    alignSelf:'center',
    backgroundColor: colors.baseBlack,
    marginRight: 8,
    marginBottom:'7%',
   
  },
  container1: {
    flex: 1,
   
   
  },
  groupsItem: {
    marginBottom: 5,
    marginHorizontal: 40,
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    
  },
  titleStyle:
  {
    color: colors.baseBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoMedium,
    alignContent:'center',
    fontWeight:'700',
    alignSelf:'center',
    marginVertical:'2%'
    
  },
  statusText: {
    color: colors.pureBlack,
    fontSize: fontSize.font18,
    fontFamily: fontType.NunitoSemiBold,
  },
  posttext:{
    color: colors.white,
    alignSelf:'center', 
    fontSize: fontSize.font16,
    fontFamily: fontType.NunitoSemiBold,
  },
  itemImage: {
    height: 25,
    width: 25,
    marginRight: 15,
  },
  divider: {
    height: 0.3, // Thinner height
    backgroundColor: 'lightgray', // Customize color as per your design
    marginVertical: 10, // Optional: space around the divider
    width: '100%', // Make it span the full width of the container
  },
  shareButton: {
    height: 45,
    width: 45,
    borderRadius: 45 / 2,
    backgroundColor: colors.lightSeaGreen,
    justifyContent: "center",
    alignItems: "center",  
    alignSelf: "flex-end",
    marginBottom: "10%",
    marginRight: "7%",    
  },
  closeButtonStyle: {
    height: "60%",
    width: "60%",
  },
});
